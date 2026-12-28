import { formatDate } from './format';
import type { ChangelogRow, LoreEventRow, NewsArticleRow, PlayerRow, WikiArticleRow } from './types';

/**
 * Every date in the anniversary experience is derived from rows that actually
 * exist in the Unstable SMP Supabase project. Nothing here is hard-coded
 * history except the fallback launch date used only when the database is
 * unreachable (the first roster profiles were recorded on 2025-12-16 UTC,
 * which is also the `players` migration date).
 */
export const FALLBACK_LAUNCH_DATE = '2025-12-16';

export type AnniversaryTone = 'origin' | 'release' | 'archive' | 'anniversary';

export interface AnniversaryEntry {
  title: string;
  description: string;
  tag?: string;
}

export interface AnniversaryMilestone {
  id: string;
  date: string;
  title: string;
  body: string;
  evidence: string;
  tone: AnniversaryTone;
  entries?: AnniversaryEntry[];
}

export interface AnniversaryCounters {
  days: number;
  players: number;
  wiki: number;
  updates: number;
  news: number;
  lore: number;
}

export interface AnniversaryData {
  launchDate: string;
  anniversaryDate: string;
  daysSinceLaunch: number;
  milestones: AnniversaryMilestone[];
  counters: AnniversaryCounters;
  archiveFirstDate: string | null;
  archiveLastDate: string | null;
  hasDatabaseData: boolean;
}

export interface AnniversaryInput {
  players: Pick<PlayerRow, 'display_name' | 'created_at'>[];
  changelog: Pick<ChangelogRow, 'title' | 'description' | 'tag' | 'published_at'>[];
  wiki: Pick<WikiArticleRow, 'title' | 'category' | 'last_updated'>[];
  news: Pick<NewsArticleRow, 'title' | 'published_at'>[];
  lore: Pick<LoreEventRow, 'title' | 'event_date'>[];
  firstSubscriberAt: string | null;
  now?: Date;
}

const DAY_MS = 24 * 60 * 60 * 1000;

function dayKey(value: string | Date): string {
  return new Date(value).toISOString().slice(0, 10);
}

function earliestDate(values: string[]): string | null {
  const sorted = values
    .map((value) => new Date(value).getTime())
    .filter((value) => Number.isFinite(value))
    .sort((a, b) => a - b);
  return sorted.length ? new Date(sorted[0]).toISOString() : null;
}

function latestDate(values: string[]): string | null {
  const sorted = values
    .map((value) => new Date(value).getTime())
    .filter((value) => Number.isFinite(value))
    .sort((a, b) => b - a);
  return sorted.length ? new Date(sorted[0]).toISOString() : null;
}

