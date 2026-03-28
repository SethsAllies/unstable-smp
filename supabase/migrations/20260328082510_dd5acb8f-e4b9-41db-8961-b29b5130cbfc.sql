
-- Community Polls
CREATE TABLE public.polls (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question text NOT NULL,
  description text,
  poll_type text NOT NULL DEFAULT 'prediction' CHECK (poll_type IN ('prediction', 'favorite_player', 'event', 'general')),
  is_active boolean NOT NULL DEFAULT true,
  ends_at timestamp with time zone,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

CREATE TABLE public.poll_options (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  poll_id uuid REFERENCES public.polls(id) ON DELETE CASCADE NOT NULL,
  label text NOT NULL,
  image_url text,
  sort_order integer NOT NULL DEFAULT 0
);

CREATE TABLE public.poll_votes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  poll_id uuid REFERENCES public.polls(id) ON DELETE CASCADE NOT NULL,
  option_id uuid REFERENCES public.poll_options(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  UNIQUE(poll_id, user_id)
);

-- News/Blog
CREATE TABLE public.news_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  summary text,
  category text NOT NULL DEFAULT 'announcement' CHECK (category IN ('announcement', 'recap', 'update', 'community')),
  thumbnail_url text,
  is_published boolean NOT NULL DEFAULT true,
  published_at timestamp with time zone NOT NULL DEFAULT now(),
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- RLS for polls
ALTER TABLE public.polls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.poll_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.poll_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news_articles ENABLE ROW LEVEL SECURITY;

-- Polls: everyone can read
CREATE POLICY "Polls are viewable by everyone" ON public.polls FOR SELECT TO public USING (true);
CREATE POLICY "Admins can manage polls" ON public.polls FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Poll options: everyone can read
CREATE POLICY "Poll options are viewable by everyone" ON public.poll_options FOR SELECT TO public USING (true);
CREATE POLICY "Admins can manage poll options" ON public.poll_options FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Poll votes: authenticated can insert their own, everyone can read for counts
CREATE POLICY "Anyone can view vote counts" ON public.poll_votes FOR SELECT TO public USING (true);
CREATE POLICY "Authenticated users can vote" ON public.poll_votes FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own votes" ON public.poll_votes FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- News: everyone can read, admins can manage
CREATE POLICY "News articles are viewable by everyone" ON public.news_articles FOR SELECT TO public USING (true);
CREATE POLICY "Admins can manage news" ON public.news_articles FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
