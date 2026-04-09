import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Heart, Upload, Loader2, ImagePlus, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

interface FanArt {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  image_url: string;
  created_at: string;
  vote_count: number;
  user_voted: boolean;
}

export function FanArtGallery() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [artworks, setArtworks] = useState<FanArt[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const fetchArtworks = async () => {
    const { data: arts } = await supabase
      .from("fan_art")
      .select("*")
      .order("created_at", { ascending: false });

    if (!arts) { setLoading(false); return; }

    const { data: votes } = await supabase.from("fan_art_votes").select("fan_art_id, user_id");

    const enriched: FanArt[] = arts.map((art) => ({
      ...art,
      vote_count: votes?.filter((v) => v.fan_art_id === art.id).length ?? 0,
      user_voted: user ? votes?.some((v) => v.fan_art_id === art.id && v.user_id === user.id) ?? false : false,
    }));

    enriched.sort((a, b) => b.vote_count - a.vote_count);
    setArtworks(enriched);
    setLoading(false);
  };

  useEffect(() => { fetchArtworks(); }, [user]);

  const handleUpload = async () => {
    if (!user || !file || !title.trim()) return;
    setUploading(true);

    const ext = file.name.split(".").pop();
    const path = `${user.id}/${Date.now()}.${ext}`;

    const { error: uploadError } = await supabase.storage.from("fan-art").upload(path, file);
    if (uploadError) {
      toast({ title: "Upload failed", description: uploadError.message, variant: "destructive" });
      setUploading(false);
      return;
    }

    const { data: { publicUrl } } = supabase.storage.from("fan-art").getPublicUrl(path);

    const { error } = await supabase.from("fan_art").insert({
      user_id: user.id,
      title: title.trim(),
      description: description.trim() || null,
      image_url: publicUrl,
    });

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Fan art submitted! 🎨" });
      setTitle("");
      setDescription("");
      setFile(null);
      setDialogOpen(false);
      fetchArtworks();
    }
    setUploading(false);
  };

  const handleVote = async (artId: string, userVoted: boolean) => {
    if (!user) {
      toast({ title: "Sign in to vote", description: "You need an account to vote on fan art." });
      return;
    }
    if (userVoted) {
      await supabase.from("fan_art_votes").delete().eq("fan_art_id", artId).eq("user_id", user.id);
    } else {
      await supabase.from("fan_art_votes").insert({ fan_art_id: artId, user_id: user.id });
    }
    fetchArtworks();
  };

  const handleDelete = async (artId: string) => {
    await supabase.from("fan_art").delete().eq("id", artId);
    fetchArtworks();
  };

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-lg">🎨</span>
          FAN ART GALLERY
        </h2>
        {user ? (
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2"><ImagePlus className="w-4 h-4" /> Submit Art</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Submit Fan Art</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} />
                <Textarea placeholder="Description (optional)" value={description} onChange={(e) => setDescription(e.target.value)} maxLength={500} />
                <Input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
                <Button onClick={handleUpload} disabled={uploading || !file || !title.trim()} className="w-full gap-2">
                  {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                  {uploading ? "Uploading..." : "Submit"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        ) : (
          <Link to="/login">
            <Button size="sm" variant="outline" className="gap-2"><ImagePlus className="w-4 h-4" /> Sign in to submit</Button>
          </Link>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="glass-card aspect-square animate-pulse bg-muted/30" />
          ))}
        </div>
      ) : artworks.length === 0 ? (
        <div className="glass-card p-12 text-center text-muted-foreground">
          No fan art yet. Be the first to submit!
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {artworks.map((art) => (
            <div key={art.id} className="glass-card-hover overflow-hidden group">
              <div className="aspect-square overflow-hidden">
                <img src={art.image_url} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
              </div>
              <div className="p-3">
                <h3 className="text-sm font-bold text-foreground truncate">{art.title}</h3>
                {art.description && <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{art.description}</p>}
                <div className="flex items-center justify-between mt-2">
                  <button
                    onClick={() => handleVote(art.id, art.user_voted)}
                    className={`flex items-center gap-1 text-xs transition-colors ${art.user_voted ? "text-destructive" : "text-muted-foreground hover:text-destructive"}`}
                  >
                    <Heart className={`w-4 h-4 ${art.user_voted ? "fill-current" : ""}`} />
                    {art.vote_count}
                  </button>
                  {user?.id === art.user_id && (
                    <button onClick={() => handleDelete(art.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
