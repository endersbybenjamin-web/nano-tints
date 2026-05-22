import type { Metadata } from 'next';
import { generateReport } from '@/lib/market/report';
import {
  fmtPrice,
  fmtPct,
  fmtVol,
  fmtMktCap,
  fmtDate,
  fmtTime,
  fmtAge,
  clsChange,
  isIndex,
} from '@/lib/market/format';
import Sparkline from '@/components/report/Sparkline';
import FinancialChart from '@/components/report/FinancialChart';
import type { Quote, MarketMover, NewsItem, SparklineData } from '@/lib/market/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Market Intelligence Report',
  robots: 'noindex, nofollow',
};

const DISPLAY_NAMES: Record<string, string> = {
  '^GSPC': 'S&P 500',
  '^DJI': 'Dow Jones',
  '^IXIC': 'NASDAQ Composite',
  '^RUT': 'Russell 2000',
  '^VIX': 'VIX',
  'CL=F': 'WTI Crude Oil',
  'BZ=F': 'Brent Crude',
  'GC=F': 'Gold',
  'NG=F': 'Natural Gas',
};

function displayName(q: Quote) {
  return DISPLAY_NAMES[q.symbol] ?? q.name;
}

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-[#0f0f0f] border border-white/[0.07] rounded-xl p-5 ${className}`}>
      {children}
    </div>
  );
}

function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="h-px flex-1 bg-white/8" />
      <span className="text-[10px] font-mono font-bold tracking-[0.22em] text-zinc-500 uppercase whitespace-nowrap">
        {text}
      </span>
      <div className="h-px flex-1 bg-white/8" />
    </div>
  );
}

function PriceBadge({ value, pct }: { value: number; pct: number }) {
  const cls = clsChange(value);
  return (
    <div className={`text-right font-mono ${cls}`}>
      <div className="text-sm font-semibold">{fmtPct(pct)}</div>
      <div className="text-xs opacity-75">
        {value >= 0 ? '+' : ''}
        {value.toFixed(2)}
      </div>
    </div>
  );
}

function IndexRow({
  quote,
  sparkline,
}: {
  quote: Quote;
  sparkline?: SparklineData;
}) {
  const idx = isIndex(quote.symbol);
  const priceStr = idx ? quote.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : fmtPrice(quote.price);
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-white/[0.05] last:border-0">
      <div className="w-36 flex-shrink-0">
        <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
          {quote.symbol.replace('^', '')}
        </div>
        <div className="text-sm text-white font-medium leading-tight">{displayName(quote)}</div>
      </div>
      <div className="flex-1 text-right font-mono text-white font-semibold text-sm">
        {priceStr}
      </div>
      <PriceBadge value={quote.change} pct={quote.changePercent} />
      {sparkline ? (
        <Sparkline data={sparkline} width={80} height={30} className="flex-shrink-0" />
      ) : (
        <div className="w-20 h-[30px] flex-shrink-0" />
      )}
    </div>
  );
}

