CREATE TABLE public.changelog_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  tag text NOT NULL DEFAULT 'update' CHECK (tag IN ('feature', 'fix', 'update', 'content')),
  published_at timestamp with time zone NOT NULL DEFAULT now(),
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.changelog_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Changelog entries are viewable by everyone"
ON public.changelog_entries FOR SELECT TO public
USING (true);

CREATE TABLE public.wiki_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  summary text NOT NULL,
  category text NOT NULL CHECK (category IN ('Episode', 'Character', 'Event', 'Lore')),
  url text NOT NULL,
  thumbnail text,
  last_updated timestamp with time zone NOT NULL DEFAULT now(),
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.wiki_articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Wiki articles are viewable by everyone"
ON public.wiki_articles FOR SELECT TO public
USING (true);