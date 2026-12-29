import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { BarChart3, LogIn, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface PollOption {
  id: string;
  label: string;
  sort_order: number;
  vote_count: number;
}

interface Poll {
  id: string;
  question: string;
  description: string | null;
  poll_type: string;
  is_active: boolean;
  ends_at: string | null;
  options: PollOption[];
  userVoteOptionId: string | null;
  totalVotes: number;
}

export function CommunityPolls() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState<string | null>(null);

  useEffect(() => {
    fetchPolls();
  }, [user]);

  const fetchPolls = async () => {
    setLoading(true);
    // Fetch active polls
    const { data: pollsData } = await supabase
      .from("polls")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(3);

    if (!pollsData || pollsData.length === 0) {
      setPolls([]);
      setLoading(false);
      return;
    }

    const pollIds = pollsData.map((p: any) => p.id);

    // Fetch options
    const { data: optionsData } = await supabase
      .from("poll_options")
      .select("*")
      .in("poll_id", pollIds)
      .order("sort_order", { ascending: true });

    // Fetch all votes for counts
    const { data: votesData } = await supabase
      .from("poll_votes")
      .select("poll_id, option_id, user_id")
      .in("poll_id", pollIds);

    const enriched: Poll[] = pollsData.map((poll: any) => {
      const opts = (optionsData || []).filter((o: any) => o.poll_id === poll.id);
      const votes = (votesData || []).filter((v: any) => v.poll_id === poll.id);
      const userVote = user ? votes.find((v: any) => v.user_id === user.id) : null;

      return {
        ...poll,
        options: opts.map((o: any) => ({
          ...o,
          vote_count: votes.filter((v: any) => v.option_id === o.id).length,
        })),
        userVoteOptionId: userVote?.option_id || null,
        totalVotes: votes.length,
      };
    });

    setPolls(enriched);
    setLoading(false);
  };

  const handleVote = async (pollId: string, optionId: string) => {
    if (!user) return;
    setVoting(optionId);

    const { error } = await supabase.from("poll_votes").insert({
      poll_id: pollId,
      option_id: optionId,
      user_id: user.id,
    });

    if (error) {
      if (error.code === "23505") {
        toast({ title: "Already voted", description: "You can only vote once per poll.", variant: "destructive" });
      } else {
        toast({ title: "Error", description: error.message, variant: "destructive" });
      }
    } else {
      toast({ title: "Vote recorded! 🗳️" });
    }

    setVoting(null);
    fetchPolls();
  };

  if (loading) {
    return (
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <BarChart3 className="w-6 h-6 text-secondary" />
          <h2 className="text-xl font-bold text-foreground">COMMUNITY POLLS</h2>
        </div>
        <div className="flex justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      </section>
    );
  }

  if (polls.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <BarChart3 className="w-6 h-6 text-secondary" />
        <h2 className="text-xl font-bold text-foreground">COMMUNITY POLLS</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {polls.map((poll) => (
          <div key={poll.id} className="glass-card p-5">
            <div className="flex items-start justify-between mb-1">
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-secondary/20 text-secondary">
                {poll.poll_type.replace("_", " ")}
              </span>
              <span className="text-xs text-muted-foreground">{poll.totalVotes} votes</span>
            </div>
            <h3 className="font-bold text-foreground text-sm mt-2 mb-3">{poll.question}</h3>
            {poll.description && (
              <p className="text-xs text-muted-foreground mb-3">{poll.description}</p>
            )}

            <div className="space-y-2">
              {poll.options.map((option) => {
                const pct = poll.totalVotes > 0 ? Math.round((option.vote_count / poll.totalVotes) * 100) : 0;
                const hasVoted = !!poll.userVoteOptionId;
                const isMyVote = poll.userVoteOptionId === option.id;

                return (
                  <button
                    key={option.id}
                    disabled={!user || hasVoted || voting === option.id}
                    onClick={() => handleVote(poll.id, option.id)}
                    className={`w-full text-left relative overflow-hidden rounded-lg border transition-all ${
                      isMyVote
                        ? "border-primary bg-primary/10"
                        : hasVoted
                        ? "border-border/50 bg-muted/30"
                        : "border-border/50 hover:border-primary/50 bg-muted/20 hover:bg-muted/40"
                    } p-3`}
                  >
                    {/* Progress bar */}
                    {hasVoted && (
                      <div
                        className="absolute inset-y-0 left-0 bg-primary/10 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    )}
                    <div className="relative flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {isMyVote && <Check className="w-3.5 h-3.5 text-primary" />}
                        <span className="text-sm text-foreground">{option.label}</span>
                      </div>
                      {hasVoted && (
                        <span className="text-xs font-bold text-muted-foreground">{pct}%</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {!user && (
              <Link to="/login">
                <Button variant="outline" size="sm" className="w-full mt-3 gap-2">
                  <LogIn className="w-3.5 h-3.5" /> Sign in to vote
                </Button>
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
