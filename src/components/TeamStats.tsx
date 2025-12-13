import { teams } from "@/data/mockData";

export function TeamStats() {
  const sortedTeams = [...teams].sort((a, b) => b.score - a.score);

  return (
    <div className="glass-card overflow-hidden">
      <div className="bg-secondary/80 p-4">
        <h2 className="font-pixel text-sm text-secondary-foreground text-center">🏰 TEAM STANDINGS</h2>
      </div>
      <div className="p-4 space-y-4">
        {sortedTeams.map((team, index) => (
          <div key={team.name} className="bg-muted/30 p-4 rounded-xl border border-border/50">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-3">
                <span className="font-pixel text-lg">
                  {index === 0 && "🥇"}
                  {index === 1 && "🥈"}
                  {index === 2 && "🥉"}
                </span>
                <span className="w-4 h-4 rounded" style={{ backgroundColor: team.color }} />
                <span className="font-pixel text-xs text-foreground">{team.name}</span>
              </div>
              <span className="font-pixel text-xs text-primary">{team.score} PTS</span>
            </div>
            <div className="h-3 bg-background/50 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${(team.score / sortedTeams[0].score) * 100}%`, backgroundColor: team.color }}
              />
            </div>
            <p className="font-retro text-lg text-muted-foreground mt-2">👥 {team.members} Members</p>
          </div>
        ))}
      </div>
    </div>
  );
}