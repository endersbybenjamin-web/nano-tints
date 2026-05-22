import type { NewsItem } from './types';

const YF_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  Accept: 'application/json',
  Referer: 'https://finance.yahoo.com/',
};

async function searchNews(query: string, count: number): Promise<NewsItem[]> {
  const url =
    `https://query2.finance.yahoo.com/v1/finance/search` +
    `?q=${encodeURIComponent(query)}&newsCount=${count}&quotesCount=0&enableFuzzyQuery=false`;
  try {
    const res = await fetch(url, { headers: YF_HEADERS, cache: 'no-store' });
    if (!res.ok) return [];
    const json = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (json?.news ?? []).map((item: any) => ({
      title: item.title ?? '',
      publisher: item.publisher ?? '',
      link: item.link ?? '#',
      publishedAt: (item.providerPublishTime ?? 0) * 1000,
    }));
  } catch {
    return [];
  }
}

const NEWS_QUERIES: { q: string; count: number }[] = [
  { q: 'oil crude Iran OPEC geopolitical energy', count: 6 },
  { q: 'S&P 500 NASDAQ Dow Jones market rally sell-off', count: 5 },
  { q: 'IQV IQVIA Holdings earnings revenue', count: 4 },
  { q: 'Federal Reserve interest rates inflation macro economy', count: 4 },
];

export async function fetchMarketNews(): Promise<NewsItem[]> {
  const settled = await Promise.allSettled(NEWS_QUERIES.map(({ q, count }) => searchNews(q, count)));

  const seen = new Set<string>();
  const all: NewsItem[] = [];

  for (const r of settled) {
    if (r.status !== 'fulfilled') continue;
    for (const item of r.value) {
      if (item.title && !seen.has(item.title)) {
        seen.add(item.title);
        all.push(item);
      }
    }
  }

  return all.sort((a, b) => b.publishedAt - a.publishedAt).slice(0, 20);
}
