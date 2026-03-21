import { useState, useEffect, useCallback, useRef } from 'react';
import { Radio, ExternalLink, Clock, Users } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { formatDistanceToNow } from 'date-fns';

interface LiveStream {
  videoId: string;
  title: string;
  thumbnail: string;
  thumbnailFallback?: string;
  channelId: string;
  channelName: string;
  creatorName: string;
  profileImage: string;
  description: string;
  isLive: boolean;
  isUpcoming?: boolean;
  startedAt?: string;
  scheduledStart?: string;
  concurrentViewers?: string;
}

const REFRESH_INTERVAL_MS = 60 * 1000; // Check every minute for live streams

function formatViewerCount(count: string): string {
  const num = parseInt(count);
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return count;
}

export function LiveStreamsSection() {
  const [streams, setStreams] = useState<LiveStream[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchLiveStreams = useCallback(async () => {
    try {
      const { data, error: fetchError } = await supabase.functions.invoke('youtube-api', {
        body: { action: 'getLiveStreams' },
      });

      if (fetchError) throw new Error(fetchError.message);

      if (data?.streams) {
        setStreams(data.streams);
      }
      setError(null);
    } catch (err) {
      console.error('Error fetching live streams:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch live streams');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveStreams();

    // Check for live streams every minute
    intervalRef.current = setInterval(fetchLiveStreams, REFRESH_INTERVAL_MS);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [fetchLiveStreams]);

  const liveNow = streams.filter(s => s.isLive);
  const upcoming = streams.filter(s => s.isUpcoming);

  // Don't render if no streams and not loading
  if (!loading && streams.length === 0) {
    return (
      <section className="mb-12">
        <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-destructive/20 flex items-center justify-center">
            <Radio className="w-4 h-4 text-destructive" />
          </span>
          LIVE STREAMS
        </h2>
        <div className="glass-card p-8 text-center">
          <Radio className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground">No creators are currently live</p>
          <p className="text-sm text-muted-foreground/70 mt-1">Check back later for live content</p>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-destructive/20 flex items-center justify-center">
          <Radio className="w-4 h-4 text-destructive" />
        </span>
        LIVE STREAMS
        {liveNow.length > 0 && (
          <span className="flex items-center gap-2 text-sm font-normal">
            <span className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
            <span className="text-destructive">{liveNow.length} LIVE NOW</span>
          </span>
        )}
      </h2>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card overflow-hidden animate-pulse">
              <div className="aspect-video bg-muted" />
              <div className="p-4">
                <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                <div className="h-3 bg-muted rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <p className="text-destructive text-sm">{error}</p>
      ) : (
        <div className="space-y-6">
          {/* Live Now */}
          {liveNow.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-destructive mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
                HAPPENING NOW
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {liveNow.map((stream) => (
                  <LiveStreamCard key={stream.videoId} stream={stream} />
                ))}
              </div>
            </div>
          )}

          {/* Upcoming */}
          {upcoming.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-muted-foreground mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                SCHEDULED STREAMS
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {upcoming.map((stream) => (
                  <LiveStreamCard key={stream.videoId} stream={stream} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function LiveStreamCard({ stream }: { stream: LiveStream }) {
  const [imgError, setImgError] = useState(false);

  const handleClick = () => {
    window.open(`https://youtube.com/watch?v=${stream.videoId}`, '_blank');
  };

  return (
    <div
      onClick={handleClick}
      className="glass-card-hover overflow-hidden cursor-pointer group"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video">
        <img
          src={imgError ? stream.thumbnailFallback : stream.thumbnail}
          alt={stream.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={() => setImgError(true)}
        />
        
        {/* Live Badge */}
        {stream.isLive ? (
          <div className="absolute top-2 left-2 flex items-center gap-1.5 px-2 py-1 bg-destructive text-destructive-foreground rounded-md text-xs font-bold">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            LIVE
          </div>
        ) : (
          <div className="absolute top-2 left-2 flex items-center gap-1.5 px-2 py-1 bg-muted/90 text-foreground rounded-md text-xs font-bold">
            <Clock className="w-3 h-3" />
            UPCOMING
          </div>
        )}

        {/* Watch Button Overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="flex items-center gap-2 px-4 py-2 bg-destructive text-destructive-foreground rounded-lg font-semibold">
            <ExternalLink className="w-4 h-4" />
            {stream.isLive ? 'Watch Live' : 'Set Reminder'}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start gap-3">
          <img
            src={stream.profileImage}
            alt={stream.creatorName}
            className="w-10 h-10 rounded-full flex-shrink-0 ring-2 ring-destructive/50"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
              {stream.title}
            </h4>
            <p className="text-sm text-muted-foreground mt-1">
              {stream.creatorName}
            </p>
            {stream.isLive && (
              <div className="flex items-center gap-2 mt-1">
                {stream.concurrentViewers && (
                  <span className="text-xs text-destructive flex items-center gap-1 font-medium">
                    <Users className="w-3 h-3" />
                    {formatViewerCount(stream.concurrentViewers)} watching
                  </span>
                )}
                {stream.startedAt && (
                  <span className="text-xs text-muted-foreground">
                    • Started {formatDistanceToNow(new Date(stream.startedAt), { addSuffix: true })}
                  </span>
                )}
              </div>
            )}
            {stream.isUpcoming && stream.scheduledStart && (
              <p className="text-xs text-muted-foreground mt-1">
                Scheduled for {new Date(stream.scheduledStart).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
