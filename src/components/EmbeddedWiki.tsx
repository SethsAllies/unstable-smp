import { useState } from "react";
import { BookOpen, ExternalLink, Search, Clock, Users, Calendar, Scroll, ChevronRight, X } from "lucide-react";
import { wikiArticles, type WikiArticle } from "@/data/mockData";

const categoryIcons = {
  Episode: Calendar,
  Character: Users,
  Event: Scroll,
  Lore: BookOpen,
};

const categoryColors = {
  Episode: "bg-primary/20 text-primary",
  Character: "bg-secondary/20 text-secondary",
  Event: "bg-accent/20 text-accent",
  Lore: "bg-neon-blue/20 text-neon-blue",
};

export function EmbeddedWiki() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<WikiArticle | null>(null);

  const categories = ["Episode", "Character", "Event", "Lore"];

  const filteredArticles = wikiArticles.filter((article) => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-foreground flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-primary" />
            UNSTABLE WIKI
          </h2>
          <p className="text-muted-foreground mt-2">
            Explore the complete Unstable Universe lore and history
          </p>
        </div>
        <a
          href="https://unstable-universe-mc.fandom.com/wiki/Unstable_Universe_Wiki"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 px-4 py-2 glass-card hover:bg-card/90 transition-colors text-primary"
        >
          Visit Full Wiki
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Search and Filters */}
      <div className="glass-card p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search wiki articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Wiki Articles Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredArticles.map((article) => {
          const Icon = categoryIcons[article.category];
          return (
            <div
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="glass-card-hover p-4 cursor-pointer group"
            >
              {article.thumbnail && (
                <div className="aspect-video rounded-lg overflow-hidden mb-4">
                  <img
                    src={article.thumbnail}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${categoryColors[article.category]}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-5">
                    {article.summary}
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{article.lastUpdated}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
              </div>
            </div>
          );
        })}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No articles found matching your search.</p>
        </div>
      )}

      {/* Quick Links */}
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Characters", url: "https://unstable-universe-mc.fandom.com/wiki/Category:Characters", icon: Users, color: "primary" },
          { title: "Episodes", url: "https://unstable-universe-mc.fandom.com/wiki/Category:Episodes", icon: Calendar, color: "secondary" },
          { title: "Events", url: "https://unstable-universe-mc.fandom.com/wiki/Category:Events", icon: Scroll, color: "accent" },
          { title: "All Members", url: "https://unstable-universe-mc.fandom.com/wiki/All_Members", icon: BookOpen, color: "neon-blue" },
        ].map((link) => (
          <a
            key={link.title}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card-hover p-4 flex items-center gap-3 group"
          >
            <div className={`p-2 rounded-lg bg-${link.color}/20`}>
              <link.icon className={`w-5 h-5 text-${link.color}`} />
            </div>
            <span className="font-medium text-foreground group-hover:text-primary transition-colors">
              {link.title}
            </span>
            <ExternalLink className="w-4 h-4 text-muted-foreground ml-auto" />
          </a>
        ))}
      </div>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div 
          className="fixed inset-0 bg-background/95 backdrop-blur-xl z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div 
            className="relative w-full max-w-2xl max-h-[80vh] overflow-auto glass-card p-6 rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {selectedArticle.thumbnail && (
              <div className="aspect-video rounded-xl overflow-hidden mb-6">
                <img
                  src={selectedArticle.thumbnail}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${categoryColors[selectedArticle.category]} mb-4`}>
              {(() => {
                const Icon = categoryIcons[selectedArticle.category];
                return <Icon className="w-4 h-4" />;
              })()}
              <span className="text-sm font-medium">{selectedArticle.category}</span>
            </div>

            <h2 className="text-2xl font-bold text-foreground mb-4">
              {selectedArticle.title}
            </h2>

            <p className="text-muted-foreground mb-6">
              {selectedArticle.summary}
            </p>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Updated: {selectedArticle.lastUpdated}</span>
              </div>
            </div>

            <a
              href={selectedArticle.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              Read Full Article on Wiki
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
