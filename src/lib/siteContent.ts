import { z } from 'zod';

// Same validation and fallbacks as the original dashboard, kept in sync with
// the `site_content` and `hero_slides` tables.
export const homepageContentSchema = z.object({
  currentSeason: z.string().trim().min(1).max(60),
  seasonTitle: z.string().trim().min(1).max(100),
  seasonSubtitle: z.string().trim().min(1).max(100),
  seasonDescription: z.string().trim().min(1).max(600),
  headerDescription: z.string().trim().min(1).max(400),
  seasonStatus: z.enum(['Upcoming', 'Live', 'Completed']),
  seasonDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
});

export type HomepageContent = z.infer<typeof homepageContentSchema>;

export const DEFAULT_HOMEPAGE_CONTENT: HomepageContent = {
  currentSeason: 'Season 3',
  seasonTitle: 'Season 3',
  seasonSubtitle: 'SEASON 3 NOW LIVE',
  seasonDescription: 'Season 3 is the current chapter of Unstable SMP. Follow the latest stories, players, and events.',
  headerDescription: 'The ultimate Minecraft content series. Track stats, watch events, and follow the chaos.',
  seasonStatus: 'Live',
  seasonDate: '2026-12-16'
};

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image_url: string;
  accent: 'primary' | 'secondary' | 'accent' | 'destructive';
  sort_order: number;
  is_active: boolean;
  source_url: string | null;
  source_revision: string | null;
  created_at?: string;
  updated_at?: string;
}

export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'default-season-3',
    title: 'UNSTABLE SMP',
    subtitle: DEFAULT_HOMEPAGE_CONTENT.seasonSubtitle,
    description: DEFAULT_HOMEPAGE_CONTENT.seasonDescription,
    image_url: 'https://img.youtube.com/vi/ji_ljyIrGxg/maxresdefault.jpg',
    accent: 'primary',
    sort_order: 0,
    is_active: true,
    source_url: null,
    source_revision: null
  },
  {
    id: 'default-tournament',
    title: "THE KING'S TOURNAMENT",
    subtitle: 'WHO WILL RULE?',
    description: 'Unstable SMP competitors face off for the Crown of Unstable.',
    image_url: 'https://img.youtube.com/vi/Oa0tqKHb4VA/maxresdefault.jpg',
    accent: 'accent',
    sort_order: 1,
    is_active: true,
    source_url: null,
    source_revision: null
  },
  {
    id: 'default-flame',
    title: 'REVENGE OF THE EXILED',
    subtitle: 'FLAME RETURNS',
    description: 'FlameFrags was exiled. Now he is coming back with a vengeance.',
    image_url: 'https://img.youtube.com/vi/zCqJWe1dczo/maxresdefault.jpg',
    accent: 'destructive',
    sort_order: 2,
    is_active: true,
    source_url: null,
    source_revision: null
  }
];

export function parseHomepageContent(value: unknown): HomepageContent {
  const parsed = homepageContentSchema.safeParse({
    ...DEFAULT_HOMEPAGE_CONTENT,
    ...(value && typeof value === 'object' && !Array.isArray(value) ? value : {})
  });
  return parsed.success ? parsed.data : DEFAULT_HOMEPAGE_CONTENT;
}

const ACCENTS = new Set(['primary', 'secondary', 'accent', 'destructive']);

export function normalizeHeroSlides(rows: unknown[]): HeroSlide[] {
  const slides = (rows as Partial<HeroSlide>[]).filter(
    (slide) =>
      slide &&
      typeof slide.id === 'string' &&
      typeof slide.title === 'string' &&
      typeof slide.image_url === 'string' &&
      typeof slide.description === 'string'
  );

  return slides.map((slide, index) => ({
    id: String(slide.id),
    title: String(slide.title),
    subtitle: String(slide.subtitle ?? ''),
    description: String(slide.description),
    image_url: String(slide.image_url),
    accent: ACCENTS.has(String(slide.accent)) ? (slide.accent as HeroSlide['accent']) : 'primary',
    sort_order: typeof slide.sort_order === 'number' ? slide.sort_order : index,
    is_active: slide.is_active !== false,
    source_url: slide.source_url ?? null,
    source_revision: slide.source_revision ?? null,
    created_at: slide.created_at,
    updated_at: slide.updated_at
  }));
}
