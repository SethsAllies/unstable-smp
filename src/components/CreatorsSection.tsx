import { useEffect, useMemo } from "react";
import { CreatorCard } from "@/components/CreatorCard";
import { useCreators, useDashboardCreator, useUpdatePlayerFromYouTube } from "@/hooks/usePlayers";
import { useYouTubeChannels } from "@/hooks/useYouTubeData";

export function CreatorsSection() {
  const { data: creators, isLoading: creatorsLoading } = useCreators();
  const { data: dashboardCreator } = useDashboardCreator();
  const updatePlayer = useUpdatePlayerFromYouTube();

  // Get YouTube channel IDs for creators
  const channelIds = useMemo(() => {
    return creators
      ?.filter(c => c.youtube_channel_id)
      .map(c => c.youtube_channel_id as string) || [];
  }, [creators]);

  const { data: youtubeChannels } = useYouTubeChannels(channelIds);

  // Update creator profile images from YouTube
  useEffect(() => {
    if (youtubeChannels && creators) {
      youtubeChannels.forEach(channel => {
        const creator = creators.find(c => c.youtube_channel_id === channel.channelId);
        if (creator && (creator.profile_image !== channel.profileImage || creator.subscriber_count !== channel.subscriberCount)) {
          updatePlayer.mutate({
            playerId: creator.player_id,
            profileImage: channel.profileImage,
            subscriberCount: channel.subscriberCount,
          });
        }
      });
    }
  }, [youtubeChannels, creators]);

  if (creatorsLoading) {
    return (
      <section id="creators" className="mb-12">
        <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-lg">🎬</span>
          OFFICIAL CREATORS
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="glass-card p-6 animate-pulse">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-muted" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded w-20" />
                  <div className="h-3 bg-muted rounded w-16" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Get YouTube profile image for a creator
  const getCreatorImage = (creator: typeof creators[0]) => {
    if (!creator) return "";
    const ytChannel = youtubeChannels?.find(c => c.channelId === creator.youtube_channel_id);
    return ytChannel?.profileImage || creator.profile_image || "";
  };

  const getSubscriberCount = (creator: typeof creators[0]) => {
    if (!creator) return "";
    const ytChannel = youtubeChannels?.find(c => c.channelId === creator.youtube_channel_id);
    return ytChannel?.subscriberCount || creator.subscriber_count || "";
  };

  return (
    <section id="creators" className="mb-12">
      <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
        <span className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-lg">🎬</span>
        OFFICIAL CREATORS
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {creators?.map((creator) => (
          <CreatorCard
            key={creator.player_id}
            name={creator.display_name}
            username={creator.username}
            avatar={getCreatorImage(creator)}
            youtube={creator.youtube_url || undefined}
            twitter={creator.twitter_url || undefined}
            instagram={creator.instagram_url || undefined}
            subscribers={getSubscriberCount(creator)}
            role={creator.role || "Content Creator"}
          />
        ))}
      </div>

      {/* Dashboard Creator Section */}
      {dashboardCreator && (
        <>
          <h2 className="text-xl font-bold text-foreground mt-12 mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-lg">🛠️</span>
            DASHBOARD CREATOR
          </h2>
          <div className="max-w-xs">
            <CreatorCard
              name={dashboardCreator.display_name}
              username={dashboardCreator.username}
              avatar={dashboardCreator.profile_image || "https://pbs.twimg.com/profile_images/1876353316588642304/bXr_pBJd_400x400.jpg"}
              twitter={dashboardCreator.twitter_url || undefined}
              instagram={dashboardCreator.instagram_url || undefined}
              subscribers="Community"
              role={dashboardCreator.role || "Dashboard Creator"}
            />
          </div>
        </>
      )}
    </section>
  );
}
