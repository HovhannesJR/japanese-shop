// Currency and exchange rate utilities
// This file contains only client-safe utilities

export interface ExchangeRates {
  date: string;
  rates: Record<string, number>;
}

// Mapping of locales to currency codes
export const LOCALE_TO_CURRENCY: Record<string, string> = {
  ru: 'RUB',  // Russian - Rubles
  hy: 'AMD',  // Armenian - Drams
  en: 'USD',  // English - US Dollars
};

// Locale to number formatting locale
export const LOCALE_TO_FORMAT: Record<string, string> = {
  ru: 'ru-RU',
  hy: 'hy-AM',
  en: 'en-US',
};

// Base currency (all prices in DB are stored in this)
export const BASE_CURRENCY = 'RUB';

// Default exchange rates (fallback)
export const DEFAULT_RATES: ExchangeRates = {
  date: new Date().toISOString().split('T')[0],
  rates: {
    RUB: 1,
    USD: 0.011,  // 1 RUB ≈ 0.011 USD
    AMD: 4.2,    // 1 RUB ≈ 4.2 AMD
  },
};

/**
 * Convert a price to the target currency
 * Used on client side after fetching rates
 */
export function convertPrice(
  priceInBase: number,
  targetCurrency: string,
  rates: ExchangeRates
): number {
  if (targetCurrency === BASE_CURRENCY) {
    return priceInBase;
  }

  if (!rates.rates[targetCurrency]) {
    // Fallback to base currency if target not found
    return priceInBase;
  }

  // Convert: price in base * rate for target currency
  return Math.round(priceInBase * rates.rates[targetCurrency] * 100) / 100;
}

/**
 * Get currency symbol for locale
 */
export function getCurrencySymbol(locale: string): string {
  const currency = LOCALE_TO_CURRENCY[locale] || 'RUB';
  const formatLocale = LOCALE_TO_FORMAT[locale] || 'ru-RU';

  const formatter = new Intl.NumberFormat(formatLocale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  });

  // Extract symbol from formatted value
  const parts = formatter.formatToParts(1);
  const symbol = parts.find(part => part.type === 'currency')?.value || currency;
  return symbol;
}

