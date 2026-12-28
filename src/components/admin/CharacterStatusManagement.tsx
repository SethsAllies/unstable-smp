import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { HeartPulse, Loader2, Pencil, Skull } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { useToast } from "@/hooks/use-toast";
import { useCharacterStatuses, useWikiArticles, useWikiPlayers } from "@/hooks/useWikiData";
import {
  WIKI_STATUS_KEY,
  characterStatusKey,
  formatWikiDate,
  parseCharacterStatuses,
  type CharacterLifeStatus,
  type WikiArticle,
} from "@/lib/wiki";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
} from "@/components/ui/dialog";

interface StatusForm {
  status: CharacterLifeStatus;
  diedAt: string;
  note: string;
}

function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

export function CharacterStatusManagement() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data: articles = [], isPending: loading } = useWikiArticles();
  const { data: players = [] } = useWikiPlayers();
  const { data: statuses = {} } = useCharacterStatuses();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<WikiArticle | null>(null);
  const [form, setForm] = useState<StatusForm>({ status: "alive", diedAt: todayIsoDate(), note: "" });

  const characterArticles = articles
    .filter((article) => article.category === "Character")
    .sort((a, b) => a.title.localeCompare(b.title));

  const openEdit = (article: WikiArticle) => {
    const current = statuses[characterStatusKey(article, players)];
    setEditing(article);
    setForm({
      status: current?.status ?? "alive",
      diedAt: current?.diedAt?.slice(0, 10) || todayIsoDate(),
      note: current?.note ?? "",
    });
    setDialogOpen(true);
  };

  const saveStatus = useMutation({
    mutationFn: async ({ article, values }: { article: WikiArticle; values: StatusForm }) => {
      const { data: currentRow, error: readError } = await supabase
        .from("site_content")
        .select("value")
        .eq("key", WIKI_STATUS_KEY)
        .maybeSingle();
      if (readError) throw readError;

      const next = { ...parseCharacterStatuses(currentRow?.value) };
      const key = characterStatusKey(article, players);
      if (values.status === "alive") {
        delete next[key];
      } else {
        next[key] = {
          status: "deceased",
          diedAt: values.diedAt || null,
          note: values.note.trim() || null,
          updatedAt: new Date().toISOString(),
        };
      }

      const { error: saveError } = await supabase
        .from("site_content")
        .upsert({ key: WIKI_STATUS_KEY, value: next as unknown as Json }, { onConflict: "key" });
      if (saveError) throw saveError;

      const { error: articleError } = await supabase
        .from("wiki_articles")
        .update({ last_updated: new Date().toISOString() })
        .eq("id", article.id);
      if (articleError) throw articleError;
    },
    onSuccess: async (_data, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["wiki-character-status"] }),
        queryClient.invalidateQueries({ queryKey: ["wiki-articles"] }),
      ]);
      toast({
        title:
          variables.values.status === "deceased"
            ? `${variables.article.title} marked as deceased`
            : `${variables.article.title} marked as alive`,
        description: "Their /wiki entry has been updated.",
      });
      setDialogOpen(false);
      setEditing(null);
    },
    onError: (error: Error) => {
      toast({ title: "Could not update character status", description: error.message, variant: "destructive" });
    },
  });

  const closeDialog = (open: boolean) => {
    setDialogOpen(open);
    if (!open) setEditing(null);
  };

  return (
    <section aria-labelledby="character-status-title" className="space-y-4">
      <div>
        <h2 id="character-status-title" className="text-lg font-bold text-foreground">Character Status</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          When a character dies, mark them as deceased. Their wiki entry immediately shows a Deceased badge, the date
          they died, and a fresh last-updated date on the wiki page.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Character</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Died</TableHead>
                <TableHead>Note</TableHead>
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {characterArticles.map((article) => {
                const entry = statuses[characterStatusKey(article, players)];
                const isDeceased = entry?.status === "deceased";
                return (
                  <TableRow key={article.id}>
                    <TableCell className="font-medium">{article.title}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] tracking-wider ${
                          isDeceased ? "bg-destructive/15 text-destructive" : "bg-primary/10 text-primary"
                        }`}
                      >
                        {isDeceased ? (
                          <Skull className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <HeartPulse className="h-3 w-3" aria-hidden="true" />
                        )}
                        {isDeceased ? "DECEASED" : "ALIVE"}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {isDeceased && entry?.diedAt ? formatWikiDate(entry.diedAt) : "—"}
                    </TableCell>
                    <TableCell className="max-w-[220px] truncate text-sm text-muted-foreground">
                      {isDeceased && entry?.note ? entry.note : "—"}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => openEdit(article)} aria-label={`Edit status for ${article.title}`}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
              {characterArticles.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="py-8 text-center text-muted-foreground">
                    No character wiki entries yet. Add a Character article above to track their status.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={closeDialog}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? `Update status: ${editing.title}` : "Update character status"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="character-status">Status</Label>
              <Select
                value={form.status}
                onValueChange={(value: CharacterLifeStatus) => setForm({ ...form, status: value })}
              >
                <SelectTrigger id="character-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="alive">Alive</SelectItem>
                  <SelectItem value="deceased">Deceased</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {form.status === "deceased" && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="character-died-at">Date of death</Label>
                  <Input
                    id="character-died-at"
                    type="date"
                    value={form.diedAt}
                    onChange={(event) => setForm({ ...form, diedAt: event.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="character-note">Note (optional)</Label>
                  <Textarea
                    id="character-note"
                    value={form.note}
                    onChange={(event) => setForm({ ...form, note: event.target.value })}
                    placeholder="Short context shown on their wiki entry, e.g. how they died."
                  />
                </div>
              </>
            )}
            <Button onClick={() => editing && saveStatus.mutate({ article: editing, values: form })} disabled={saveStatus.isPending} className="w-full">
              {saveStatus.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Save status
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
