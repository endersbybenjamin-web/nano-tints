import type { MarketMover } from './types';

const YF_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  Accept: 'application/json',
  Referer: 'https://finance.yahoo.com/',
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function rawNum(v: any): number {
  if (v == null) return 0;
  if (typeof v === 'object' && 'raw' in v) return v.raw ?? 0;
  return Number(v) || 0;
}

async function fetchScreener(scrId: string, count: number): Promise<MarketMover[]> {
  const url =
    `https://query1.finance.yahoo.com/v1/finance/screener/predefined/saved` +
    `?formatted=true&scrIds=${scrId}&count=${count}&lang=en-US&region=US`;
  try {
    const res = await fetch(url, { headers: YF_HEADERS, cache: 'no-store' });
    if (!res.ok) return [];
    const json = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const quotes: any[] = json?.finance?.result?.[0]?.quotes ?? [];
    return quotes.map((q) => ({
      symbol: q.symbol,
      name: q.shortName || q.symbol,
      price: rawNum(q.regularMarketPrice),
      change: rawNum(q.regularMarketChange),
      changePercent: rawNum(q.regularMarketChangePercent),
      volume: rawNum(q.regularMarketVolume),
    }));
  } catch {
    return [];
  }
}

export const fetchGainers = (count = 5) => fetchScreener('day_gainers', count);
export const fetchLosers = (count = 5) => fetchScreener('day_losers', count);
