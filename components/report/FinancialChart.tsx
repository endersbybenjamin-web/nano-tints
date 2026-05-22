import type { SparklineData } from '@/lib/market/types';
import { fmtShortDate } from '@/lib/market/format';

interface Props {
  data: SparklineData;
  positive: boolean;
}

export default function FinancialChart({ data, positive }: Props) {
  const pts = data.points.filter((p) => p.close != null && !isNaN(p.close));
  if (pts.length < 3) {
    return (
      <div className="h-48 bg-black/20 rounded-lg flex items-center justify-center text-zinc-600 text-sm font-mono">
        No chart data available
      </div>
    );
  }

  const closes = pts.map((p) => p.close);
  const vols = pts.map((p) => p.volume);

  const priceMin = Math.min(...closes);
  const priceMax = Math.max(...closes);
  const priceRange = priceMax - priceMin || 1;
  const volMax = Math.max(...vols) || 1;

  const VB_W = 560;
  const VB_H = 200;
  const PAD_L = 52;
  const PAD_R = 12;
  const PAD_T = 8;
  const CHART_H = 140;
  const VOL_H = 30;
  const VOL_TOP = PAD_T + CHART_H + 8;
  const CHART_W = VB_W - PAD_L - PAD_R;

  const xOf = (i: number) => PAD_L + (i / (pts.length - 1)) * CHART_W;
  const yOf = (c: number) => PAD_T + CHART_H - ((c - priceMin) / priceRange) * CHART_H;

  const linePts = closes.map((c, i) => `${xOf(i)},${yOf(c)}`).join(' ');
  const lastX = xOf(closes.length - 1);
  const lastY = yOf(closes[closes.length - 1]);
  const fillD = `M ${xOf(0)},${yOf(closes[0])} L ${linePts.replace(/,(?=[^ ])/g, ',')} L ${lastX},${PAD_T + CHART_H} L ${PAD_L},${PAD_T + CHART_H} Z`;

  const color = positive ? '#34d399' : '#f87171';
  const gradId = 'fc-main';
  const barW = Math.max(1.5, CHART_W / pts.length - 1);

  // Y-axis price ticks (5 levels)
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    price: priceMin + t * priceRange,
    y: PAD_T + CHART_H - t * CHART_H,
  }));

  // X-axis date ticks (5 evenly spaced)
  const xTickIdxs = [0, Math.floor(pts.length * 0.25), Math.floor(pts.length * 0.5), Math.floor(pts.length * 0.75), pts.length - 1];

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className="w-full"
      style={{ height: VB_H }}
      aria-label={`30-day price chart for ${data.symbol}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.45" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
        <clipPath id="fc-clip">
          <rect x={PAD_L} y={PAD_T} width={CHART_W} height={CHART_H} />
        </clipPath>
      </defs>

      {/* Horizontal grid lines */}
      {yTicks.map(({ y }, i) => (
        <line key={i} x1={PAD_L} y1={y} x2={VB_W - PAD_R} y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      ))}

      {/* Price fill */}
      <path d={fillD} fill={`url(#${gradId})`} clipPath="url(#fc-clip)" />

      {/* Price line */}
      <polyline
        points={linePts}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        clipPath="url(#fc-clip)"
      />

      {/* Current price dot */}
      <circle cx={lastX} cy={lastY} r="3.5" fill={color} />
      <circle cx={lastX} cy={lastY} r="6" fill={color} fillOpacity="0.15" />

      {/* Current price dashed line */}
      <line
        x1={PAD_L}
        y1={lastY}
        x2={VB_W - PAD_R}
        y2={lastY}
        stroke={color}
        strokeWidth="0.5"
        strokeDasharray="4,4"
        opacity="0.4"
      />

      {/* Y-axis price labels */}
      {yTicks.map(({ price, y }, i) => (
        <text key={i} x={PAD_L - 5} y={y + 4} textAnchor="end" fontSize="9" fill="#52525b" fontFamily="monospace">
          ${price.toFixed(0)}
        </text>
      ))}

      {/* Volume bars */}
      {vols.map((v, i) => {
        const bh = (v / volMax) * VOL_H;
        const bx = xOf(i) - barW / 2;
        return (
          <rect
            key={i}
            x={bx}
            y={VOL_TOP + VOL_H - bh}
            width={barW}
            height={bh}
            fill={color}
            opacity="0.25"
          />
        );
      })}

      {/* X-axis date labels */}
      {xTickIdxs.map((idx) => {
        const x = xOf(Math.min(idx, pts.length - 1));
        const label = fmtShortDate(pts[Math.min(idx, pts.length - 1)].timestamp);
        return (
          <text key={idx} x={x} y={VB_H - 2} textAnchor="middle" fontSize="9" fill="#52525b" fontFamily="monospace">
            {label}
          </text>
        );
      })}

      {/* Axis border */}
      <line x1={PAD_L} y1={PAD_T} x2={PAD_L} y2={PAD_T + CHART_H} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
    </svg>
  );
}
