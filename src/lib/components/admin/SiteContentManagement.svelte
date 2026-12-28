<script lang="ts">
  import { refreshAll } from '$app/navigation';
  import { page } from '$app/state';
  import { Image, Loader2, Plus, Save, Trash2 } from 'lucide-svelte';
  import Switch from '../ui/Switch.svelte';
  import { homepageContentSchema, type HeroSlide, type HomepageContent } from '#lib/siteContent.js';
  import { supabase } from '#lib/supabase.js';
  import { toast } from '#lib/toast.svelte.js';

  let { contentVersion = 0 }: { contentVersion?: number } = $props();

  let form = $state<HomepageContent>({ ...page.data.homepage });
  let slides = $state<HeroSlide[]>([]);
  let slidesLoading = $state(true);
  let slidesError = $state<string | null>(null);
  let savingContent = $state(false);
  let savingSlide = $state<string | null>(null);

  $effect(() => {
    form = { ...page.data.homepage };
  });

  $effect(() => {
    void contentVersion;
    void loadSlides();
  });

  async function loadSlides() {
    slidesLoading = true;
    slidesError = null;
    const { data, error } = await supabase
      .from('hero_slides')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (error) {
      slidesError = error.message;
    } else {
      slides = (data ?? []) as HeroSlide[];
    }
    slidesLoading = false;
  }

  async function saveHomepage() {
    const parsed = homepageContentSchema.safeParse(form);
    if (!parsed.success) {
      toast.error('Check homepage fields', 'Complete all text fields and choose a valid season date.');
      return;
    }
    savingContent = true;
    const { error } = await supabase.from('site_content').upsert({
      key: 'homepage',
      value: parsed.data,
      source_url: null,
      source_revision: null,
      updated_at: new Date().toISOString()
    });
    savingContent = false;
    if (error) {
      toast.error('Could not save homepage', error.message);
      return;
    }
    await refreshAll();
    toast.success('Homepage updated', 'Your season and introduction changes are live.');
  }

  function updateSlide(id: string, field: keyof HeroSlide, value: string | number | boolean | null) {
    slides = slides.map((slide) => (slide.id === id ? { ...slide, [field]: value } : slide));
  }

  async function saveSlide(slide: HeroSlide) {
    let imageUrl: URL;
    try {
      imageUrl = new URL(slide.image_url);
    } catch {
      toast.error('Enter a valid image URL');
      return;
    }
    if (
      !['http:', 'https:'].includes(imageUrl.protocol) ||
      !slide.title.trim() ||
      !slide.description.trim() ||
      !Number.isInteger(slide.sort_order) ||
      slide.sort_order < 0
    ) {
      toast.error('Check banner fields', 'Enter a title, description, web image URL and non-negative whole-number order.');
      return;
    }
    savingSlide = slide.id;
    const { error } = await supabase
      .from('hero_slides')
      .update({
        source_url: null,
        source_revision: null,
        title: slide.title.trim(),
        subtitle: slide.subtitle.trim(),
        description: slide.description.trim(),
        image_url: slide.image_url.trim(),
        accent: slide.accent,
        sort_order: slide.sort_order,
        is_active: slide.is_active,
        updated_at: new Date().toISOString()
      })
      .eq('id', slide.id);
    savingSlide = null;
    if (error) {
      toast.error('Could not save banner', error.message);
      return;
    }
    await refreshAll();
    toast.success('Banner updated');
  }

  async function addSlide() {
    const sortOrder = slides.length ? Math.max(...slides.map((slide) => slide.sort_order)) + 1 : 0;
    const { error } = await supabase.from('hero_slides').insert({
      title: 'UNSTABLE SMP',
      subtitle: 'LATEST UPDATE',
      description: 'Follow the latest Unstable SMP stories, players, and events.',
      image_url: 'https://img.youtube.com/vi/ji_ljyIrGxg/maxresdefault.jpg',
      accent: 'primary',
      sort_order: sortOrder,
      is_active: true
    });
    if (error) {
      toast.error('Could not add banner', error.message);
      return;
    }
    await loadSlides();
    await refreshAll();
    toast.success('Banner added', 'Edit its text and image, then save.');
  }

  async function deleteSlide(slide: HeroSlide) {
    if (!window.confirm(`Delete the “${slide.title}” banner?`)) return;
    const { error } = await supabase.from('hero_slides').delete().eq('id', slide.id);
    if (error) {
      toast.error('Could not delete banner', error.message);
      return;
    }
    await loadSlides();
    await refreshAll();
    toast.success('Banner deleted');
  }
</script>

