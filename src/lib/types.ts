import type { Database } from './database.types';

type Tables = Database['public']['Tables'];

export type PlayerRow = Tables['players']['Row'];
export type ChangelogRow = Tables['changelog_entries']['Row'];
export type WikiArticleRow = Tables['wiki_articles']['Row'];
export type NewsArticleRow = Tables['news_articles']['Row'];
export type LoreEventRow = Tables['lore_events']['Row'];
export type PollRow = Tables['polls']['Row'];
export type PollOptionRow = Tables['poll_options']['Row'];
export type PollVoteRow = Tables['poll_votes']['Row'];
export type FanArtRow = Tables['fan_art']['Row'];
export type FanArtVoteRow = Tables['fan_art_votes']['Row'];
export type HeroSlideRow = Tables['hero_slides']['Row'];
export type SiteContentRow = Tables['site_content']['Row'];
export type NewsletterRow = Tables['newsletter_subscribers']['Row'];

export type WikiCategory = 'Episode' | 'Character' | 'Event' | 'Lore';
export type ChangelogTag = 'feature' | 'fix' | 'update' | 'content';
export type PollType = 'prediction' | 'favorite_player' | 'event' | 'general';

export interface PollWithOptions extends PollRow {
  options: (PollOptionRow & { vote_count: number })[];
  totalVotes: number;
  userVoteOptionId?: string | null;
}

export interface FanArtWithVotes extends FanArtRow {
  vote_count: number;
}

export interface EnrichedPlayer extends PlayerRow {
  overall: number;
  winRate: number;
  kd: string;
}
