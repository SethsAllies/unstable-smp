import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Loader2,
  RefreshCw,
  BookOpen,
  Newspaper,
  BarChart3,
  FileText,
} from "lucide-react";
import { Link } from "react-router-dom";

interface ChangelogEntry {
  id: string;
  title: string;
  description: string;
  tag: string;
  published_at: string;
}

interface WikiArticle {
  id: string;
  title: string;
  summary: string;
  category: string;
  url: string;
  thumbnail: string | null;
  last_updated: string;
}

interface Poll {
  id: string;
  question: string;
  description: string | null;
  poll_type: string;
  is_active: boolean;
  ends_at: string | null;
  created_at: string;
}

interface PollOption {
  id: string;
  poll_id: string;
  label: string;
  sort_order: number;
}

interface NewsArticle {
  id: string;
  title: string;
  content: string;
  summary: string | null;
  category: string;
  thumbnail_url: string | null;
  is_published: boolean;
  published_at: string;
}

export default function Admin() {
  const { user, isAdmin, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [changelog, setChangelog] = useState<ChangelogEntry[]>([]);
  const [wikiArticles, setWikiArticles] = useState<WikiArticle[]>([]);
  const [polls, setPolls] = useState<Poll[]>([]);
  const [pollOptions, setPollOptions] = useState<PollOption[]>([]);
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [scraping, setScraping] = useState(false);

  // Changelog form
  const [clDialog, setClDialog] = useState(false);
  const [editingCl, setEditingCl] = useState<ChangelogEntry | null>(null);
  const [clForm, setClForm] = useState({ title: "", description: "", tag: "update" });

  // Wiki form
  const [wkDialog, setWkDialog] = useState(false);
  const [editingWk, setEditingWk] = useState<WikiArticle | null>(null);
  const [wkForm, setWkForm] = useState({
    title: "",
    summary: "",
    category: "Episode",
    url: "",
    thumbnail: "",
  });

  // Poll form
  const [pollDialog, setPollDialog] = useState(false);
  const [pollForm, setPollForm] = useState({
    question: "",
    description: "",
    poll_type: "prediction",
    options: ["", ""],
  });

  // News form
  const [newsDialog, setNewsDialog] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsArticle | null>(null);
  const [newsForm, setNewsForm] = useState({
    title: "",
    content: "",
    summary: "",
    category: "announcement",
    thumbnail_url: "",
    is_published: true,
  });

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login");
    }
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (isAdmin) fetchData();
  }, [isAdmin]);

  const fetchData = async () => {
    setLoadingData(true);
    const [clRes, wkRes, pollRes, optRes, newsRes] = await Promise.all([
      supabase.from("changelog_entries").select("*").order("published_at", { ascending: false }),
      supabase.from("wiki_articles").select("*").order("last_updated", { ascending: false }),
      supabase.from("polls").select("*").order("created_at", { ascending: false }),
      supabase.from("poll_options").select("*").order("sort_order", { ascending: true }),
      supabase.from("news_articles").select("*").order("published_at", { ascending: false }),
    ]);
    if (clRes.data) setChangelog(clRes.data);
    if (wkRes.data) setWikiArticles(wkRes.data);
    if (pollRes.data) setPolls(pollRes.data);
    if (optRes.data) setPollOptions(optRes.data);
    if (newsRes.data) setNewsArticles(newsRes.data);
    setLoadingData(false);
  };

  // Changelog CRUD
  const saveCl = async () => {
    if (editingCl) {
      const { error } = await supabase.from("changelog_entries").update(clForm).eq("id", editingCl.id);
      if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      const { error } = await supabase.from("changelog_entries").insert(clForm);
      if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    }
    toast({ title: "Saved!" });
    setClDialog(false);
    setEditingCl(null);
    setClForm({ title: "", description: "", tag: "update" });
    fetchData();
  };

  const deleteCl = async (id: string) => {
    const { error } = await supabase.from("changelog_entries").delete().eq("id", id);
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    toast({ title: "Deleted" });
    fetchData();
  };

  const openEditCl = (entry: ChangelogEntry) => {
    setEditingCl(entry);
    setClForm({ title: entry.title, description: entry.description, tag: entry.tag });
    setClDialog(true);
  };

  // Wiki CRUD
  const saveWk = async () => {
    const payload = { ...wkForm, thumbnail: wkForm.thumbnail || null };
    if (editingWk) {
      const { error } = await supabase.from("wiki_articles").update(payload).eq("id", editingWk.id);
      if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      const { error } = await supabase.from("wiki_articles").insert(payload);
      if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    }
    toast({ title: "Saved!" });
    setWkDialog(false);
    setEditingWk(null);
    setWkForm({ title: "", summary: "", category: "Episode", url: "", thumbnail: "" });
    fetchData();
  };

  const deleteWk = async (id: string) => {
    const { error } = await supabase.from("wiki_articles").delete().eq("id", id);
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    toast({ title: "Deleted" });
    fetchData();
  };

  const openEditWk = (article: WikiArticle) => {
    setEditingWk(article);
    setWkForm({
      title: article.title,
      summary: article.summary,
      category: article.category,
      url: article.url,
      thumbnail: article.thumbnail || "",
    });
    setWkDialog(true);
  };

  // Poll CRUD
  const savePoll = async () => {
    const validOptions = pollForm.options.filter((o) => o.trim());
    if (validOptions.length < 2) {
      return toast({ title: "Error", description: "At least 2 options required", variant: "destructive" });
    }
    const { data: poll, error } = await supabase
      .from("polls")
      .insert({
        question: pollForm.question,
        description: pollForm.description || null,
        poll_type: pollForm.poll_type,
      })
      .select()
      .single();
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });

    const optionsPayload = validOptions.map((label, i) => ({
      poll_id: poll.id,
      label,
      sort_order: i,
    }));
    const { error: optError } = await supabase.from("poll_options").insert(optionsPayload);
    if (optError) return toast({ title: "Error", description: optError.message, variant: "destructive" });

    toast({ title: "Poll created!" });
    setPollDialog(false);
    setPollForm({ question: "", description: "", poll_type: "prediction", options: ["", ""] });
    fetchData();
  };

  const deletePoll = async (id: string) => {
    const { error } = await supabase.from("polls").delete().eq("id", id);
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    toast({ title: "Deleted" });
    fetchData();
  };

  const togglePollActive = async (id: string, active: boolean) => {
    await supabase.from("polls").update({ is_active: !active }).eq("id", id);
    fetchData();
  };

  // News CRUD
  const saveNews = async () => {
    const payload = {
      ...newsForm,
      summary: newsForm.summary || null,
      thumbnail_url: newsForm.thumbnail_url || null,
    };
    if (editingNews) {
      const { error } = await supabase.from("news_articles").update(payload).eq("id", editingNews.id);
      if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      const { error } = await supabase.from("news_articles").insert(payload);
      if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    }
    toast({ title: "Saved!" });
    setNewsDialog(false);
    setEditingNews(null);
    setNewsForm({ title: "", content: "", summary: "", category: "announcement", thumbnail_url: "", is_published: true });
    fetchData();
  };

  const deleteNews = async (id: string) => {
    const { error } = await supabase.from("news_articles").delete().eq("id", id);
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    toast({ title: "Deleted" });
    fetchData();
  };

  const openEditNews = (article: NewsArticle) => {
    setEditingNews(article);
    setNewsForm({
      title: article.title,
      content: article.content,
      summary: article.summary || "",
      category: article.category,
      thumbnail_url: article.thumbnail_url || "",
      is_published: article.is_published,
    });
    setNewsDialog(true);
  };

  // Wiki scraper
  const scrapeWiki = async () => {
    setScraping(true);
    try {
      const { data, error } = await supabase.functions.invoke("wiki-scraper", { body: { action: "scrape" } });
      if (error) throw error;
      toast({
        title: "Wiki Scrape Complete",
        description: `Found ${data?.articlesAdded || 0} new articles, updated ${data?.articlesUpdated || 0}`,
      });
      fetchData();
    } catch (err: any) {
      toast({ title: "Scrape Failed", description: err.message, variant: "destructive" });
    } finally {
      setScraping(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="glass-card p-8 text-center max-w-md">
          <h1 className="text-xl font-bold text-foreground mb-2">Access Denied</h1>
          <p className="text-muted-foreground mb-4">
            You don't have admin privileges. Contact the site owner to get access.
          </p>
          <Link to="/">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" /> Dashboard
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">{user?.email}</span>
            <Button variant="outline" size="sm" onClick={signOut}>
              <LogOut className="w-4 h-4 mr-2" /> Sign Out
            </Button>
          </div>
        </div>

        <Tabs defaultValue="changelog">
          <TabsList className="mb-6 flex-wrap">
            <TabsTrigger value="changelog" className="gap-2">
              <Newspaper className="w-4 h-4" /> Changelog
            </TabsTrigger>
            <TabsTrigger value="wiki" className="gap-2">
              <BookOpen className="w-4 h-4" /> Wiki
            </TabsTrigger>
            <TabsTrigger value="polls" className="gap-2">
              <BarChart3 className="w-4 h-4" /> Polls
            </TabsTrigger>
            <TabsTrigger value="news" className="gap-2">
              <FileText className="w-4 h-4" /> News
            </TabsTrigger>
          </TabsList>

          {/* Changelog Tab */}
          <TabsContent value="changelog">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground">Changelog Entries</h2>
              <Dialog open={clDialog} onOpenChange={(open) => {
                setClDialog(open);
                if (!open) { setEditingCl(null); setClForm({ title: "", description: "", tag: "update" }); }
              }}>
                <DialogTrigger asChild>
                  <Button size="sm"><Plus className="w-4 h-4 mr-2" /> Add Entry</Button>
                </DialogTrigger>
                <DialogContent className="max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingCl ? "Edit Entry" : "New Changelog Entry"}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Title</Label>
                      <Input value={clForm.title} onChange={(e) => setClForm({ ...clForm, title: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea value={clForm.description} onChange={(e) => setClForm({ ...clForm, description: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>Tag</Label>
                      <Select value={clForm.tag} onValueChange={(v) => setClForm({ ...clForm, tag: v })}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="feature">Feature</SelectItem>
                          <SelectItem value="fix">Fix</SelectItem>
                          <SelectItem value="update">Update</SelectItem>
                          <SelectItem value="content">Content</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button onClick={saveCl} className="w-full">Save</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            {loadingData ? (
              <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
            ) : (
              <div className="glass-card overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Tag</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="w-24">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {changelog.map((entry) => (
                      <TableRow key={entry.id}>
                        <TableCell className="font-medium">{entry.title}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            entry.tag === "feature" ? "bg-primary/20 text-primary" :
                            entry.tag === "fix" ? "bg-destructive/20 text-destructive" :
                            entry.tag === "content" ? "bg-secondary/20 text-secondary" :
                            "bg-accent/20 text-accent"
                          }`}>{entry.tag}</span>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(entry.published_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" onClick={() => openEditCl(entry)}>
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => deleteCl(entry.id)}>
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {changelog.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                          No changelog entries yet
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>

          {/* Wiki Tab */}
          <TabsContent value="wiki">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground">Wiki Articles</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={scrapeWiki} disabled={scraping}>
                  <RefreshCw className={`w-4 h-4 mr-2 ${scraping ? "animate-spin" : ""}`} />
                  {scraping ? "Scraping..." : "Scrape Wiki"}
                </Button>
                <Dialog open={wkDialog} onOpenChange={(open) => {
                  setWkDialog(open);
                  if (!open) {
                    setEditingWk(null);
                    setWkForm({ title: "", summary: "", category: "Episode", url: "", thumbnail: "" });
                  }
                }}>
                  <DialogTrigger asChild>
                    <Button size="sm"><Plus className="w-4 h-4 mr-2" /> Add Article</Button>
                  </DialogTrigger>
                  <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>{editingWk ? "Edit Article" : "New Wiki Article"}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Title</Label>
                        <Input value={wkForm.title} onChange={(e) => setWkForm({ ...wkForm, title: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Summary</Label>
                        <Textarea value={wkForm.summary} onChange={(e) => setWkForm({ ...wkForm, summary: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Category</Label>
                        <Select value={wkForm.category} onValueChange={(v) => setWkForm({ ...wkForm, category: v })}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Episode">Episode</SelectItem>
                            <SelectItem value="Character">Character</SelectItem>
                            <SelectItem value="Event">Event</SelectItem>
                            <SelectItem value="Lore">Lore</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>URL</Label>
                        <Input value={wkForm.url} onChange={(e) => setWkForm({ ...wkForm, url: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Thumbnail URL (optional)</Label>
                        <Input value={wkForm.thumbnail} onChange={(e) => setWkForm({ ...wkForm, thumbnail: e.target.value })} />
                      </div>
                      <Button onClick={saveWk} className="w-full">Save</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            {loadingData ? (
              <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
            ) : (
              <div className="glass-card overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Updated</TableHead>
                      <TableHead className="w-24">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {wikiArticles.map((article) => (
                      <TableRow key={article.id}>
                        <TableCell className="font-medium">{article.title}</TableCell>
                        <TableCell>
                          <span className="px-2 py-1 rounded text-xs font-bold bg-secondary/20 text-secondary">
                            {article.category}
                          </span>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(article.last_updated).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" onClick={() => openEditWk(article)}>
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => deleteWk(article.id)}>
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {wikiArticles.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                          No wiki articles yet. Try scraping the Fandom wiki!
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>

          {/* Polls Tab */}
          <TabsContent value="polls">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground">Community Polls</h2>
              <Dialog open={pollDialog} onOpenChange={(open) => {
                setPollDialog(open);
                if (!open) setPollForm({ question: "", description: "", poll_type: "prediction", options: ["", ""] });
              }}>
                <DialogTrigger asChild>
                  <Button size="sm"><Plus className="w-4 h-4 mr-2" /> Create Poll</Button>
                </DialogTrigger>
                <DialogContent className="max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>New Poll</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Question</Label>
                      <Input value={pollForm.question} onChange={(e) => setPollForm({ ...pollForm, question: e.target.value })} placeholder="Who will win the next tournament?" />
                    </div>
                    <div className="space-y-2">
                      <Label>Description (optional)</Label>
                      <Textarea value={pollForm.description} onChange={(e) => setPollForm({ ...pollForm, description: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>Type</Label>
                      <Select value={pollForm.poll_type} onValueChange={(v) => setPollForm({ ...pollForm, poll_type: v })}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="prediction">Prediction</SelectItem>
                          <SelectItem value="favorite_player">Favorite Player</SelectItem>
                          <SelectItem value="event">Event</SelectItem>
                          <SelectItem value="general">General</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Options</Label>
                      {pollForm.options.map((opt, i) => (
                        <div key={i} className="flex gap-2">
                          <Input
                            value={opt}
                            onChange={(e) => {
                              const newOpts = [...pollForm.options];
                              newOpts[i] = e.target.value;
                              setPollForm({ ...pollForm, options: newOpts });
                            }}
                            placeholder={`Option ${i + 1}`}
                          />
                          {pollForm.options.length > 2 && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setPollForm({ ...pollForm, options: pollForm.options.filter((_, j) => j !== i) })}
                            >
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          )}
                        </div>
                      ))}
                      {pollForm.options.length < 6 && (
                        <Button variant="outline" size="sm" onClick={() => setPollForm({ ...pollForm, options: [...pollForm.options, ""] })}>
                          <Plus className="w-4 h-4 mr-1" /> Add Option
                        </Button>
                      )}
                    </div>
                    <Button onClick={savePoll} className="w-full">Create Poll</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            {loadingData ? (
              <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
            ) : (
              <div className="glass-card overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Question</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Options</TableHead>
                      <TableHead>Active</TableHead>
                      <TableHead className="w-24">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {polls.map((poll) => {
                      const opts = pollOptions.filter((o) => o.poll_id === poll.id);
                      return (
                        <TableRow key={poll.id}>
                          <TableCell className="font-medium max-w-[200px] truncate">{poll.question}</TableCell>
                          <TableCell>
                            <span className="px-2 py-1 rounded text-xs font-bold bg-secondary/20 text-secondary">
                              {poll.poll_type}
                            </span>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {opts.map((o) => o.label).join(", ")}
                          </TableCell>
                          <TableCell>
                            <Switch checked={poll.is_active} onCheckedChange={() => togglePollActive(poll.id, poll.is_active)} />
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="icon" onClick={() => deletePoll(poll.id)}>
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                    {polls.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                          No polls yet
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>

          {/* News Tab */}
          <TabsContent value="news">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground">News Articles</h2>
              <Dialog open={newsDialog} onOpenChange={(open) => {
                setNewsDialog(open);
                if (!open) {
                  setEditingNews(null);
                  setNewsForm({ title: "", content: "", summary: "", category: "announcement", thumbnail_url: "", is_published: true });
                }
              }}>
                <DialogTrigger asChild>
                  <Button size="sm"><Plus className="w-4 h-4 mr-2" /> Add Article</Button>
                </DialogTrigger>
                <DialogContent className="max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingNews ? "Edit Article" : "New News Article"}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Title</Label>
                      <Input value={newsForm.title} onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>Summary (optional)</Label>
                      <Input value={newsForm.summary} onChange={(e) => setNewsForm({ ...newsForm, summary: e.target.value })} placeholder="Brief summary shown in cards" />
                    </div>
                    <div className="space-y-2">
                      <Label>Content</Label>
                      <Textarea value={newsForm.content} onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })} className="min-h-[120px]" />
                    </div>
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Select value={newsForm.category} onValueChange={(v) => setNewsForm({ ...newsForm, category: v })}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="announcement">Announcement</SelectItem>
                          <SelectItem value="recap">Recap</SelectItem>
                          <SelectItem value="update">Update</SelectItem>
                          <SelectItem value="community">Community</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Thumbnail URL (optional)</Label>
                      <Input value={newsForm.thumbnail_url} onChange={(e) => setNewsForm({ ...newsForm, thumbnail_url: e.target.value })} />
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch checked={newsForm.is_published} onCheckedChange={(v) => setNewsForm({ ...newsForm, is_published: v })} />
                      <Label>Published</Label>
                    </div>
                    <Button onClick={saveNews} className="w-full">Save</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            {loadingData ? (
              <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
            ) : (
              <div className="glass-card overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Published</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="w-24">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {newsArticles.map((article) => (
                      <TableRow key={article.id}>
                        <TableCell className="font-medium">{article.title}</TableCell>
                        <TableCell>
                          <span className="px-2 py-1 rounded text-xs font-bold bg-primary/20 text-primary">
                            {article.category}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className={`text-xs font-bold ${article.is_published ? "text-primary" : "text-muted-foreground"}`}>
                            {article.is_published ? "Yes" : "Draft"}
                          </span>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(article.published_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" onClick={() => openEditNews(article)}>
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => deleteNews(article.id)}>
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {newsArticles.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                          No news articles yet
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
  const { user, isAdmin, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [changelog, setChangelog] = useState<ChangelogEntry[]>([]);
  const [wikiArticles, setWikiArticles] = useState<WikiArticle[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [scraping, setScraping] = useState(false);

  // Changelog form
  const [clDialog, setClDialog] = useState(false);
  const [editingCl, setEditingCl] = useState<ChangelogEntry | null>(null);
  const [clForm, setClForm] = useState({ title: "", description: "", tag: "update" });

  // Wiki form
  const [wkDialog, setWkDialog] = useState(false);
  const [editingWk, setEditingWk] = useState<WikiArticle | null>(null);
  const [wkForm, setWkForm] = useState({
    title: "",
    summary: "",
    category: "Episode",
    url: "",
    thumbnail: "",
  });

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login");
    }
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (isAdmin) fetchData();
  }, [isAdmin]);

  const fetchData = async () => {
    setLoadingData(true);
    const [clRes, wkRes] = await Promise.all([
      supabase.from("changelog_entries").select("*").order("published_at", { ascending: false }),
      supabase.from("wiki_articles").select("*").order("last_updated", { ascending: false }),
    ]);
    if (clRes.data) setChangelog(clRes.data);
    if (wkRes.data) setWikiArticles(wkRes.data);
    setLoadingData(false);
  };

  // Changelog CRUD
  const saveCl = async () => {
    if (editingCl) {
      const { error } = await supabase
        .from("changelog_entries")
        .update(clForm)
        .eq("id", editingCl.id);
      if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      const { error } = await supabase.from("changelog_entries").insert(clForm);
      if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    }
    toast({ title: "Saved!" });
    setClDialog(false);
    setEditingCl(null);
    setClForm({ title: "", description: "", tag: "update" });
    fetchData();
  };

  const deleteCl = async (id: string) => {
    const { error } = await supabase.from("changelog_entries").delete().eq("id", id);
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    toast({ title: "Deleted" });
    fetchData();
  };

  const openEditCl = (entry: ChangelogEntry) => {
    setEditingCl(entry);
    setClForm({ title: entry.title, description: entry.description, tag: entry.tag });
    setClDialog(true);
  };

  // Wiki CRUD
  const saveWk = async () => {
    const payload = {
      ...wkForm,
      thumbnail: wkForm.thumbnail || null,
    };
    if (editingWk) {
      const { error } = await supabase
        .from("wiki_articles")
        .update(payload)
        .eq("id", editingWk.id);
      if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      const { error } = await supabase.from("wiki_articles").insert(payload);
      if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    }
    toast({ title: "Saved!" });
    setWkDialog(false);
    setEditingWk(null);
    setWkForm({ title: "", summary: "", category: "Episode", url: "", thumbnail: "" });
    fetchData();
  };

  const deleteWk = async (id: string) => {
    const { error } = await supabase.from("wiki_articles").delete().eq("id", id);
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    toast({ title: "Deleted" });
    fetchData();
  };

  const openEditWk = (article: WikiArticle) => {
    setEditingWk(article);
    setWkForm({
      title: article.title,
      summary: article.summary,
      category: article.category,
      url: article.url,
      thumbnail: article.thumbnail || "",
    });
    setWkDialog(true);
  };

  // Wiki scraper
  const scrapeWiki = async () => {
    setScraping(true);
    try {
      const { data, error } = await supabase.functions.invoke("wiki-scraper", {
        body: { action: "scrape" },
      });
      if (error) throw error;
      toast({
        title: "Wiki Scrape Complete",
        description: `Found ${data?.articlesAdded || 0} new articles, updated ${data?.articlesUpdated || 0}`,
      });
      fetchData();
    } catch (err: any) {
      toast({ title: "Scrape Failed", description: err.message, variant: "destructive" });
    } finally {
      setScraping(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="glass-card p-8 text-center max-w-md">
          <h1 className="text-xl font-bold text-foreground mb-2">Access Denied</h1>
          <p className="text-muted-foreground mb-4">
            You don't have admin privileges. Contact the site owner to get access.
          </p>
          <Link to="/">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" /> Dashboard
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">{user?.email}</span>
            <Button variant="outline" size="sm" onClick={signOut}>
              <LogOut className="w-4 h-4 mr-2" /> Sign Out
            </Button>
          </div>
        </div>

        <Tabs defaultValue="changelog">
          <TabsList className="mb-6">
            <TabsTrigger value="changelog" className="gap-2">
              <Newspaper className="w-4 h-4" /> Changelog
            </TabsTrigger>
            <TabsTrigger value="wiki" className="gap-2">
              <BookOpen className="w-4 h-4" /> Wiki Articles
            </TabsTrigger>
          </TabsList>

          {/* Changelog Tab */}
          <TabsContent value="changelog">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground">Changelog Entries</h2>
              <Dialog open={clDialog} onOpenChange={(open) => {
                setClDialog(open);
                if (!open) { setEditingCl(null); setClForm({ title: "", description: "", tag: "update" }); }
              }}>
                <DialogTrigger asChild>
                  <Button size="sm"><Plus className="w-4 h-4 mr-2" /> Add Entry</Button>
                </DialogTrigger>
                <DialogContent className="max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingCl ? "Edit Entry" : "New Changelog Entry"}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Title</Label>
                      <Input value={clForm.title} onChange={(e) => setClForm({ ...clForm, title: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea value={clForm.description} onChange={(e) => setClForm({ ...clForm, description: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>Tag</Label>
                      <Select value={clForm.tag} onValueChange={(v) => setClForm({ ...clForm, tag: v })}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="feature">Feature</SelectItem>
                          <SelectItem value="fix">Fix</SelectItem>
                          <SelectItem value="update">Update</SelectItem>
                          <SelectItem value="content">Content</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button onClick={saveCl} className="w-full">Save</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {loadingData ? (
              <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
            ) : (
              <div className="glass-card overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Tag</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="w-24">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {changelog.map((entry) => (
                      <TableRow key={entry.id}>
                        <TableCell className="font-medium">{entry.title}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            entry.tag === "feature" ? "bg-primary/20 text-primary" :
                            entry.tag === "fix" ? "bg-destructive/20 text-destructive" :
                            entry.tag === "content" ? "bg-secondary/20 text-secondary" :
                            "bg-accent/20 text-accent"
                          }`}>{entry.tag}</span>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(entry.published_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" onClick={() => openEditCl(entry)}>
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => deleteCl(entry.id)}>
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {changelog.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                          No changelog entries yet
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>

          {/* Wiki Tab */}
          <TabsContent value="wiki">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground">Wiki Articles</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={scrapeWiki} disabled={scraping}>
                  <RefreshCw className={`w-4 h-4 mr-2 ${scraping ? "animate-spin" : ""}`} />
                  {scraping ? "Scraping..." : "Scrape Fandom Wiki"}
                </Button>
                <Dialog open={wkDialog} onOpenChange={(open) => {
                  setWkDialog(open);
                  if (!open) {
                    setEditingWk(null);
                    setWkForm({ title: "", summary: "", category: "Episode", url: "", thumbnail: "" });
                  }
                }}>
                  <DialogTrigger asChild>
                    <Button size="sm"><Plus className="w-4 h-4 mr-2" /> Add Article</Button>
                  </DialogTrigger>
                  <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>{editingWk ? "Edit Article" : "New Wiki Article"}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Title</Label>
                        <Input value={wkForm.title} onChange={(e) => setWkForm({ ...wkForm, title: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Summary</Label>
                        <Textarea value={wkForm.summary} onChange={(e) => setWkForm({ ...wkForm, summary: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label>Category</Label>
                        <Select value={wkForm.category} onValueChange={(v) => setWkForm({ ...wkForm, category: v })}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Episode">Episode</SelectItem>
                            <SelectItem value="Character">Character</SelectItem>
                            <SelectItem value="Event">Event</SelectItem>
                            <SelectItem value="Lore">Lore</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>URL</Label>
                        <Input value={wkForm.url} onChange={(e) => setWkForm({ ...wkForm, url: e.target.value })} placeholder="https://unstable-universe-mc.fandom.com/wiki/..." />
                      </div>
                      <div className="space-y-2">
                        <Label>Thumbnail URL (optional)</Label>
                        <Input value={wkForm.thumbnail} onChange={(e) => setWkForm({ ...wkForm, thumbnail: e.target.value })} />
                      </div>
                      <Button onClick={saveWk} className="w-full">Save</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            {loadingData ? (
              <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
            ) : (
              <div className="glass-card overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Updated</TableHead>
                      <TableHead className="w-24">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {wikiArticles.map((article) => (
                      <TableRow key={article.id}>
                        <TableCell className="font-medium">{article.title}</TableCell>
                        <TableCell>
                          <span className="px-2 py-1 rounded text-xs font-bold bg-secondary/20 text-secondary">
                            {article.category}
                          </span>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(article.last_updated).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" onClick={() => openEditWk(article)}>
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => deleteWk(article.id)}>
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {wikiArticles.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                          No wiki articles yet. Try scraping the Fandom wiki!
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