<div class="space-y-8">
  <section class="card-surface space-y-5 p-5">
    <div>
      <h2 class="font-mojangles text-lg text-foreground">Homepage &amp; current season</h2>
      <p class="mt-1 text-sm text-muted">
        This content appears in the site header, events and current-season banner.
      </p>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <div>
        <label for="current-season" class="mb-1.5 block text-xs font-medium text-muted">Current season</label>
        <input id="current-season" class="field" bind:value={form.currentSeason} />
      </div>
      <div>
        <label for="season-title" class="mb-1.5 block text-xs font-medium text-muted">Season title</label>
        <input id="season-title" class="field" bind:value={form.seasonTitle} />
      </div>
      <div>
        <label for="season-subtitle" class="mb-1.5 block text-xs font-medium text-muted">Header badge</label>
        <input id="season-subtitle" class="field" bind:value={form.seasonSubtitle} />
      </div>
      <div>
        <label for="season-status" class="mb-1.5 block text-xs font-medium text-muted">Season status</label>
        <select id="season-status" class="field" bind:value={form.seasonStatus}>
          <option value="Live">Live</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
      <div>
        <label for="season-date" class="mb-1.5 block text-xs font-medium text-muted">Season event date</label>
        <input id="season-date" type="date" class="field" bind:value={form.seasonDate} />
        <p class="mt-1 text-xs text-muted">Used for event ordering and countdowns, not automatically presented as a premiere date.</p>
      </div>
    </div>

    <div>
      <label for="season-description" class="mb-1.5 block text-xs font-medium text-muted">Season description</label>
      <textarea id="season-description" class="field min-h-20" bind:value={form.seasonDescription}></textarea>
    </div>
    <div>
      <label for="header-description" class="mb-1.5 block text-xs font-medium text-muted">Header introduction</label>
      <textarea id="header-description" class="field min-h-20" bind:value={form.headerDescription}></textarea>
    </div>

    <button
      type="button"
      onclick={saveHomepage}
      disabled={savingContent}
      class="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 disabled:opacity-60"
    >
      {#if savingContent}
        <Loader2 class="h-4 w-4 animate-spin" />
      {:else}
        <Save class="h-4 w-4" />
      {/if}
      Save homepage
    </button>
  </section>

  <section class="space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 class="font-mojangles text-lg text-foreground">Hero-banner slides</h2>
        <p class="mt-1 text-sm text-muted">Edit text, images, order, and visibility. Hidden slides remain available here.</p>
      </div>
      <button
        type="button"
        onclick={addSlide}
        class="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110"
      >
        <Plus class="h-4 w-4" /> Add slide
      </button>
    </div>

    {#if slidesLoading}
      <div class="flex justify-center py-10"><Loader2 class="h-6 w-6 animate-spin text-muted" /></div>
    {:else if slidesError}
      <p role="alert" class="text-sm text-destructive">Could not load banner slides: {slidesError}</p>
    {:else}
      {#each slides as slide, index (slide.id)}
        <article class="card-surface space-y-4 p-5">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <h3 class="font-mojangles text-foreground">Banner {index + 1}</h3>
            <div class="flex items-center gap-3">
              <span class="text-sm text-muted">Visible</span>
              <Switch
                checked={slide.is_active}
                ariaLabel={`Toggle visibility of ${slide.title}`}
                onchange={(value) => updateSlide(slide.id, 'is_active', value)}
              />
            </div>
          </div>

          <div class="grid gap-4 md:grid-cols-2">
            <div>
              <label for={`title-${slide.id}`} class="mb-1.5 block text-xs font-medium text-muted">Title</label>
              <input
                id={`title-${slide.id}`}
                class="field"
                value={slide.title}
                oninput={(event) => updateSlide(slide.id, 'title', event.currentTarget.value)}
              />
            </div>
            <div>
              <label for={`subtitle-${slide.id}`} class="mb-1.5 block text-xs font-medium text-muted">Subtitle</label>
              <input
                id={`subtitle-${slide.id}`}
                class="field"
                value={slide.subtitle}
                oninput={(event) => updateSlide(slide.id, 'subtitle', event.currentTarget.value)}
              />
            </div>
            <div>
              <label for={`accent-${slide.id}`} class="mb-1.5 block text-xs font-medium text-muted">Accent</label>
              <select
                id={`accent-${slide.id}`}
                class="field"
                value={slide.accent}
                onchange={(event) => updateSlide(slide.id, 'accent', event.currentTarget.value)}
              >
                <option value="primary">Green</option>
                <option value="secondary">Gold</option>
                <option value="accent">Cyan</option>
                <option value="destructive">Red</option>
              </select>
            </div>
            <div>
              <label for={`order-${slide.id}`} class="mb-1.5 block text-xs font-medium text-muted">Display order</label>
              <input
                id={`order-${slide.id}`}
                type="number"
                min="0"
                class="field"
                value={slide.sort_order}
                oninput={(event) => updateSlide(slide.id, 'sort_order', Number(event.currentTarget.value))}
              />
            </div>
          </div>

          <div>
            <label for={`description-${slide.id}`} class="mb-1.5 block text-xs font-medium text-muted">Description</label>
            <textarea
              id={`description-${slide.id}`}
              class="field min-h-20"
              value={slide.description}
              oninput={(event) => updateSlide(slide.id, 'description', event.currentTarget.value)}
            ></textarea>
          </div>

          <div>
            <label for={`image-${slide.id}`} class="mb-1.5 block text-xs font-medium text-muted">Image URL</label>
            <div class="relative">
              <Image class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                id={`image-${slide.id}`}
                class="field pl-9"
                value={slide.image_url}
                oninput={(event) => updateSlide(slide.id, 'image_url', event.currentTarget.value)}
              />
            </div>
          </div>

          {#if slide.source_url}
            <a href={slide.source_url} target="_blank" rel="noopener noreferrer" class="text-xs text-primary link-underline">Wiki source</a>
          {/if}

          <div class="flex flex-wrap justify-between gap-3">
            <button
              type="button"
              onclick={() => deleteSlide(slide)}
              class="inline-flex items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/20"
            >
              <Trash2 class="h-4 w-4" /> Delete
            </button>
            <button
              type="button"
              onclick={() => saveSlide(slide)}
              disabled={savingSlide === slide.id}
              class="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 disabled:opacity-60"
            >
              {#if savingSlide === slide.id}
                <Loader2 class="h-4 w-4 animate-spin" />
              {:else}
                <Save class="h-4 w-4" />
              {/if}
              Save slide
            </button>
          </div>
        </article>
      {/each}
    {/if}
  </section>
</div>
