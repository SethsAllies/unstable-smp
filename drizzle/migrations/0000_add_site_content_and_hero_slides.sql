CREATE TABLE public.site_content (
  key text PRIMARY KEY,
  value jsonb NOT NULL,
  source_url text,
  source_revision timestamp with time zone,
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT ON public.site_content TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_content TO authenticated;
GRANT ALL ON public.site_content TO service_role;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read public site content"
ON public.site_content FOR SELECT TO anon, authenticated
USING (true);
CREATE POLICY "Admins can insert site content"
ON public.site_content FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Admins can update site content"
ON public.site_content FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Admins can delete site content"
ON public.site_content FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE TABLE public.hero_slides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  subtitle text NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  accent text NOT NULL DEFAULT 'primary' CHECK (accent IN ('primary', 'secondary', 'accent', 'destructive')),
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  source_url text,
  source_revision timestamp with time zone,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT ON public.hero_slides TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.hero_slides TO authenticated;
GRANT ALL ON public.hero_slides TO service_role;
ALTER TABLE public.hero_slides ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read active hero slides"
ON public.hero_slides FOR SELECT TO anon, authenticated
USING (is_active = true);
CREATE POLICY "Admins can read all hero slides"
ON public.hero_slides FOR SELECT TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Admins can insert hero slides"
ON public.hero_slides FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Admins can update hero slides"
ON public.hero_slides FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Admins can delete hero slides"
ON public.hero_slides FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE TRIGGER update_site_content_updated_at BEFORE UPDATE ON public.site_content
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_hero_slides_updated_at BEFORE UPDATE ON public.hero_slides
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.site_content (key, value) VALUES (
  'homepage',
  '{"currentSeason":"Season 3","seasonTitle":"Season 3","seasonSubtitle":"SEASON 3 NOW LIVE","seasonDescription":"Season 3 is the current chapter of Unstable SMP. Follow the latest stories, players, and events.","headerDescription":"The ultimate Minecraft content series. Track stats, watch events, and follow the chaos.","seasonStatus":"Live"}'::jsonb
);

INSERT INTO public.hero_slides (title, subtitle, description, image_url, accent, sort_order) VALUES
('UNSTABLE SMP', 'SEASON 3 NOW LIVE', 'Season 3 is here. Follow the latest stories, players, and events across Unstable SMP.', 'https://img.youtube.com/vi/ji_ljyIrGxg/maxresdefault.jpg', 'primary', 0),
('THE KING''S TOURNAMENT', 'WHO WILL RULE?', 'Unstable SMP competitors face off for the Crown of Unstable.', 'https://img.youtube.com/vi/Oa0tqKHb4VA/maxresdefault.jpg', 'accent', 1),
('REVENGE OF THE EXILED', 'FLAME RETURNS', 'FlameFrags was exiled. Now he is coming back with a vengeance.', 'https://img.youtube.com/vi/zCqJWe1dczo/maxresdefault.jpg', 'destructive', 2);