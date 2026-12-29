import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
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
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";

interface Player {
  id: string;
  player_id: string;
  display_name: string;
  username: string;
  role: string | null;
  team: string | null;
  tier: string | null;
  kills: number | null;
  deaths: number | null;
  wins: number | null;
  losses: number | null;
  pvp_score: number | null;
  event_score: number | null;
  lore_points: number | null;
  is_creator: boolean | null;
  is_online: boolean | null;
  profile_image: string | null;
  youtube_url: string | null;
  twitch_url: string | null;
  twitter_url: string | null;
  instagram_url: string | null;
  bio: string | null;
}

const emptyForm = {
  player_id: "",
  display_name: "",
  username: "",
  role: "Player",
  team: "",
  tier: "Bronze",
  kills: 0,
  deaths: 0,
  wins: 0,
  losses: 0,
  pvp_score: 0,
  event_score: 0,
  lore_points: 0,
  is_creator: false,
  is_online: false,
  profile_image: "",
  youtube_url: "",
  twitch_url: "",
  twitter_url: "",
  instagram_url: "",
  bio: "",
};

export function PlayerManagement() {
  const { toast } = useToast();
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialog, setDialog] = useState(false);
  const [editing, setEditing] = useState<Player | null>(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetchPlayers();
  }, []);

  const fetchPlayers = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("players")
      .select("*")
      .order("display_name", { ascending: true });
    if (data) setPlayers(data);
    setLoading(false);
  };

  const openEdit = (p: Player) => {
    setEditing(p);
    setForm({
      player_id: p.player_id,
      display_name: p.display_name,
      username: p.username,
      role: p.role || "Player",
      team: p.team || "",
      tier: p.tier || "Bronze",
      kills: p.kills || 0,
      deaths: p.deaths || 0,
      wins: p.wins || 0,
      losses: p.losses || 0,
      pvp_score: p.pvp_score || 0,
      event_score: p.event_score || 0,
      lore_points: p.lore_points || 0,
      is_creator: p.is_creator || false,
      is_online: p.is_online || false,
      profile_image: p.profile_image || "",
      youtube_url: p.youtube_url || "",
      twitch_url: p.twitch_url || "",
      twitter_url: p.twitter_url || "",
      instagram_url: p.instagram_url || "",
      bio: p.bio || "",
    });
    setDialog(true);
  };

  const save = async () => {
    const payload = {
      player_id: form.player_id,
      display_name: form.display_name,
      username: form.username,
      role: form.role || null,
      team: form.team || null,
      tier: form.tier || null,
      kills: form.kills,
      deaths: form.deaths,
      wins: form.wins,
      losses: form.losses,
      pvp_score: form.pvp_score,
      event_score: form.event_score,
      lore_points: form.lore_points,
      is_creator: form.is_creator,
      is_online: form.is_online,
      profile_image: form.profile_image || null,
      youtube_url: form.youtube_url || null,
      twitch_url: form.twitch_url || null,
      twitter_url: form.twitter_url || null,
      instagram_url: form.instagram_url || null,
      bio: form.bio || null,
    };

    if (editing) {
      const { error } = await supabase.from("players").update(payload).eq("id", editing.id);
      if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      const { error } = await supabase.from("players").insert(payload);
      if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    }
    toast({ title: "Player saved!" });
    setDialog(false);
    setEditing(null);
    setForm(emptyForm);
    fetchPlayers();
  };

  const deletePlayer = async (id: string) => {
    const { error } = await supabase.from("players").delete().eq("id", id);
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    toast({ title: "Deleted" });
    fetchPlayers();
  };

  const closeDialog = (open: boolean) => {
    setDialog(open);
    if (!open) {
      setEditing(null);
      setForm(emptyForm);
    }
  };

  const numField = (label: string, key: keyof typeof form) => (
    <div className="space-y-1">
      <Label className="text-xs">{label}</Label>
      <Input
        type="number"
        value={form[key] as number}
        onChange={(e) => setForm({ ...form, [key]: parseInt(e.target.value) || 0 })}
      />
    </div>
  );

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-foreground">Players ({players.length})</h2>
        <Dialog open={dialog} onOpenChange={closeDialog}>
          <DialogTrigger asChild>
            <Button size="sm"><Plus className="w-4 h-4 mr-2" /> Add Player</Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto max-w-lg">
            <DialogHeader>
              <DialogTitle>{editing ? "Edit Player" : "New Player"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs">Player ID</Label>
                  <Input value={form.player_id} onChange={(e) => setForm({ ...form, player_id: e.target.value })} placeholder="USP001" />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Username</Label>
                  <Input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
                </div>
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Display Name</Label>
                <Input value={form.display_name} onChange={(e) => setForm({ ...form, display_name: e.target.value })} />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs">Role</Label>
                  <Input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Team</Label>
                  <Input value={form.team} onChange={(e) => setForm({ ...form, team: e.target.value })} />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Tier</Label>
                  <Select value={form.tier} onValueChange={(v) => setForm({ ...form, tier: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Bronze">Bronze</SelectItem>
                      <SelectItem value="Silver">Silver</SelectItem>
                      <SelectItem value="Gold">Gold</SelectItem>
                      <SelectItem value="Diamond">Diamond</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {numField("Kills", "kills")}
                {numField("Deaths", "deaths")}
                {numField("PvP Score", "pvp_score")}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {numField("Wins", "wins")}
                {numField("Losses", "losses")}
                {numField("Event Score", "event_score")}
              </div>
              <div className="grid grid-cols-1 gap-3">
                {numField("Lore Points", "lore_points")}
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Bio</Label>
                <Textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="min-h-[60px]" />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Profile Image URL</Label>
                <Input value={form.profile_image} onChange={(e) => setForm({ ...form, profile_image: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1"><Label className="text-xs">YouTube URL</Label><Input value={form.youtube_url} onChange={(e) => setForm({ ...form, youtube_url: e.target.value })} /></div>
                <div className="space-y-1"><Label className="text-xs">Twitch URL</Label><Input value={form.twitch_url} onChange={(e) => setForm({ ...form, twitch_url: e.target.value })} /></div>
                <div className="space-y-1"><Label className="text-xs">Twitter URL</Label><Input value={form.twitter_url} onChange={(e) => setForm({ ...form, twitter_url: e.target.value })} /></div>
                <div className="space-y-1"><Label className="text-xs">Instagram URL</Label><Input value={form.instagram_url} onChange={(e) => setForm({ ...form, instagram_url: e.target.value })} /></div>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Switch checked={form.is_creator} onCheckedChange={(v) => setForm({ ...form, is_creator: v })} />
                  <Label className="text-xs">Creator</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={form.is_online} onCheckedChange={(v) => setForm({ ...form, is_online: v })} />
                  <Label className="text-xs">Online</Label>
                </div>
              </div>
              <Button onClick={save} className="w-full">Save Player</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin" /></div>
      ) : (
        <div className="glass-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Player</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Team</TableHead>
                <TableHead>Tier</TableHead>
                <TableHead>K/D</TableHead>
                <TableHead>Creator</TableHead>
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {players.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {p.profile_image && (
                        <img src={p.profile_image} alt={p.display_name} className="w-7 h-7 rounded-full object-cover" />
                      )}
                      <div>
                        <div className="font-medium text-sm">{p.display_name}</div>
                        <div className="text-xs text-muted-foreground">{p.username}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{p.role}</TableCell>
                  <TableCell className="text-sm">{p.team || "—"}</TableCell>
                  <TableCell>
                    <span className="px-2 py-1 rounded text-xs font-bold bg-secondary/20 text-secondary">{p.tier}</span>
                  </TableCell>
                  <TableCell className="text-sm">{p.kills || 0}/{p.deaths || 0}</TableCell>
                  <TableCell className="text-sm">{p.is_creator ? "✓" : "—"}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(p)}><Pencil className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => deletePlayer(p.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {players.length === 0 && (
                <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground py-8">No players yet</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      )}
    </>
  );
}
