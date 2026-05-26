import type { NextApiRequest, NextApiResponse } from 'next';
import { promises as fs } from 'fs';
import path from 'path';
import { ExchangeRates } from '@/lib/currencyUtils';

const EXCHANGE_RATES_FILE = path.join(process.cwd(), 'data', 'exchangeRates.json');

// Default rates (fallback)
const DEFAULT_RATES: ExchangeRates = {
  date: new Date().toISOString().split('T')[0],
  rates: {
    RUB: 1,
    USD: 0.011,
    AMD: 4.2,
  },
};

async function loadRates(): Promise<ExchangeRates> {
  try {
    const content = await fs.readFile(EXCHANGE_RATES_FILE, 'utf-8');
    return JSON.parse(content) as ExchangeRates;
  } catch {
    return DEFAULT_RATES;
  }
}

async function saveRates(rates: ExchangeRates): Promise<void> {
  try {
    const dir = path.dirname(EXCHANGE_RATES_FILE);
    // Ensure directory exists
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(EXCHANGE_RATES_FILE, JSON.stringify(rates, null, 2));
  } catch (error) {
    console.error('Failed to save exchange rates:', error);
  }
}

/**
 * Fetch exchange rates from public API
 * Using exchangerate-api.com free tier
 */
async function fetchLatestRates(): Promise<ExchangeRates | null> {
  try {
    const response = await fetch('https://api.exchangerate-api.com/v4/latest/RUB', {
      headers: { 'Accept': 'application/json' },
    });

    if (!response.ok) {
      console.error('Exchange rate API error:', response.status);
      return null;
    }

    const data = await response.json();

    if (!data.rates) {
      console.error('Unexpected API response format');
      return null;
    }

    const rates: ExchangeRates = {
      date: new Date().toISOString().split('T')[0],
      rates: {
        RUB: 1,
        USD: data.rates.USD || 0.011,
        AMD: data.rates.AMD || 4.2,
      },
    };

    return rates;
  } catch (error) {
    console.error('Failed to fetch exchange rates:', error);
    return null;
  }
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ExchangeRates>
) {
  // Only GET requests
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json(DEFAULT_RATES);
  }

  try {
    // Check if we should refresh rates
    const shouldRefresh = req.query.refresh === 'true';
    let rates = await loadRates();

    // Check if rates are stale (older than 24 hours)
    const today = new Date().toISOString().split('T')[0];
    const isStale = rates.date !== today;

    if (shouldRefresh || isStale) {
      console.log('Fetching fresh exchange rates...');
      const freshRates = await fetchLatestRates();

      if (freshRates) {
        rates = freshRates;
        await saveRates(rates);
        console.log('Exchange rates updated:', rates);
      } else {
        console.log('Using cached rates (fresh fetch failed)');
      }
    }

    // Set cache headers - cache for 1 hour on client
    res.setHeader(
      'Cache-Control',
      'public, max-age=3600'
    );

    return res.status(200).json(rates);
  } catch (error) {
    console.error('Currency rates API error:', error);

    // Return default rates on error
    return res.status(200).json(DEFAULT_RATES);
  }
}

