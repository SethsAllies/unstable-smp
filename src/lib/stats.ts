import type { EnrichedPlayer, PlayerRow } from './types';

// Same weighting the original dashboard's mock leaderboard defined.
export function overallRank(player: Pick<PlayerRow, 'pvp_score' | 'event_score' | 'lore_points'>): number {
  return Math.round((player.pvp_score ?? 0) * 0.5 + (player.event_score ?? 0) * 0.3 + (player.lore_points ?? 0) * 0.2);
}

export function winRate(player: Pick<PlayerRow, 'wins' | 'losses'>): number {
  const wins = player.wins ?? 0;
  const losses = player.losses ?? 0;
  const total = wins + losses;
  return total > 0 ? Math.round((wins / total) * 100) : 0;
}

export function kdRatio(player: Pick<PlayerRow, 'kills' | 'deaths'>): string {
  const kills = player.kills ?? 0;
  const deaths = player.deaths ?? 0;
  return deaths > 0 ? (kills / deaths).toFixed(2) : String(kills);
}

export function enrichPlayer(player: PlayerRow): EnrichedPlayer {
  return {
    ...player,
    overall: overallRank(player),
    winRate: winRate(player),
    kd: kdRatio(player)
  };
}

export function sortPlayers(players: PlayerRow[]): EnrichedPlayer[] {
  return players
    .map(enrichPlayer)
    .sort((a, b) => b.overall - a.overall || b.pvp_score! - a.pvp_score! || a.display_name.localeCompare(b.display_name));
}

export interface SeriesPoint {
  label: string;
  fullLabel: string;
  value: number;
}

function monthKey(date: Date): string {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
}

function monthLabel(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit', timeZone: 'UTC' }).replace(' ', " '");
}

/**
 * Builds a cumulative monthly series from real timestamps. Each bucket is the
 * number of records recorded on or before the end of that month.
 */
export function cumulativeMonthlySeries(dates: string[], months = 13): SeriesPoint[] {
  const now = new Date();
  const buckets: { key: string; label: string; fullLabel: string; end: number }[] = [];

  for (let i = months - 1; i >= 0; i -= 1) {
    const cursor = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i + 1, 0, 23, 59, 59));
    buckets.push({
      key: monthKey(cursor),
      label: monthLabel(cursor),
      fullLabel: cursor.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
      end: cursor.getTime()
    });
  }

  const timestamps = dates
    .map((value) => new Date(value).getTime())
    .filter((value) => Number.isFinite(value))
    .sort((a, b) => a - b);

  return buckets.map((bucket) => ({
    label: bucket.label,
    fullLabel: bucket.fullLabel,
    value: timestamps.filter((timestamp) => timestamp <= bucket.end).length
  }));
}

/** Distribution of archive records across wiki categories. */
export function countByCategory(items: { category: string }[]): { category: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);
}
