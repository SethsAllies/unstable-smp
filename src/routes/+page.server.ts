import type { PageServerLoad } from './$types';
import { supabase } from '#lib/supabase.js';
import { buildEvents, groupEvents } from '#lib/events.js';
import { sortPlayers } from '#lib/stats.js';
import type { FanArtWithVotes, PollWithOptions } from '#lib/types.js';

function message(error: { message?: string } | null | undefined): string | null {
  return error ? (error.message ?? 'Request failed') : null;
}

export const load: PageServerLoad = async ({ parent }) => {
  const { homepage } = await parent();

  const [newsRes, changelogRes, loreRes, wikiRes, playersRes, pollsRes, optionsRes, fanArtRes, fanVotesRes] =
    await Promise.all([
      supabase
        .from('news_articles')
        .select('id, title, content, summary, category, thumbnail_url, published_at')
        .eq('is_published', true)
        .order('published_at', { ascending: false })
        .order('id')
        .limit(6),
      supabase.from('changelog_entries').select('*').order('published_at', { ascending: false }).limit(10),
      supabase.from('lore_events').select('*').order('event_date', { ascending: false }).order('id').limit(100),
      supabase.from('wiki_articles').select('*').order('last_updated', { ascending: false }).order('id').limit(100),
      supabase.from('players').select('*').order('pvp_score', { ascending: false }).limit(100),
      supabase.from('polls').select('*').eq('is_active', true).order('created_at', { ascending: false }).limit(3),
      supabase.from('poll_options').select('*').order('sort_order', { ascending: true }).limit(200),
      supabase.from('fan_art').select('*').order('created_at', { ascending: false }).limit(100),
      supabase.from('fan_art_votes').select('fan_art_id, user_id').limit(1000)
    ]);

  const pollIds = new Set((pollsRes.data ?? []).map((poll) => poll.id));
  const votesRes = pollIds.size
    ? await supabase
        .from('poll_votes')
        .select('poll_id, option_id')
        .in('poll_id', [...pollIds])
        .limit(5000)
    : { data: [], error: null };

  const votes = votesRes.data ?? [];

  const polls: PollWithOptions[] = (pollsRes.data ?? []).map((poll) => {
    const pollVotes = votes.filter((vote) => vote.poll_id === poll.id);
    return {
      ...poll,
      options: (optionsRes.data ?? [])
        .filter((option) => option.poll_id === poll.id)
        .map((option) => ({
          ...option,
          vote_count: pollVotes.filter((vote) => vote.option_id === option.id).length
        })),
      totalVotes: pollVotes.length
    };
  });

  const fanArtVotes = fanVotesRes.data ?? [];
  const fanArt: FanArtWithVotes[] = (fanArtRes.data ?? []).map((art) => ({
    ...art,
    vote_count: fanArtVotes.filter((vote) => vote.fan_art_id === art.id).length
  }));
  fanArt.sort((a, b) => b.vote_count - a.vote_count);

  const events = buildEvents(homepage, []);
  const grouped = groupEvents(events);

  return {
    news: newsRes.data ?? [],
    changelog: changelogRes.data ?? [],
    lore: loreRes.data ?? [],
    wiki: wikiRes.data ?? [],
    players: sortPlayers(playersRes.data ?? []),
    polls,
    fanArt,
    events,
    eventCounts: {
      total: events.length,
      live: grouped.liveEvents.length,
      upcoming: grouped.upcomingEvents.length
    },
    errors: {
      news: message(newsRes.error),
      lore: message(loreRes.error),
      wiki: message(wikiRes.error),
      polls: message(pollsRes.error) ?? message(optionsRes.error) ?? message(votesRes.error),
      fanArt: message(fanArtRes.error) ?? message(fanVotesRes.error),
      players: message(playersRes.error)
    }
  };
};