function addOneYear(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00.000Z`);
  date.setUTCFullYear(date.getUTCFullYear() + 1);
  return date.toISOString().slice(0, 10);
}

export function buildAnniversaryData(input: AnniversaryInput): AnniversaryData {
  const now = input.now ?? new Date();
  const milestones: AnniversaryMilestone[] = [];

  const playerDates = input.players.map((player) => player.created_at).filter(Boolean);
  const earliestPlayer = earliestDate(playerDates);

  const launchDate = earliestPlayer ? dayKey(earliestPlayer) : FALLBACK_LAUNCH_DATE;
  const anniversaryDate = addOneYear(launchDate);

  // ---- Origin: first roster profiles ever recorded -------------------------
  if (earliestPlayer && input.players.length > 0) {
    const firstDay = dayKey(earliestPlayer);
    const firstProfiles = input.players
      .filter((player) => dayKey(player.created_at) === firstDay)
      .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());

    milestones.push({
      id: 'origin-roster',
      date: firstDay,
      title: 'The first roster profiles are recorded',
      body: `The dashboard's database records its first ${firstProfiles.length} roster profile${firstProfiles.length === 1 ? '' : 's'}: ${firstProfiles.map((p) => p.display_name).join(', ')}.`,
      evidence: 'players table · created_at',
      tone: 'origin'
    });
  }

  // ---- Newsletter ----------------------------------------------------------
  if (input.firstSubscriberAt) {
    milestones.push({
      id: 'newsletter-first',
      date: dayKey(input.firstSubscriberAt),
      title: 'First newsletter subscriber',
      body: 'The Unstable SMP newsletter records its first subscription.',
      evidence: 'newsletter_subscribers table · subscribed_at',
      tone: 'release'
    });
  }

  // ---- Changelog entries, grouped by publish day ---------------------------
  const changelogByDay = new Map<string, AnniversaryMilestone['entries']>();
  const sortedChangelog = [...input.changelog].sort(
    (a, b) => new Date(a.published_at).getTime() - new Date(b.published_at).getTime()
  );
  for (const entry of sortedChangelog) {
    const key = dayKey(entry.published_at);
    const bucket = changelogByDay.get(key) ?? [];
    bucket.push({ title: entry.title, description: entry.description, tag: entry.tag });
    changelogByDay.set(key, bucket);
  }
  for (const [date, entries] of changelogByDay) {
    const first = entries![0];
    milestones.push({
      id: `changelog-${date}`,
      date,
      title: first.title,
      body: `Changelog records ${entries!.length} update${entries!.length === 1 ? '' : 's'} on this day.`,
      evidence: 'changelog_entries table · published_at',
      tone: 'release',
      entries
    });
  }

  // ---- Archive growth: wiki, news, lore (all from recorded timestamps) -----
  if (input.wiki.length > 0) {
    const wikiDates = input.wiki.map((article) => article.last_updated);
    const first = earliestDate(wikiDates);
    const last = latestDate(wikiDates);
    const categories = new Map<string, number>();
    for (const article of input.wiki) categories.set(article.category, (categories.get(article.category) ?? 0) + 1);
    const breakdown = [...categories.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([category, count]) => `${count} ${category}`)
      .join(', ');

    milestones.push({
      id: 'archive-wiki',
      date: last ? dayKey(last) : launchDate,
      title: `The wiki archive holds ${input.wiki.length} articles`,
      body: `Categorized as ${breakdown}. Recorded revisions span ${first ? formatDate(first) : 'unknown'} to ${last ? formatDate(last) : 'unknown'}.`,
      evidence: 'wiki_articles table · last_updated',
      tone: 'archive'
    });
  }

  if (input.news.length > 0) {
    const newsDates = input.news.map((article) => article.published_at);
    const first = earliestDate(newsDates);
    const last = latestDate(newsDates);
    milestones.push({
      id: 'archive-news',
      date: last ? dayKey(last) : launchDate,
      title: `News archive reaches ${input.news.length} updates`,
      body: `Published between ${first ? formatDate(first) : 'unknown'} and ${last ? formatDate(last) : 'unknown'}.`,
      evidence: 'news_articles table · published_at',
      tone: 'archive'
    });
  }

  if (input.lore.length > 0) {
    const loreDates = input.lore.map((event) => event.event_date);
    const first = earliestDate(loreDates);
    const last = latestDate(loreDates);
    milestones.push({
      id: 'archive-lore',
      date: last ? dayKey(last) : launchDate,
      title: `Lore timeline records ${input.lore.length} entries`,
      body: `Timeline dates run from ${first ? formatDate(first) : 'unknown'} to ${last ? formatDate(last) : 'unknown'}. Timeline dates are the wiki revision dates, not the dates of the story events.`,
      evidence: 'lore_events table · event_date',
      tone: 'archive'
    });
  }

  // ---- The anniversary itself ----------------------------------------------
  milestones.push({
    id: 'anniversary',
    date: anniversaryDate,
    title: 'Unstable SMP turns one',
    body: 'The anniversary edition launches on SvelteKit with the same database, creators, and history behind it.',
    evidence: 'Anniversary edition release',
    tone: 'anniversary'
  });

  milestones.sort((a, b) => {
    const byDate = a.date.localeCompare(b.date);
    if (byDate !== 0) return byDate;
    return toneOrder(a.tone) - toneOrder(b.tone);
  });

  const launchTime = new Date(`${launchDate}T00:00:00.000Z`).getTime();
  const daysSinceLaunch = Math.max(0, Math.floor((now.getTime() - launchTime) / DAY_MS));

  const archiveDates = [
    ...input.wiki.map((item) => item.last_updated),
    ...input.news.map((item) => item.published_at),
    ...input.lore.map((item) => item.event_date),
    ...input.changelog.map((item) => item.published_at)
  ];

  return {
    launchDate,
    anniversaryDate,
    daysSinceLaunch,
    milestones,
    counters: {
      days: daysSinceLaunch,
      players: input.players.length,
      wiki: input.wiki.length,
      updates: input.changelog.length,
      news: input.news.length,
      lore: input.lore.length
    },
    archiveFirstDate: earliestDate(archiveDates),
    archiveLastDate: latestDate(archiveDates),
    hasDatabaseData: input.players.length + input.wiki.length + input.news.length + input.changelog.length + input.lore.length > 0
  };
}

function toneOrder(tone: AnniversaryTone): number {
  return { origin: 0, release: 1, archive: 2, anniversary: 3 }[tone];
}
