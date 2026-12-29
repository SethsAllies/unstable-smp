<script lang="ts">
  import { page } from '$app/state';
  import AnniversaryHero from '#lib/components/AnniversaryHero.svelte';
  import AnniversaryHistory from '#lib/components/AnniversaryHistory.svelte';
  import CommunityPolls from '#lib/components/CommunityPolls.svelte';
  import CreatorsSection from '#lib/components/CreatorsSection.svelte';
  import DiscordBanner from '#lib/components/DiscordBanner.svelte';
  import EmbeddedWiki from '#lib/components/EmbeddedWiki.svelte';
  import EventCountdowns from '#lib/components/EventCountdowns.svelte';
  import FanArtGallery from '#lib/components/FanArtGallery.svelte';
  import HeroBanner from '#lib/components/HeroBanner.svelte';
  import HomeChapter from '#lib/components/HomeChapter.svelte';
  import HomeStats from '#lib/components/HomeStats.svelte';
  import HowToJoin from '#lib/components/HowToJoin.svelte';
  import LatestVideos from '#lib/components/LatestVideos.svelte';
  import LiveStreamsSection from '#lib/components/LiveStreamsSection.svelte';
  import LoreTimeline from '#lib/components/LoreTimeline.svelte';
  import NewsSection from '#lib/components/NewsSection.svelte';
  import NewsletterSubscription from '#lib/components/NewsletterSubscription.svelte';
  import PushNotificationBanner from '#lib/components/PushNotificationBanner.svelte';
  import Reveal from '#lib/components/Reveal.svelte';
  import StatsCharts from '#lib/components/StatsCharts.svelte';
  import WhatsNew from '#lib/components/WhatsNew.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>Unstable SMP — 1-Year Anniversary Edition</title>
  <meta
    name="description"
    content="Explore the first year of Unstable SMP: live creator stats, player profiles, events, lore, the community wiki and a verified anniversary timeline."
  />
  <link rel="canonical" href={`${page.url.origin}${page.url.pathname}`} />
</svelte:head>

<div class="mx-auto max-w-[1440px] px-4 pb-16 pt-5 sm:px-6 lg:px-8">
  {#if data.siteError}
    <p role="status" class="card-surface mb-5 border-accent/30 p-3 text-xs text-muted">{data.siteError}</p>
  {/if}

  <div class="mb-5">
    <PushNotificationBanner />
  </div>

  <div class="space-y-16 md:space-y-24">
    <AnniversaryHero anniversary={data.anniversary} />

    <Reveal>
      <HeroBanner slides={data.heroSlides} content={data.homepage} />
    </Reveal>

    <AnniversaryHistory anniversary={data.anniversary} />

    <HomeStats
      roster={data.players.length}
      trackedEvents={data.eventCounts.total}
      liveEvents={data.eventCounts.live}
      upcomingEvents={data.eventCounts.upcoming}
    />

    <HomeChapter
      id="latest-chapter"
      eyebrow="THE LATEST CHAPTER"
      title="Every alliance leaves a mark."
      description="Catch up on wiki-verified developments, community updates, and the next events on the horizon."
    >
      <Reveal>
        <div class="space-y-4">
          <h3 class="font-mojangles text-xl text-foreground">NEWS &amp; UPDATES</h3>
          <NewsSection articles={data.news} error={data.errors.news} />
        </div>
      </Reveal>
      <Reveal>
        <EventCountdowns events={data.events} />
      </Reveal>
      <Reveal>
        <WhatsNew entries={data.changelog} />
      </Reveal>
    </HomeChapter>

    <HomeChapter
      id="creators"
      eyebrow="CREATOR HQ"
      title="Watch the story unfold."
      description="Follow the official voices of Unstable SMP, check live channels, and jump into the newest uploads without leaving the dashboard."
    >
      <Reveal>
        <CreatorsSection />
      </Reveal>
      <Reveal>
        <LiveStreamsSection />
      </Reveal>
      <Reveal>
        <LatestVideos />
      </Reveal>
    </HomeChapter>

    <HomeChapter
      id="universe"
      eyebrow="EXPLORE THE UNIVERSE"
      title="Lore worth getting lost in."
      description="Trace the latest timeline entries, follow how the archive has grown, and search the community-maintained Unstable Wiki."
    >
      <div class="grid gap-8 xl:grid-cols-2">
        <Reveal>
          <LoreTimeline events={data.lore} error={data.errors.lore} />
        </Reveal>
        <Reveal delay={100}>
          <StatsCharts
            players={data.players}
            wiki={data.wiki}
            news={data.news}
            lore={data.lore}
            changelog={data.changelog}
          />
        </Reveal>
      </div>
      <Reveal>
        <div id="wiki" class="scroll-mt-24">
          <EmbeddedWiki articles={data.wiki} error={data.errors.wiki} />
        </div>
      </Reveal>
    </HomeChapter>

    <HomeChapter
      id="community"
      eyebrow="THE COMMUNITY"
      title="More than a spectator server."
      description="Vote on community questions, share your fan art, and join the conversation with other Unstable SMP fans."
    >
      <Reveal>
        <DiscordBanner />
      </Reveal>
      <Reveal>
        <CommunityPolls polls={data.polls} error={data.errors.polls} />
      </Reveal>
      <Reveal>
        <FanArtGallery artworks={data.fanArt} error={data.errors.fanArt} />
      </Reveal>
      <Reveal>
        <div class="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <NewsletterSubscription />
          <div class="card-surface p-6">
            <h3 class="font-mojangles text-lg text-foreground">A dashboard built with the community</h3>
            <p class="mt-2 text-sm leading-6 text-muted">
              Unstable SMP is a fan-made dashboard for the Unstable Universe series. Creator statistics come from the
              public YouTube Data API, lore and biographies are refreshed from the Unstable Universe wiki, and every
              record on this page is stored in the project&apos;s own database.
            </p>
            <p class="mt-3 text-xs text-muted">
              Anniversary edition rebuilt with SvelteKit · {data.anniversary.counters.wiki} wiki articles ·
              {data.anniversary.counters.news} news updates tracked
            </p>
          </div>
        </div>
      </Reveal>
      <Reveal>
        <HowToJoin />
      </Reveal>
    </HomeChapter>
  </div>
</div>
