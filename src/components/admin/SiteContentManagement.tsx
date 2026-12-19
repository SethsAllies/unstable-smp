import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Image, Loader2, Plus, Save, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useSiteContent } from "@/hooks/useSiteContent";
import { homepageContentSchema, type HeroSlide, type HomepageContent } from "@/lib/siteContent";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export function SiteContentManagement() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { content } = useSiteContent();
  const [form, setForm] = useState<HomepageContent>(content);
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [savingContent, setSavingContent] = useState(false);
  const [savingSlide, setSavingSlide] = useState<string | null>(null);

  const slidesQuery = useQuery({
    queryKey: ["admin-hero-slides"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("hero_slides")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });
      if (error) throw error;
      return (data || []) as HeroSlide[];
    },
  });

  useEffect(() => setForm(content), [content]);
  useEffect(() => {
    if (slidesQuery.data) setSlides(slidesQuery.data);
  }, [slidesQuery.data]);

  const invalidateContent = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["site-content"] }),
      queryClient.invalidateQueries({ queryKey: ["hero-slides"] }),
      queryClient.invalidateQueries({ queryKey: ["admin-hero-slides"] }),
    ]);
  };

  const saveHomepage = async () => {
    const parsed = homepageContentSchema.safeParse(form);
    if (!parsed.success) {
      toast({ title: "Check homepage fields", description: "Complete all text fields and choose a valid season date.", variant: "destructive" });
      return;
    }
    setSavingContent(true);
    const { error } = await supabase.from("site_content").upsert({
      key: "homepage",
      value: parsed.data,
      source_url: null,
      source_revision: null,
      updated_at: new Date().toISOString(),
    });
    setSavingContent(false);
    if (error) {
      toast({ title: "Could not save homepage", description: error.message, variant: "destructive" });
      return;
    }
    await invalidateContent();
    toast({ title: "Homepage updated", description: "Your season and introduction changes are live." });
  };

  const updateSlide = (id: string, field: keyof HeroSlide, value: string | number | boolean | null) => {
    setSlides((current) => current.map((slide) => slide.id === id ? { ...slide, [field]: value } : slide));
  };

  const saveSlide = async (slide: HeroSlide) => {
    let imageUrl: URL;
    try { imageUrl = new URL(slide.image_url); } catch { toast({ title: "Enter a valid image URL", variant: "destructive" }); return; }
    if (!["http:", "https:"].includes(imageUrl.protocol) || !slide.title.trim() || !slide.description.trim() || !Number.isInteger(slide.sort_order) || slide.sort_order < 0) {
      toast({ title: "Check banner fields", description: "Enter a title, description, web image URL, and non-negative whole-number order.", variant: "destructive" });
      return;
    }
    setSavingSlide(slide.id);
    const { error } = await supabase.from("hero_slides").update({
      source_url: null,
      source_revision: null,
      title: slide.title.trim(),
      subtitle: slide.subtitle.trim(),
      description: slide.description.trim(),
      image_url: slide.image_url.trim(),
      accent: slide.accent,
      sort_order: slide.sort_order,
      is_active: slide.is_active,
      updated_at: new Date().toISOString(),
    }).eq("id", slide.id);
    setSavingSlide(null);
    if (error) {
      toast({ title: "Could not save banner", description: error.message, variant: "destructive" });
      return;
    }
    await invalidateContent();
    toast({ title: "Banner updated" });
  };

  const addSlide = async () => {
    const sortOrder = slides.length ? Math.max(...slides.map((slide) => slide.sort_order)) + 1 : 0;
    const { error } = await supabase.from("hero_slides").insert({
      title: "UNSTABLE SMP",
      subtitle: "LATEST UPDATE",
      description: "Follow the latest Unstable SMP stories, players, and events.",
      image_url: "https://img.youtube.com/vi/ji_ljyIrGxg/maxresdefault.jpg",
      accent: "primary",
      sort_order: sortOrder,
      is_active: true,
    });
    if (error) {
      toast({ title: "Could not add banner", description: error.message, variant: "destructive" });
      return;
    }
    await invalidateContent();
    toast({ title: "Banner added", description: "Edit its text and image, then save." });
  };

  const deleteSlide = async (slide: HeroSlide) => {
    if (!window.confirm(`Delete the “${slide.title}” banner?`)) return;
    const { error } = await supabase.from("hero_slides").delete().eq("id", slide.id);
    if (error) {
      toast({ title: "Could not delete banner", description: error.message, variant: "destructive" });
      return;
    }
    await invalidateContent();
    toast({ title: "Banner deleted" });
  };

  return (
    <div className="space-y-8">
      <section className="glass-card p-5 space-y-5">
        <div>
          <h2 className="text-lg font-bold text-foreground">Homepage & current season</h2>
          <p className="text-sm text-muted-foreground mt-1">This content appears in the site header, events, and current-season banner.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2"><Label htmlFor="current-season">Current season</Label><Input id="current-season" value={form.currentSeason} onChange={(event) => setForm({ ...form, currentSeason: event.target.value })} /></div>
          <div className="space-y-2"><Label htmlFor="season-title">Season title</Label><Input id="season-title" value={form.seasonTitle} onChange={(event) => setForm({ ...form, seasonTitle: event.target.value })} /></div>
          <div className="space-y-2"><Label htmlFor="season-subtitle">Header badge</Label><Input id="season-subtitle" value={form.seasonSubtitle} onChange={(event) => setForm({ ...form, seasonSubtitle: event.target.value })} /></div>
          <div className="space-y-2"><Label htmlFor="season-status">Season status</Label><Select value={form.seasonStatus} onValueChange={(value: HomepageContent["seasonStatus"]) => setForm({ ...form, seasonStatus: value })}><SelectTrigger id="season-status"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Live">Live</SelectItem><SelectItem value="Upcoming">Upcoming</SelectItem><SelectItem value="Completed">Completed</SelectItem></SelectContent></Select></div>
          <div className="space-y-2"><Label htmlFor="season-date">Season event date</Label><Input id="season-date" type="date" value={form.seasonDate} onChange={(event) => setForm({ ...form, seasonDate: event.target.value })} /><p className="text-xs text-muted-foreground">Used for event ordering and countdowns, not automatically presented as a premiere date.</p></div>
        </div>
        <div className="space-y-2"><Label htmlFor="season-description">Season description</Label><Textarea id="season-description" value={form.seasonDescription} onChange={(event) => setForm({ ...form, seasonDescription: event.target.value })} /></div>
        <div className="space-y-2"><Label htmlFor="header-description">Header introduction</Label><Textarea id="header-description" value={form.headerDescription} onChange={(event) => setForm({ ...form, headerDescription: event.target.value })} /></div>
        <Button onClick={saveHomepage} disabled={savingContent}>{savingContent ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}Save homepage</Button>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div><h2 className="text-lg font-bold text-foreground">Hero-banner slides</h2><p className="text-sm text-muted-foreground mt-1">Edit text, images, order, and visibility. Hidden slides remain available here.</p></div>
          <Button onClick={addSlide}><Plus className="w-4 h-4 mr-2" />Add slide</Button>
        </div>
        {slidesQuery.isPending ? <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin" /></div> : null}
        {slidesQuery.error ? <p role="alert" className="text-destructive">Could not load banner slides. Please reload and try again.</p> : null}
        {slides.map((slide, index) => (
          <article key={slide.id} className="glass-card p-5 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-mojangles text-foreground">Banner {index + 1}</h3>
              <div className="flex items-center gap-3"><Label htmlFor={`active-${slide.id}`} className="text-sm">Visible</Label><Switch id={`active-${slide.id}`} checked={slide.is_active} onCheckedChange={(value) => updateSlide(slide.id, "is_active", value)} /></div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2"><Label htmlFor={`title-${slide.id}`}>Title</Label><Input id={`title-${slide.id}`} value={slide.title} onChange={(event) => updateSlide(slide.id, "title", event.target.value)} /></div>
              <div className="space-y-2"><Label htmlFor={`subtitle-${slide.id}`}>Subtitle</Label><Input id={`subtitle-${slide.id}`} value={slide.subtitle} onChange={(event) => updateSlide(slide.id, "subtitle", event.target.value)} /></div>
              <div className="space-y-2"><Label htmlFor={`accent-${slide.id}`}>Accent</Label><Select value={slide.accent} onValueChange={(value: HeroSlide["accent"]) => updateSlide(slide.id, "accent", value)}><SelectTrigger id={`accent-${slide.id}`}><SelectValue /></SelectTrigger><SelectContent><SelectItem value="primary">Green</SelectItem><SelectItem value="secondary">Purple</SelectItem><SelectItem value="accent">Blue</SelectItem><SelectItem value="destructive">Red</SelectItem></SelectContent></Select></div>
              <div className="space-y-2"><Label htmlFor={`order-${slide.id}`}>Display order</Label><Input id={`order-${slide.id}`} type="number" min={0} value={slide.sort_order} onChange={(event) => updateSlide(slide.id, "sort_order", Number(event.target.value))} /></div>
            </div>
            <div className="space-y-2"><Label htmlFor={`description-${slide.id}`}>Description</Label><Textarea id={`description-${slide.id}`} value={slide.description} onChange={(event) => updateSlide(slide.id, "description", event.target.value)} /></div>
            <div className="space-y-2"><Label htmlFor={`image-${slide.id}`}>Image URL</Label><div className="relative"><Image className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" /><Input id={`image-${slide.id}`} className="pl-9" value={slide.image_url} onChange={(event) => updateSlide(slide.id, "image_url", event.target.value)} /></div></div>
            {slide.source_url && <a href={slide.source_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">Wiki source</a>}
            <div className="flex justify-between gap-3">
              <Button variant="outline" onClick={() => deleteSlide(slide)}><Trash2 className="w-4 h-4 mr-2 text-destructive" />Delete</Button>
              <Button onClick={() => saveSlide(slide)} disabled={savingSlide === slide.id}>{savingSlide === slide.id ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}Save slide</Button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
