DROP POLICY "Anyone can read active hero slides" ON public.hero_slides;
DROP POLICY "Admins can read all hero slides" ON public.hero_slides;

CREATE POLICY "Anyone can read active hero slides"
ON public.hero_slides FOR SELECT TO anon
USING (is_active = true);
CREATE POLICY "Signed-in users can read active slides and admins can read all"
ON public.hero_slides FOR SELECT TO authenticated
USING (is_active = true OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE INDEX hero_slides_active_order_idx ON public.hero_slides (is_active, sort_order);