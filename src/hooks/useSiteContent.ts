import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  DEFAULT_HERO_SLIDES,
  parseHomepageContent,
  type HeroSlide,
} from "@/lib/siteContent";

export function useSiteContent() {
  const homepageQuery = useQuery({
    queryKey: ["site-content", "homepage"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_content")
        .select("value")
        .eq("key", "homepage")
        .maybeSingle();
      if (error) throw error;
      return parseHomepageContent(data?.value);
    },
    staleTime: 60_000,
  });

  const heroQuery = useQuery({
    queryKey: ["hero-slides"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("hero_slides")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });
      if (error) throw error;
      return (data || []) as HeroSlide[];
    },
    staleTime: 60_000,
  });

  return {
    content: homepageQuery.data || parseHomepageContent(null),
    slides: heroQuery.data?.length ? heroQuery.data : DEFAULT_HERO_SLIDES,
    loading: homepageQuery.isPending || heroQuery.isPending,
    error: homepageQuery.error || heroQuery.error,
  };
}
