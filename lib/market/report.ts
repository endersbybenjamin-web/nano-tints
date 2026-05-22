import { fetchQuotes, fetchSparkline } from './quotes';
import { fetchGainers, fetchLosers } from './movers';
import { fetchMarketNews } from './news';
import type { ReportData, SparklineData } from './types';

const INDEX_SYMBOLS = ['^GSPC', '^DJI', '^IXIC', '^RUT', '^VIX'];
const COMMODITY_SYMBOLS = ['CL=F', 'BZ=F', 'GC=F', 'NG=F'];
const FOCUS_SYMBOLS = ['IQV'];
const SPARKLINE_SYMBOLS = ['^GSPC', '^DJI', '^IXIC', 'CL=F', 'BZ=F', 'IQV'];

export async function generateReport(): Promise<ReportData> {
  const generatedAt = new Date();

  const [indicesR, commoditiesR, focusR, gainersR, losersR, newsR] = await Promise.allSettled([
    fetchQuotes(INDEX_SYMBOLS),
    fetchQuotes(COMMODITY_SYMBOLS),
    fetchQuotes(FOCUS_SYMBOLS),
    fetchGainers(5),
    fetchLosers(5),
    fetchMarketNews(),
  ]);

  const indices = indicesR.status === 'fulfilled' ? indicesR.value : [];
  const commodities = commoditiesR.status === 'fulfilled' ? commoditiesR.value : [];
  const focusStocks = focusR.status === 'fulfilled' ? focusR.value : [];
  const topGainers = gainersR.status === 'fulfilled' ? gainersR.value : [];
  const topLosers = losersR.status === 'fulfilled' ? losersR.value : [];
  const news = newsR.status === 'fulfilled' ? newsR.value : [];

  // Fetch sparkline history for key symbols in parallel
  const sparklineResults = await Promise.allSettled(
    SPARKLINE_SYMBOLS.map((sym) => fetchSparkline(sym, '1mo')),
  );

  const sparklines: Record<string, SparklineData> = {};
  sparklineResults.forEach((r, i) => {
    if (r.status === 'fulfilled') sparklines[SPARKLINE_SYMBOLS[i]] = r.value;
  });

  // Accuracy verification
  const discrepancies: string[] = [];

  for (const stock of focusStocks) {
    const sl = sparklines[stock.symbol];
    if (sl && sl.points.length > 0) {
      const lastPt = sl.points[sl.points.length - 1];
      const ageHours = (Date.now() - lastPt.timestamp) / 3600000;
      // Flag if sparkline data is older than 4 days (covers weekends)
      if (ageHours > 96) {
        discrepancies.push(
          `${stock.symbol}: Sparkline data is ${Math.round(ageHours)}h old — market may have been closed`,
        );
      }
      // Flag large divergence between quote price and last sparkline close
      const diff = Math.abs(lastPt.close - stock.price) / stock.price;
      if (diff > 0.03) {
        discrepancies.push(
          `${stock.symbol}: Quote $${stock.price.toFixed(2)} diverges ${(diff * 100).toFixed(1)}% from last close $${lastPt.close.toFixed(2)}`,
        );
      }
    }
  }

  for (const idx of indices) {
    if (idx.price === 0) discrepancies.push(`${idx.symbol}: No price data returned`);
  }

  const sourcesChecked = [
    'Yahoo Finance — v8/chart (equity quotes & price history)',
    'Yahoo Finance — v1/screener (market movers)',
    'Yahoo Finance — v1/search (financial news)',
  ];

  return {
    generatedAt,
    indices,
    commodities,
    focusStocks,
    sparklines,
    topGainers,
    topLosers,
    news,
    verification: {
      sourcesChecked,
      crossCheckPassed: discrepancies.length === 0,
      discrepancies,
      generatedAt: generatedAt.toISOString(),
    },
  };
}
