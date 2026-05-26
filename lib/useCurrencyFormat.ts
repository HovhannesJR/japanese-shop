import { useRouter } from 'next/router';
import { useEffect, useState, useCallback } from 'react';
import {
  LOCALE_TO_CURRENCY,
  LOCALE_TO_FORMAT,
  BASE_CURRENCY,
  ExchangeRates,
  convertPrice,
  DEFAULT_RATES,
} from '@/lib/currencyUtils';

interface CacheData {
  rates: ExchangeRates | null;
  timestamp: number;
}

// Client-side cache
let clientCache: CacheData = {
  rates: null,
  timestamp: 0,
};

const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Hook for formatting prices in the current locale
 * Handles currency conversion and formatting
 */
export function useCurrencyFormat() {
  const router = useRouter();
  const locale = (router.locale || 'ru') as string;
  const [rates, setRates] = useState<ExchangeRates>(DEFAULT_RATES);
  const [loading, setLoading] = useState(true);

  // Load exchange rates on component mount
  useEffect(() => {
    const loadRates = async () => {
      try {
        setLoading(true);
        
        // Check client cache first
        const now = Date.now();
        if (clientCache.rates && now - clientCache.timestamp < CACHE_DURATION) {
          setRates(clientCache.rates);
          setLoading(false);
          return;
        }

        // Fetch from API
        const response = await fetch('/api/currency/rates');
        if (response.ok) {
          const data: ExchangeRates = await response.json();
          clientCache.rates = data;
          clientCache.timestamp = now;
          setRates(data);
        } else {
          setRates(DEFAULT_RATES);
        }
      } catch (error) {
        console.error('Failed to load exchange rates:', error);
        setRates(DEFAULT_RATES);
      } finally {
        setLoading(false);
      }
    };

    loadRates();
  }, []); // Only on mount

  /**
   * Format a price for the current locale
   * Memoized to prevent unnecessary recalculations
   */
  const formatPrice = useCallback((price: number): string => {
    const currency = LOCALE_TO_CURRENCY[locale] || 'RUB';
    const formatLocale = LOCALE_TO_FORMAT[locale] || 'ru-RU';

    const convertedPrice = convertPrice(price, currency, rates);

    // Format using Intl API
    return new Intl.NumberFormat(formatLocale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(convertedPrice);
  }, [locale, rates]);

  /**
   * Get currency symbol for current locale
   */
  const getCurrencySymbol = useCallback((): string => {
    const currency = LOCALE_TO_CURRENCY[locale] || 'RUB';
    const formatLocale = LOCALE_TO_FORMAT[locale] || 'ru-RU';

    const formatter = new Intl.NumberFormat(formatLocale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
    });

    const parts = formatter.formatToParts(1);
    return parts.find(part => part.type === 'currency')?.value || currency;
  }, [locale]);

  /**
   * Convert a price to the target currency
   */
  const convertPriceToLocale = useCallback((price: number, targetLocale: string): number => {
    const targetCurrency = LOCALE_TO_CURRENCY[targetLocale] || 'RUB';

    if (targetCurrency === BASE_CURRENCY || !rates) {
      return price;
    }

    return convertPrice(price, targetCurrency, rates);
  }, [rates]);

  return {
    formatPrice,
    getCurrencySymbol,
    convertPriceToLocale,
    locale,
    currency: LOCALE_TO_CURRENCY[locale] || 'RUB',
    loading,
  };
}
