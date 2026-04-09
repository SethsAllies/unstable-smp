
-- Fan Art table
CREATE TABLE public.fan_art (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.fan_art ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Fan art is viewable by everyone" ON public.fan_art FOR SELECT USING (true);
CREATE POLICY "Authenticated users can submit fan art" ON public.fan_art FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete their own fan art" ON public.fan_art FOR DELETE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins can delete any fan art" ON public.fan_art FOR DELETE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

-- Fan Art Votes table
CREATE TABLE public.fan_art_votes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  fan_art_id UUID NOT NULL REFERENCES public.fan_art(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(fan_art_id, user_id)
);

ALTER TABLE public.fan_art_votes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Votes are viewable by everyone" ON public.fan_art_votes FOR SELECT USING (true);
CREATE POLICY "Authenticated users can vote" ON public.fan_art_votes FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can remove their own votes" ON public.fan_art_votes FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Lore Events table
CREATE TABLE public.lore_events (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  event_date DATE NOT NULL,
  category TEXT NOT NULL DEFAULT 'story',
  image_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.lore_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Lore events are viewable by everyone" ON public.lore_events FOR SELECT USING (true);
CREATE POLICY "Admins can manage lore events" ON public.lore_events FOR ALL TO authenticated USING (has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Fan Art storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('fan-art', 'fan-art', true);

CREATE POLICY "Fan art images are publicly accessible" ON storage.objects FOR SELECT USING (bucket_id = 'fan-art');
CREATE POLICY "Authenticated users can upload fan art" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'fan-art' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users can delete their own fan art images" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'fan-art' AND auth.uid()::text = (storage.foldername(name))[1]);