function MoverTable({
  movers,
  side,
}: {
  movers: MarketMover[];
  side: 'gain' | 'loss';
}) {
  const isGain = side === 'gain';
  const accent = isGain ? 'text-emerald-400' : 'text-red-400';
  const dot = isGain ? 'bg-emerald-400' : 'bg-red-400';

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-2 h-2 rounded-full ${dot}`} />
        <span className={`text-[10px] font-mono font-bold tracking-widest uppercase ${accent}`}>
          {isGain ? 'Top Gainers' : 'Top Losers'}
        </span>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr>
            {['#', 'Symbol / Name', 'Price', 'Chg %', 'Volume'].map((h, i) => (
              <th
                key={h}
                className={`pb-2 text-[10px] font-mono tracking-widest text-zinc-600 border-b border-white/8 ${
                  i === 0 ? 'text-left w-5' : i === 1 ? 'text-left' : 'text-right'
                }`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {movers.length > 0 ? (
            movers.map((m, i) => (
              <tr key={m.symbol} className="border-b border-white/[0.04] last:border-0">
                <td className="py-2 pr-2 text-zinc-600 font-mono text-xs">{i + 1}</td>
                <td className="py-2">
                  <div className="font-mono text-[10px] text-zinc-500">{m.symbol}</div>
                  <div className="text-white text-xs truncate max-w-[130px]">{m.name}</div>
                </td>
                <td className="py-2 text-right font-mono text-white text-xs">
                  ${m.price.toFixed(2)}
                </td>
                <td className={`py-2 text-right font-mono text-xs font-bold ${clsChange(m.changePercent)}`}>
                  {fmtPct(m.changePercent)}
                </td>
                <td className="py-2 text-right font-mono text-zinc-500 text-xs">{fmtVol(m.volume)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="py-6 text-center text-zinc-600 text-xs font-mono">
                Data unavailable
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-baseline py-1.5 border-b border-white/[0.04] last:border-0">
      <span className="text-xs text-zinc-500">{label}</span>
      <span className="text-xs font-mono text-white font-medium">{value}</span>
    </div>
  );
}

function NewsRow({ item }: { item: NewsItem }) {
  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-start gap-3 py-2.5 border-b border-white/[0.05] last:border-0 group hover:bg-white/[0.02] -mx-1 px-1 rounded transition-colors"
    >
      <div className="w-1 h-1 rounded-full bg-blue-400/70 mt-2 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-xs text-zinc-300 leading-snug group-hover:text-white transition-colors line-clamp-2">
          {item.title}
        </p>
        <div className="flex items-center gap-1.5 mt-1">
          <span className="text-[10px] font-mono text-zinc-600">{item.publisher}</span>
          {item.publishedAt > 0 && (
            <>
              <span className="text-zinc-700 text-[10px]">·</span>
              <span className="text-[10px] font-mono text-zinc-600">{fmtAge(item.publishedAt)}</span>
            </>
          )}
        </div>
      </div>
    </a>
  );
}

export default async function ReportPage() {
  const report = await generateReport();

  const spx = report.indices.find((q) => q.symbol === '^GSPC');
  const vix = report.indices.find((q) => q.symbol === '^VIX');
  const iqv = report.focusStocks.find((q) => q.symbol === 'IQV');
  const iqvSparkline = report.sparklines['IQV'];

  const marketOpen = spx?.marketState === 'REGULAR';

  // Categorise news
  const oilIranNews = report.news
    .filter((n) => /oil|crude|iran|opec|brent|wti|barrel|petrol|energy/i.test(n.title))
    .slice(0, 5);

  const macroNews = report.news
    .filter(
      (n) =>
        !oilIranNews.includes(n) &&
        /s&p|nasdaq|dow|market|fed|rate|inflation|gdp|economy|stock|equit/i.test(n.title),
    )
    .slice(0, 5);

  const iqvNews = report.news.filter((n) => /iqvia|iqv\b/i.test(n.title)).slice(0, 4);

  const otherNews = report.news
    .filter((n) => !oilIranNews.includes(n) && !macroNews.includes(n) && !iqvNews.includes(n))
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-[#080808] text-zinc-100 print:bg-white print:text-black">
      {/* ── Report Header ──────────────────────────────────────── */}
      <div className="border-b border-white/8 bg-[#0b0b0b]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1.5">
                <span className="text-[9px] font-mono tracking-[0.3em] text-zinc-600 uppercase">
                  Confidential · Authorized Recipients Only
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[9px] font-mono font-bold border ${
                    marketOpen
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : 'bg-zinc-800 text-zinc-500 border-zinc-700'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      marketOpen ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-600'
                    }`}
                  />
                  {marketOpen ? 'MARKET OPEN' : 'MARKET CLOSED'}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-[family-name:var(--font-montserrat)]">
                Market Intelligence Report
              </h1>
              <p className="text-zinc-500 text-sm mt-1 font-mono">
                {fmtDate(report.generatedAt)} · {fmtTime(report.generatedAt)}
              </p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className="text-right">
                <div className="text-[10px] text-zinc-600 font-mono uppercase tracking-widest">
                  Prepared for
                </div>
                <div className="text-sm text-zinc-200 font-semibold">Brett Christian-Burgess</div>
                <div className="text-[10px] text-zinc-500 font-mono">IQVIA Holdings · Analyst</div>
              </div>
              <a
                href="/report"
                className="text-[10px] font-mono text-zinc-600 hover:text-zinc-400 transition-colors border border-white/8 rounded px-2 py-1"
              >
                ↺ Refresh Data
              </a>
            </div>
          </div>

          {/* Headline ticker */}
          {spx && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 mt-4 pt-4 border-t border-white/[0.06]">
              {report.indices.filter((q) => q.symbol !== '^VIX').map((q) => (
                <div key={q.symbol} className="flex items-baseline gap-1.5">
                  <span className="text-[10px] text-zinc-500 font-mono">
                    {DISPLAY_NAMES[q.symbol] ?? q.symbol}
                  </span>
                  <span className="text-sm font-mono font-semibold text-white">
                    {q.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  <span className={`text-[10px] font-mono ${clsChange(q.changePercent)}`}>
                    {fmtPct(q.changePercent)}
                  </span>
                </div>
              ))}
              {vix && (
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[10px] text-zinc-500 font-mono">VIX</span>
                  <span className="text-sm font-mono font-semibold text-white">
                    {vix.price.toFixed(2)}
                  </span>
                  <span className={`text-[10px] font-mono ${clsChange(vix.changePercent)}`}>
                    {fmtPct(vix.changePercent)}
                  </span>
                </div>
              )}
              {/* IQV in ticker */}
              {iqv && (
                <div className="flex items-baseline gap-1.5 ml-2 pl-2 border-l border-white/10">
                  <span className="text-[10px] text-zinc-500 font-mono">IQV</span>
                  <span className="text-sm font-mono font-semibold text-white">
                    {fmtPrice(iqv.price)}
                  </span>
                  <span className={`text-[10px] font-mono ${clsChange(iqv.changePercent)}`}>
                    {fmtPct(iqv.changePercent)}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Body ───────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">

        {/* Row 1 — Indices + Commodities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Indices */}
          <Section>
            <SectionLabel text="US Equity Indices" />
            {report.indices.length > 0 ? (
              report.indices.map((q) => (
                <IndexRow key={q.symbol} quote={q} sparkline={report.sparklines[q.symbol]} />
              ))
            ) : (
              <p className="text-zinc-600 text-xs font-mono text-center py-6">No index data</p>
            )}
          </Section>

          {/* Commodities */}
          <Section>
            <SectionLabel text="Commodities" />
            {report.commodities.length > 0 ? (
              report.commodities.map((q) => (
                <IndexRow key={q.symbol} quote={q} sparkline={report.sparklines[q.symbol]} />
              ))
            ) : (
              <p className="text-zinc-600 text-xs font-mono text-center py-6">No commodity data</p>
            )}
            {/* Oil / Iran callout */}
            {oilIranNews.length > 0 && (
              <div className="mt-4 p-3 bg-amber-500/[0.06] border border-amber-500/15 rounded-lg">
                <div className="text-[9px] font-mono tracking-[0.25em] text-amber-500/60 mb-2 uppercase">
                  Oil · Geopolitics
                </div>
                {oilIranNews.slice(0, 2).map((n) => (
                  <a
                    key={n.title}
                    href={n.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mb-2 last:mb-0"
                  >
                    <p className="text-[11px] text-amber-200/65 hover:text-amber-200 transition-colors leading-snug">
                      {n.title}
                    </p>
                    <p className="text-[9px] font-mono text-zinc-600 mt-0.5">
                      {n.publisher}
                      {n.publishedAt > 0 ? ` · ${fmtAge(n.publishedAt)}` : ''}
                    </p>
                  </a>
                ))}
              </div>
            )}
          </Section>
        </div>

        {/* Row 2 — Movers */}
        <Section>
          <SectionLabel text="Today's Market Movers" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <MoverTable movers={report.topGainers} side="gain" />
            <MoverTable movers={report.topLosers} side="loss" />
          </div>
        </Section>

        {/* Row 3 — Focus Stock: IQV */}
        {iqv ? (
          <Section>
            <SectionLabel text="Focus: IQVIA Holdings (IQV · NYSE)" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Price + chart */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-4xl font-bold text-white font-mono tracking-tight">
                      {fmtPrice(iqv.price)}
                    </div>
                    <div className={`text-lg font-mono font-semibold mt-0.5 ${clsChange(iqv.change)}`}>
                      {iqv.change >= 0 ? '+' : ''}{iqv.change.toFixed(2)}{' '}
                      <span className="text-base">({fmtPct(iqv.changePercent)})</span>
                    </div>
                    <div className="text-xs text-zinc-600 font-mono mt-1">
                      Prev. close {fmtPrice(iqv.previousClose ?? 0)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded border text-xs font-mono font-bold ${
                        iqv.changePercent >= 0
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-red-500/10 text-red-400 border-red-500/20'
                      }`}
                    >
                      {iqv.changePercent >= 0 ? '▲' : '▼'}
                      {Math.abs(iqv.changePercent).toFixed(2)}%
                    </div>
                    <div className="text-[10px] font-mono text-zinc-600 mt-1">
                      {iqv.marketState === 'REGULAR'
                        ? 'Regular Session'
                        : iqv.marketState === 'POST'
                        ? 'After Hours'
                        : iqv.marketState === 'PRE'
                        ? 'Pre-Market'
                        : 'Closed'}
                    </div>
                  </div>
                </div>

                {/* Chart */}
                {iqvSparkline && iqvSparkline.points.length > 2 ? (
                  <div className="bg-black/25 rounded-xl p-4 border border-white/[0.05]">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[9px] font-mono tracking-[0.2em] text-zinc-600 uppercase">
                        30-Day Price & Volume
                      </span>
                      <span className={`text-[9px] font-mono ${clsChange(iqv.changePercent)}`}>
                        {iqv.changePercent >= 0 ? '+' : ''}
                        {(
                          ((iqvSparkline.points[iqvSparkline.points.length - 1].close -
                            iqvSparkline.points[0].close) /
                            iqvSparkline.points[0].close) *
                          100
                        ).toFixed(2)}
                        % (30d)
                      </span>
                    </div>
                    <FinancialChart data={iqvSparkline} positive={iqv.changePercent >= 0} />
                  </div>
                ) : (
                  <div className="h-36 bg-black/20 rounded-xl flex items-center justify-center text-zinc-600 text-xs font-mono">
                    Chart data unavailable
                  </div>
                )}
              </div>

              {/* Key metrics */}
              <div>
                <div className="text-[9px] font-mono tracking-[0.2em] text-zinc-600 uppercase mb-2">
                  Key Metrics
                </div>
                <MetricRow label="Market Cap" value={iqv.marketCap ? fmtMktCap(iqv.marketCap) : '—'} />
                <MetricRow label="P/E Ratio (TTM)" value={iqv.pe ? `${iqv.pe.toFixed(1)}×` : '—'} />
                <MetricRow label="EPS (TTM)" value={iqv.eps ? fmtPrice(iqv.eps) : '—'} />
                <MetricRow label="Volume" value={fmtVol(iqv.volume)} />
                <MetricRow label="Avg Volume (90d)" value={iqv.avgVolume ? fmtVol(iqv.avgVolume) : '—'} />
                <MetricRow
                  label="Vol/Avg Ratio"
                  value={
                    iqv.avgVolume && iqv.avgVolume > 0
                      ? `${(iqv.volume / iqv.avgVolume).toFixed(2)}×`
                      : '—'
                  }
                />
                <div className="h-px bg-white/6 my-2" />
                <MetricRow label="Open" value={iqv.open ? fmtPrice(iqv.open) : '—'} />
                <MetricRow
                  label="Day Range"
                  value={
                    iqv.dayLow && iqv.dayHigh
                      ? `${fmtPrice(iqv.dayLow)} – ${fmtPrice(iqv.dayHigh)}`
                      : '—'
                  }
                />
                <MetricRow
                  label="52-Week High"
                  value={iqv.fiftyTwoWeekHigh ? fmtPrice(iqv.fiftyTwoWeekHigh) : '—'}
                />
                <MetricRow
                  label="52-Week Low"
                  value={iqv.fiftyTwoWeekLow ? fmtPrice(iqv.fiftyTwoWeekLow) : '—'}
                />
                {iqv.fiftyTwoWeekHigh && iqv.fiftyTwoWeekLow && (
                  <div className="mt-3">
                    <div className="text-[9px] font-mono text-zinc-600 mb-1.5 tracking-wider">
                      52-WEEK RANGE
                    </div>
                    <div className="relative h-1.5 bg-white/8 rounded-full overflow-hidden">
                      <div
                        className="absolute left-0 top-0 h-full bg-blue-500/50 rounded-full"
                        style={{
                          width: `${
                            ((iqv.price - iqv.fiftyTwoWeekLow!) /
                              (iqv.fiftyTwoWeekHigh! - iqv.fiftyTwoWeekLow!)) *
                            100
                          }%`,
                        }}
                      />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-[9px] font-mono text-zinc-600">
                        {fmtPrice(iqv.fiftyTwoWeekLow)}
                      </span>
                      <span className="text-[9px] font-mono text-zinc-600">
                        {fmtPrice(iqv.fiftyTwoWeekHigh)}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* IQV news */}
            {iqvNews.length > 0 && (
              <div className="mt-5 pt-4 border-t border-white/[0.06]">
                <div className="text-[9px] font-mono tracking-[0.25em] text-zinc-600 mb-3 uppercase">
                  IQVIA Latest News
                </div>
                {iqvNews.map((n) => (
                  <NewsRow key={n.title} item={n} />
                ))}
              </div>
            )}
          </Section>
        ) : (
          <Section>
            <SectionLabel text="Focus: IQVIA Holdings (IQV)" />
            <p className="text-zinc-600 text-xs font-mono text-center py-6">
              IQV data unavailable — check connection
            </p>
          </Section>
        )}

        {/* Row 4 — News */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Section>
            <SectionLabel text="Macro & Market Headlines" />
            {macroNews.concat(otherNews).slice(0, 7).length > 0 ? (
              macroNews.concat(otherNews).slice(0, 7).map((n) => <NewsRow key={n.title} item={n} />)
            ) : (
              <p className="text-zinc-600 text-xs font-mono text-center py-6">No headlines</p>
            )}
          </Section>
          <Section>
            <SectionLabel text="Oil, Energy & Geopolitics" />
            {oilIranNews.length > 0 ? (
              oilIranNews.map((n) => <NewsRow key={n.title} item={n} />)
            ) : (
              <p className="text-zinc-600 text-xs font-mono text-center py-6">No headlines</p>
            )}
          </Section>
        </div>

        {/* Row 5 — Verification & Sources */}
        <div className="bg-[#090909] border border-white/[0.05] rounded-xl p-5">
          <SectionLabel text="Data Integrity & Sources" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Verification status */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`w-2 h-2 rounded-full ${
                    report.verification.crossCheckPassed ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                />
                <span
                  className={`text-[10px] font-mono font-bold tracking-widest ${
                    report.verification.crossCheckPassed ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                >
                  {report.verification.crossCheckPassed
                    ? 'CROSS-CHECK PASSED'
                    : 'REVIEW NOTES BELOW'}
                </span>
              </div>
              {report.verification.discrepancies.length > 0 ? (
                <ul className="space-y-1.5">
                  {report.verification.discrepancies.map((d, i) => (
                    <li key={i} className="text-[11px] font-mono text-amber-300/70 leading-snug">
                      ⚠ {d}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[11px] text-zinc-600 font-mono">
                  All data points verified. No anomalies detected.
                </p>
              )}
              <div className="mt-4 text-[10px] text-zinc-700 font-mono space-y-0.5">
                <div>Report generated: {report.verification.generatedAt}</div>
                <div>Delay: up to 15 min during market hours (Yahoo Finance)</div>
              </div>
            </div>

            {/* Sources cited */}
            <div>
              <div className="text-[9px] font-mono tracking-[0.25em] text-zinc-600 mb-3 uppercase">
                Sources Cited
              </div>
              <ol className="space-y-2">
                {report.verification.sourcesChecked.map((src, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[10px] font-mono text-zinc-700 flex-shrink-0">[{i + 1}]</span>
                    <span className="text-[11px] font-mono text-zinc-500 leading-snug">{src}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-4 p-3 bg-white/[0.02] rounded-lg border border-white/[0.04]">
                <p className="text-[10px] text-zinc-700 font-mono leading-relaxed">
                  All market data provided by Yahoo Finance. Prices are delayed up to 15 minutes
                  during regular trading hours. This report is for informational purposes only and
                  does not constitute investment advice. Past performance is not indicative of future
                  results.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="border-t border-white/[0.05] mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-mono text-zinc-700">
            Market Intelligence Report · {report.generatedAt.getFullYear()}
          </span>
          <a
            href="/report"
            className="text-[10px] font-mono text-zinc-600 hover:text-zinc-400 transition-colors"
          >
            ↺ Generate New Report
          </a>
        </div>
      </div>
    </div>
  );
}
