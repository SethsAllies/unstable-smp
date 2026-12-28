import { format, formatDistanceToNowStrict, parseISO } from 'date-fns';

export function toDate(value: string | Date): Date {
  return value instanceof Date ? value : parseISO(value);
}

export function formatDate(value: string | Date, pattern = 'MMM d, yyyy'): string {
  return format(toDate(value), pattern);
}

export function formatShortDate(value: string | Date): string {
  return format(toDate(value), 'MMM d');
}

export function timeAgo(value: string | Date): string {
  return formatDistanceToNowStrict(toDate(value), { addSuffix: true });
}

export function compactNumber(value: number): string {
  if (!Number.isFinite(value)) return '0';
  if (Math.abs(value) >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`;
  if (Math.abs(value) >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (Math.abs(value) >= 10_000) return `${Math.round(value / 1_000)}K`;
  if (Math.abs(value) >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toLocaleString('en-US');
}

export function formatCount(value: number): string {
  return value.toLocaleString('en-US');
}

export function initials(name: string): string {
  return name
    .split(/[\s_-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function parseRawCount(value: string | number | null | undefined): number {
  if (typeof value === 'number') return value;
  if (!value) return 0;
  const parsed = Number.parseInt(String(value), 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

/** Splits a wiki-refreshed biography into its summary and attached source note. */
export function splitSourceNote(value: string | null | undefined): { summary: string; source: string | null } {
  if (!value) return { summary: '', source: null };
  const [summary] = value.split(/\n\s*Source:/i);
  const sourceMatch = value.match(/\n\s*(Source:\s*[\s\S]+)$/i);
  return { summary: summary.trim(), source: sourceMatch ? sourceMatch[1].trim() : null };
}
