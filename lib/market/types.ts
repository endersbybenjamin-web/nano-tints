export interface Quote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  avgVolume?: number;
  marketCap?: number;
  pe?: number;
  eps?: number;
  fiftyTwoWeekHigh?: number;
  fiftyTwoWeekLow?: number;
  previousClose?: number;
  open?: number;
  dayHigh?: number;
  dayLow?: number;
  currency?: string;
  marketState?: string;
}

export interface PricePoint {
  timestamp: number;
  close: number;
  volume: number;
}

export interface SparklineData {
  symbol: string;
  points: PricePoint[];
}

export interface NewsItem {
  title: string;
  publisher: string;
  link: string;
  publishedAt: number;
}

export interface MarketMover {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
}

export interface VerificationResult {
  sourcesChecked: string[];
  crossCheckPassed: boolean;
  discrepancies: string[];
  generatedAt: string;
}

export interface ReportData {
  generatedAt: Date;
  indices: Quote[];
  commodities: Quote[];
  focusStocks: Quote[];
  sparklines: Record<string, SparklineData>;
  topGainers: MarketMover[];
  topLosers: MarketMover[];
  news: NewsItem[];
  verification: VerificationResult;
}
