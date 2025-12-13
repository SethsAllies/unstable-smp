import { teams } from "@/data/mockData";

export function TeamStats() {
  const sortedTeams = [...teams].sort((a, b) => b.score - a.score);

  return (
    <div className="bg-card pixel-border pixel-shadow">
      {/* Header */}
      <div className="bg-secondary p-3">
        <h2 className="font-pixel text-sm text-secondary-foreground text-center">
          🏰 TEAM STANDINGS 🏰
        </h2>
      </div>

      {/* Teams */}
      <div className="p-4 space-y-4">
        {sortedTeams.map((team, index) => (
          <div key={team.name} className="bg-muted p-3 pixel-border">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-3">
                <span className="font-pixel text-lg">
                  {index === 0 && "🥇"}
                  {index === 1 && "🥈"}
                  {index === 2 && "🥉"}
                </span>
                <span
                  className="w-4 h-4"
                  style={{ backgroundColor: team.color }}
                />
                <span className="font-pixel text-xs text-foreground">
                  {team.name}
                </span>
              </div>
              <span className="font-pixel text-xs text-primary">
                {team.score} PTS
              </span>
            </div>

            {/* Progress Bar */}
            <div className="h-4 bg-background pixel-border">
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${(team.score / sortedTeams[0].score) * 100}%`,
                  backgroundColor: team.color,
                }}
              />
            </div>

            <p className="font-retro text-lg text-muted-foreground mt-2">
              👥 {team.members} Members
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
