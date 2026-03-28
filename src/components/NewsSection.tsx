import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Newspaper, Loader2, ExternalLink } from "lucide-react";

interface NewsArticle {
  id: string;
  title: string;
  content: string;
  summary: string | null;
  category: string;
  thumbnail_url: string | null;
  published_at: string;
}

const categoryStyles: Record<string, string> = {
  announcement: "bg-primary/20 text-primary",
  recap: "bg-accent/20 text-accent",
  update: "bg-secondary/20 text-secondary",
  community: "bg-destructive/20 text-destructive",
};

export function NewsSection() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    async function fetch() {
      const { data } = await supabase
        .from("news_articles")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false })
        .limit(6);
      if (data) setArticles(data);
      setLoading(false);
    }
    fetch();
  }, []);

  if (loading) {
    return (
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <Newspaper className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-bold text-foreground">NEWS & UPDATES</h2>
        </div>
        <div className="flex justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      </section>
    );
  }

  if (articles.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <Newspaper className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-bold text-foreground">NEWS & UPDATES</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {articles.map((article) => (
          <div
            key={article.id}
            className="glass-card-hover overflow-hidden cursor-pointer"
            onClick={() => setExpanded(expanded === article.id ? null : article.id)}
          >
            {article.thumbnail_url && (
              <div className="aspect-video overflow-hidden">
                <img
                  src={article.thumbnail_url}
                  alt={article.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            )}
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${categoryStyles[article.category] || categoryStyles.update}`}>
                  {article.category}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {new Date(article.published_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                </span>
              </div>
              <h3 className="font-bold text-foreground text-sm mb-1">{article.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {expanded === article.id
                  ? article.content
                  : article.summary || article.content.slice(0, 120) + "..."}
              </p>
              {expanded !== article.id && article.content.length > 120 && (
                <span className="text-xs text-primary mt-1 inline-block">Read more →</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
