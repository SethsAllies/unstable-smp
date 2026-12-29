import type { LayoutServerLoad } from './$types';
import { supabase } from '#lib/supabase.js';
import { buildAnniversaryData } from '#lib/anniversary.js';
import { DEFAULT_HERO_SLIDES, normalizeHeroSlides, parseHomepageContent } from '#lib/siteContent.js';

/**
 * Shared public data for every page: editable site content, the hero slides
 * and the verified anniversary summary used by the compact announcement bar
 * and the anniversary hero. All reads are anonymous, read-only queries against
 * the existing Unstable SMP Supabase project.
 */
export const load: LayoutServerLoad = async () => {
  const [homepageRes, slidesRes, playersRes, wikiRes, newsRes, changelogRes, loreRes, subscriberRes] =
    await Promise.all([
      supabase.from('site_content').select('value').eq('key', 'homepage').maybeSingle(),
      supabase
        .from('hero_slides')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true }),
      supabase.from('players').select('display_name, created_at').order('created_at', { ascending: true }).limit(1000),
      supabase.from('wiki_articles').select('title, category, last_updated').limit(1000),
      supabase.from('news_articles').select('title, published_at').limit(1000),
      supabase.from('changelog_entries').select('title, description, tag, published_at').limit(1000),
      supabase.from('lore_events').select('title, event_date').limit(1000),
      supabase
        .from('newsletter_subscribers')
        .select('subscribed_at')
        .order('subscribed_at', { ascending: true })
        .limit(1)
    ]);

  const failed = [
    homepageRes.error,
    slidesRes.error,
    playersRes.error,
    wikiRes.error,
    newsRes.error,
    changelogRes.error,
    loreRes.error,
    subscriberRes.error
  ].filter(Boolean);

  const heroSlides = slidesRes.data?.length ? normalizeHeroSlides(slidesRes.data) : DEFAULT_HERO_SLIDES;

  const anniversary = buildAnniversaryData({
    players: playersRes.data ?? [],
    changelog: changelogRes.data ?? [],
    wiki: wikiRes.data ?? [],
    news: newsRes.data ?? [],
    lore: loreRes.data ?? [],
    firstSubscriberAt: subscriberRes.data?.[0]?.subscribed_at ?? null
  });

  return {
    homepage: parseHomepageContent(homepageRes.data?.value),
    heroSlides,
    anniversary,
    siteError: failed.length > 0 ? 'Some live site data could not be loaded. Showing the most recent verified content where available.' : null
  };
};
