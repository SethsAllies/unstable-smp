import { useState, useEffect } from "react";
import { Users, MessageCircle, ExternalLink, Loader2 } from "lucide-react";

interface DiscordWidgetData {
  id: string;
  name: string;
  instant_invite: string;
  presence_count: number;
  members: Array<{
    id: string;
    username: string;
    avatar_url: string;
    status: string;
  }>;
}

// Discord server ID for Unstable Events
const DISCORD_SERVER_ID = "1119885301872070706"; // Lovable community - replace with actual Unstable Events ID if different

export function DiscordWidget() {
  const [data, setData] = useState<DiscordWidgetData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchDiscordData() {
      try {
        // Discord widget API
        const response = await fetch(
          `https://discord.com/api/guilds/${DISCORD_SERVER_ID}/widget.json`
        );
        if (response.ok) {
          const widgetData = await response.json();
          setData(widgetData);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Failed to fetch Discord widget:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchDiscordData();
    
    // Refresh every 60 seconds
    const interval = setInterval(fetchDiscordData, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
          <div className="w-8 h-8 bg-[#5865F2] rounded-lg flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-white" />
          </div>
          Discord Community
        </h3>
        <a
          href="https://discord.gg/unstableevents"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-primary hover:underline flex items-center gap-1"
        >
          Join <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        </div>
      ) : error ? (
        <div className="text-center py-4">
          <div className="flex items-center justify-center gap-2 text-primary mb-3">
            <Users className="w-6 h-6" />
            <span className="text-2xl font-bold">100K+</span>
          </div>
          <p className="text-sm text-muted-foreground mb-4">Community Members</p>
          <a
            href="https://discord.gg/unstableevents"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-lg transition-colors font-medium"
          >
            Join Discord
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      ) : data ? (
        <div>
          <div className="flex items-center gap-3 mb-4 p-3 bg-muted/30 rounded-lg">
            <div className="relative">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">{data.presence_count.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Online Now</p>
            </div>
          </div>

          {/* Online Members Preview */}
          {data.members && data.members.length > 0 && (
            <div className="space-y-2 mb-4">
              <p className="text-xs text-muted-foreground">Active Members</p>
              <div className="flex -space-x-2">
                {data.members.slice(0, 8).map((member) => (
                  <img
                    key={member.id}
                    src={member.avatar_url}
                    alt={member.username}
                    className="w-8 h-8 rounded-full border-2 border-background"
                    title={member.username}
                  />
                ))}
                {data.members.length > 8 && (
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center border-2 border-background text-xs text-muted-foreground">
                    +{data.members.length - 8}
                  </div>
                )}
              </div>
            </div>
          )}

          <a
            href={data.instant_invite || "https://discord.gg/unstableevents"}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-lg transition-colors font-medium"
          >
            Join {data.name}
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      ) : null}
    </div>
  );
}