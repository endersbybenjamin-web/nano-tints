import type { Quote, SparklineData, PricePoint } from './types';

const YF_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  Accept: 'application/json, text/plain, */*',
  'Accept-Language': 'en-US,en;q=0.9',
  Referer: 'https://finance.yahoo.com/',
  Origin: 'https://finance.yahoo.com',
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function yfChart(symbol: string, range: string): Promise<any | null> {
  const encoded = encodeURIComponent(symbol);
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encoded}?interval=1d&range=${range}&includePrePost=false`;
  try {
    const res = await fetch(url, { headers: YF_HEADERS, cache: 'no-store' });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.chart?.result?.[0] ?? null;
  } catch {
    return null;
  }
}

export async function fetchQuotes(symbols: string[]): Promise<Quote[]> {
  const settled = await Promise.allSettled(symbols.map((s) => yfChart(s, '5d')));
  const quotes: Quote[] = [];

  settled.forEach((r, i) => {
    if (r.status === 'rejected' || !r.value) return;
    const meta = r.value.meta;
    const prevClose: number = meta.chartPreviousClose ?? meta.previousClose ?? 0;
    const price: number = meta.regularMarketPrice ?? 0;
    const change = price - prevClose;
    const changePercent = prevClose > 0 ? (change / prevClose) * 100 : 0;

    quotes.push({
      symbol: symbols[i],
      name: meta.shortName || meta.longName || symbols[i],
      price,
      change,
      changePercent,
      volume: meta.regularMarketVolume ?? 0,
      avgVolume: meta.averageDailyVolume3Month,
      marketCap: meta.marketCap,
      pe: meta.trailingPE,
      eps: meta.epsTrailingTwelveMonths,
      fiftyTwoWeekHigh: meta.fiftyTwoWeekHigh,
      fiftyTwoWeekLow: meta.fiftyTwoWeekLow,
      previousClose: prevClose,
      open: meta.regularMarketOpen,
      dayHigh: meta.regularMarketDayHigh,
      dayLow: meta.regularMarketDayLow,
      currency: meta.currency,
      marketState: meta.marketState,
    });
  });

  return quotes;
}

export async function fetchSparkline(symbol: string, range = '1mo'): Promise<SparklineData> {
  const chart = await yfChart(symbol, range);
  if (!chart) return { symbol, points: [] };

  const timestamps: number[] = chart.timestamp ?? [];
  const closes: number[] = chart.indicators?.quote?.[0]?.close ?? [];
  const volumes: number[] = chart.indicators?.quote?.[0]?.volume ?? [];

  const points: PricePoint[] = timestamps
    .map((ts: number, i: number) => ({
      timestamp: ts * 1000,
      close: closes[i],
      volume: volumes[i] ?? 0,
    }))
    .filter((p: PricePoint) => p.close != null && !isNaN(p.close));

  return { symbol, points };
}
