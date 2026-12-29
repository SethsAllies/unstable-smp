<script lang="ts">
  import { Database, ShieldCheck, Sparkles } from 'lucide-svelte';
  import Reveal from './Reveal.svelte';
  import SectionHeading from './SectionHeading.svelte';
  import { formatDate } from '#lib/format.js';
  import type { AnniversaryData, AnniversaryMilestone } from '#lib/anniversary.js';

  let { anniversary }: { anniversary: AnniversaryData } = $props();

  const toneStyles: Record<AnniversaryMilestone['tone'], string> = {
    origin: 'border-primary/40 bg-primary/10 text-primary',
    release: 'border-accent/40 bg-accent/10 text-accent',
    archive: 'border-tier-diamond/40 bg-tier-diamond/10 text-tier-diamond',
    anniversary: 'border-primary/50 bg-primary/15 text-primary'
  };

  const dotStyles: Record<AnniversaryMilestone['tone'], string> = {
    origin: 'bg-primary',
    release: 'bg-accent',
    archive: 'bg-tier-diamond',
    anniversary: 'bg-primary ring-4 ring-primary/25'
  };

  const tagStyles: Record<string, string> = {
    feature: 'bg-primary/15 text-primary',
    fix: 'bg-destructive/15 text-destructive',
    update: 'bg-accent/15 text-accent',
    content: 'bg-tier-diamond/15 text-tier-diamond'
  };
</script>

<section id="anniversary" aria-labelledby="anniversary-history-title" class="scroll-mt-24">
  <Reveal>
    <SectionHeading
      eyebrow="THE FIRST YEAR"
      title="One year, verified from the database."
      description="Every milestone below is generated from records stored in the Unstable SMP database — roster profiles, changelog entries, wiki revisions and news. Nothing is guessed or back-dated."
      id="anniversary-history-title"
    />
  </Reveal>

  {#if !anniversary.hasDatabaseData}
    <div role="alert" class="card-surface mt-8 flex items-start gap-3 border-destructive/30 p-5">
      <Database class="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
      <div>
        <p class="text-sm font-semibold text-foreground">Live anniversary records are unavailable right now</p>
        <p class="mt-1 text-sm text-muted">
          The database did not return the history records. The timeline will appear as soon as the connection is
          restored — no placeholder milestones are shown.
        </p>
      </div>
    </div>
  {:else}
    <div class="relative mt-10 pl-6 md:pl-10">
      <div aria-hidden="true" class="absolute bottom-2 left-[7px] top-2 w-px bg-border md:left-[15px]"></div>

      <ol class="space-y-6">
        {#each anniversary.milestones as milestone, index (milestone.id)}
          <li class="relative">
            <span
              aria-hidden="true"
              class="absolute -left-6 top-5 h-3.5 w-3.5 rounded-full border-2 border-background md:-left-10 {dotStyles[
                milestone.tone
              ]}"
            ></span>

            <Reveal delay={Math.min(index * 55, 440)}>
              <article class="card-surface card-interactive p-5 md:p-6">
                <div class="flex flex-wrap items-center gap-3">
                  <time
                    datetime={milestone.date}
                    class="rounded-lg border px-2.5 py-1 font-mojangles text-[0.62rem] tracking-wider {toneStyles[
                      milestone.tone
                    ]}"
                  >
                    {formatDate(milestone.date).toUpperCase()}
                  </time>
                  {#if milestone.tone === 'anniversary'}
                    <span class="inline-flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-widest text-primary">
                      <Sparkles class="h-3.5 w-3.5" /> Anniversary
                    </span>
                  {/if}
                </div>

                <h3 class="mt-3 font-mojangles text-lg leading-snug text-foreground md:text-xl">{milestone.title}</h3>
                <p class="mt-2 max-w-3xl text-sm leading-6 text-muted">{milestone.body}</p>

                {#if milestone.entries && milestone.entries.length > 0}
                  <ul class="mt-4 grid gap-2 sm:grid-cols-2">
                    {#each milestone.entries as entry (entry.title)}
                      <li class="rounded-xl border border-border/60 bg-surface-2/40 p-3">
                        <div class="flex flex-wrap items-center gap-2">
                          <span
                            class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase {tagStyles[entry.tag ?? 'update'] ??
                              'bg-surface-2 text-muted'}"
                          >
                            {entry.tag}
                          </span>
                          <span class="text-sm font-semibold text-foreground">{entry.title}</span>
                        </div>
                        <p class="mt-1 text-xs leading-5 text-muted">{entry.description}</p>
                      </li>
                    {/each}
                  </ul>
                {/if}

                <p class="mt-4 inline-flex items-center gap-1.5 text-[11px] text-muted">
                  <ShieldCheck class="h-3.5 w-3.5 text-primary" />
                  Source: <code class="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-foreground/80">{milestone.evidence}</code>
                </p>
              </article>
            </Reveal>
          </li>
        {/each}
      </ol>
    </div>

    {#if anniversary.archiveFirstDate && anniversary.archiveLastDate}
      <p class="mt-6 text-xs text-muted">
        Archive records span {formatDate(anniversary.archiveFirstDate)} to {formatDate(anniversary.archiveLastDate)}.
        Timeline entries from the lore table use the wiki revision date, not the date of the story event.
      </p>
    {/if}
  {/if}
</section>
