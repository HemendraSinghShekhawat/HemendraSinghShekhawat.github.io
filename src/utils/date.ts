export function parseDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

// "Mar 30, 2026" — from YYYY-MM-DD string
export function formatDate(dateStr: string): string {
  return parseDate(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// "Apr 11" (no year) — for now page upcoming/recentlyDone
export function formatShortDate(dateStr: string): string {
  return parseDate(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

// "Mar 30 – Apr 11, 2026" or "Mar 30, 2026" — for log date ranges
export function formatDateRange(start: string, end?: string): string {
  if (!end) return formatDate(start);
  const s = parseDate(start);
  const e = parseDate(end);
  const sameYear = start.slice(0, 4) === end.slice(0, 4);
  const startStr = s.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  });
  const endStr = e.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return `${startStr} – ${endStr}`;
}

// "Mar 30, 2026" — from a Date object (blog post lists)
export function formatPostDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// "March 30, 2026" — from a Date object (blog post header)
export function formatPostDateLong(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
