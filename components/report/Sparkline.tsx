import type { SparklineData } from '@/lib/market/types';

interface Props {
  data: SparklineData;
  width?: number;
  height?: number;
  className?: string;
}

export default function Sparkline({ data, width = 80, height = 32, className = '' }: Props) {
  const pts = data.points.filter((p) => p.close != null && !isNaN(p.close));
  if (pts.length < 2) {
    return (
      <div
        style={{ width, height }}
        className={`bg-white/5 rounded animate-pulse ${className}`}
      />
    );
  }

  const closes = pts.map((p) => p.close);
  const min = Math.min(...closes);
  const max = Math.max(...closes);
  const range = max - min || 1;
  const PAD = 2;
  const W = width;
  const H = height;

  const coords = closes.map((c, i) => {
    const x = PAD + (i / (closes.length - 1)) * (W - PAD * 2);
    const y = PAD + (1 - (c - min) / range) * (H - PAD * 2);
    return [x, y] as [number, number];
  });

  const linePts = coords.map(([x, y]) => `${x},${y}`).join(' ');
  const lastX = coords[coords.length - 1][0];
  const fillD = `M ${coords[0][0]},${coords[0][1]} L ${linePts.replace(/,/g, ',')} L ${lastX},${H} L ${PAD},${H} Z`;

  const positive = closes[closes.length - 1] >= closes[0];
  const color = positive ? '#34d399' : '#f87171';
  const gradId = `sl-${data.symbol.replace(/\W/g, '_')}`;

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={fillD} fill={`url(#${gradId})`} />
      <polyline
        points={linePts}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
