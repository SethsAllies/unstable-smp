<script lang="ts">
  import { ChevronRight, ExternalLink, Gamepad2, Shield, Star } from 'lucide-svelte';
  import BrandGlyph from './BrandGlyph.svelte';

  const steps = [
    {
      icon: 'youtube',
      title: 'Watch the content',
      description:
        'Start by watching Unstable SMP videos from official creators like SpokeIsHere, ParrotX2, Wemmbu, and FlameFrags to understand the lore and gameplay.',
      tone: 'bg-destructive/15 text-destructive'
    },
    {
      icon: 'discord',
      title: 'Join the Discord',
      description:
        'Join the official Discord server to connect with the community, participate in discussions, and stay updated on events and announcements.',
      tone: 'bg-[#5865F2]/15 text-[#7289da]'
    },
    {
      icon: 'gamepad',
      title: 'Apply during open events',
      description:
        'The SMP occasionally opens applications for new members during special events. Watch for announcements on Discord and YouTube.',
      tone: 'bg-primary/15 text-primary'
    },
    {
      icon: 'shield',
      title: 'Prove your skills',
      description:
        'Demonstrate your Minecraft skills, creativity, or content creation abilities. Established creators and highly skilled players have the best chances.',
      tone: 'bg-accent/15 text-accent'
    }
  ] as const;

  const requirements = [
    'Active Minecraft player with good PvP or building skills',
    'Content creator with consistent uploads (preferred)',
    'Positive community reputation',
    'Willingness to participate in lore and events',
    'Discord account for communication'
  ];
</script>

<section aria-labelledby="how-to-join-title" class="space-y-6">
  <div class="flex flex-wrap items-end justify-between gap-4">
    <div>
      <h3 id="how-to-join-title" class="flex items-center gap-3 font-mojangles text-2xl text-foreground">
        <Star class="h-6 w-6 text-accent" /> HOW TO JOIN
      </h3>
      <p class="mt-2 text-sm text-muted">Want to be part of Unstable SMP? Here&apos;s what you need to know.</p>
    </div>
    <a
      href="https://unstable-universe-mc.fandom.com/wiki/All_Members"
      target="_blank"
      rel="noopener noreferrer"
      class="card-surface card-interactive hidden items-center gap-2 px-4 py-2 text-sm text-primary sm:inline-flex"
    >
      View All Members <ExternalLink class="h-4 w-4" />
    </a>
  </div>

  <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
    {#each steps as step, index (step.title)}
      <article class="card-surface card-interactive card-hover p-5">
        <div class="mb-4 flex items-center gap-3">
          <span class="flex h-10 w-10 items-center justify-center rounded-lg {step.tone}">
            {#if step.icon === 'youtube'}
              <BrandGlyph name="youtube" class="h-5 w-5" />
            {:else if step.icon === 'discord'}
              <BrandGlyph name="discord" class="h-5 w-5" />
            {:else if step.icon === 'gamepad'}
              <Gamepad2 class="h-5 w-5" />
            {:else}
              <Shield class="h-5 w-5" />
            {/if}
          </span>
          <span class="eyebrow text-[0.6rem] text-muted">STEP {index + 1}</span>
        </div>
        <h4 class="font-mojangles text-base text-foreground">{step.title}</h4>
        <p class="mt-2 text-sm leading-6 text-muted">{step.description}</p>
      </article>
    {/each}
  </div>

  <div class="card-surface p-6">
    <h4 class="flex items-center gap-2 font-mojangles text-lg text-foreground">
      <Shield class="h-5 w-5 text-primary" /> Requirements
    </h4>
    <ul class="mt-4 grid gap-3 md:grid-cols-2">
      {#each requirements as requirement (requirement)}
        <li class="flex items-center gap-3 rounded-xl bg-surface-2/50 p-3">
          <ChevronRight class="h-4 w-4 shrink-0 text-primary" />
          <span class="text-sm text-muted">{requirement}</span>
        </li>
      {/each}
    </ul>
    <p class="mt-5 rounded-xl border border-primary/20 bg-primary/10 p-4 text-sm leading-6 text-foreground">
      <strong>Note:</strong> Unstable SMP is an invite-only server. Most members are established content creators or
      highly skilled players who were personally invited. Keep creating content and engaging with the community for the
      best chances!
    </p>
  </div>
</section>
