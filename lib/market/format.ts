export function fmtNum(n: number, decimals = 2): string {
  return n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtPrice(n: number, isIndex = false): string {
  if (isIndex) return fmtNum(n);
  return `$${fmtNum(n)}`;
}

export function fmtChange(n: number, isIndex = false): string {
  const sign = n >= 0 ? '+' : '';
  const abs = Math.abs(n);
  const val = isIndex ? fmtNum(abs) : `$${fmtNum(abs)}`;
  return `${sign}${isIndex ? '' : ''}${n >= 0 ? '' : '-'}${val}`;
}

export function fmtPct(n: number): string {
  const sign = n >= 0 ? '+' : '';
  return `${sign}${fmtNum(n)}%`;
}

export function fmtVol(n: number): string {
  if (n >= 1e9) return `${fmtNum(n / 1e9, 2)}B`;
  if (n >= 1e6) return `${fmtNum(n / 1e6, 1)}M`;
  if (n >= 1e3) return `${fmtNum(n / 1e3, 1)}K`;
  return String(Math.round(n));
}

export function fmtMktCap(n: number): string {
  if (n >= 1e12) return `$${fmtNum(n / 1e12, 2)}T`;
  if (n >= 1e9) return `$${fmtNum(n / 1e9, 1)}B`;
  if (n >= 1e6) return `$${fmtNum(n / 1e6, 1)}M`;
  return `$${fmtVol(n)}`;
}

export function fmtDate(d: Date): string {
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'America/New_York',
  });
}

export function fmtTime(d: Date): string {
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
    timeZone: 'America/New_York',
  });
}

export function fmtAge(ts: number): string {
  const mins = Math.floor((Date.now() - ts) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export function fmtShortDate(ts: number): string {
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function clsChange(n: number): string {
  return n >= 0 ? 'text-emerald-400' : 'text-red-400';
}

export function isIndex(symbol: string): boolean {
  return symbol.startsWith('^');
}
