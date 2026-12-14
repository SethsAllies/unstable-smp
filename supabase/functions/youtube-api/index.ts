import { corsHeaders } from "npm:@supabase/supabase-js@2.120.0/cors";
import { z } from "npm:zod@3.25.76";
import { requestYouTube, YouTubeApiError } from "./request.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const youtubeApiKey = Deno.env.get('YOUTUBE_API_KEY');

const requestSchema = z.object({
  action: z.enum(['getChannelInfo', 'getLatestVideos', 'getLiveStreams', 'getMoreVideos']),
  channelIds: z.array(z.string().min(1).max(100)).max(50).optional(),
  maxResults: z.number().int().min(1).max(50).optional(),
  page: z.number().int().min(1).max(10).optional(),
}).refine(value => value.action === 'getLiveStreams' || !!value.channelIds?.length, {
  message: 'channelIds are required for this action', path: ['channelIds'],
});

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    let rawBody;
    try {
      rawBody = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON in request body' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const parsed = requestSchema.safeParse(rawBody);
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: 'Invalid YouTube request', fields: parsed.error.flatten() }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const body = parsed.data;
    const { channelIds, action } = body;

    console.log(`YouTube API request - Action: ${action}, Channels: ${Array.isArray(channelIds) ? channelIds.length : 0}`);

    if (!youtubeApiKey) {
      console.error('YouTube API key not configured');
      return new Response(
        JSON.stringify({ error: 'YouTube is not configured. The site owner needs to add the YouTube API key.', code: 'YOUTUBE_NOT_CONFIGURED' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'getChannelInfo' && Array.isArray(channelIds) && channelIds.length > 0) {
      const allChannels: any[] = [];
      
      // YouTube handles for all creators - use these directly for reliable fetching
      const creatorHandles = [
        { handle: 'Spokeishere', name: 'Spoke' },
        { handle: 'ParrotX2', name: 'Parrot' },
        { handle: 'wemmbumc', name: 'Wemmbu' },
        { handle: 'FlameFragsMC', name: 'FlameFrags' },
        { handle: 'sethsallies', name: 'Seth' },
      ];

      // Fetch all channels by handle for guaranteed accuracy
      for (const creator of creatorHandles) {
        const handleUrl = `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&forHandle=${creator.handle}&key=${youtubeApiKey}`;
        console.log(`Fetching ${creator.name} via handle @${creator.handle}`);
        
        try {
          const handleData = await requestYouTube(handleUrl);
          
          if (handleData.items && handleData.items.length > 0) {
            const item = handleData.items[0];
            allChannels.push({
              channelId: item.id,
              title: item.snippet.title,
              customTitle: creator.name, // Our known name for matching
              description: item.snippet.description,
              profileImage: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url || item.snippet.thumbnails?.default?.url,
              subscriberCount: formatSubscriberCount(item.statistics.subscriberCount),
              subscriberCountRaw: item.statistics.subscriberCount,
              viewCount: item.statistics.viewCount,
              videoCount: item.statistics.videoCount,
            });
            console.log(`Successfully fetched ${item.snippet.title} (${item.id})`);
          } else {
            console.warn(`No channel found for ${creator.name} (@${creator.handle})`);
          }
        } catch (e) {
          console.error(`Failed to fetch ${creator.name}:`, e);
          throw e;
        }
      }

      console.log(`Successfully fetched ${allChannels.length} channels total`);

      return new Response(JSON.stringify({ channels: allChannels }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'getLatestVideos' && Array.isArray(channelIds) && channelIds.length > 0) {
      // Fetch latest videos from all creators by handle for reliability
      const allVideos: any[] = [];
      
      const creatorHandles = [
        { handle: 'Spokeishere', name: 'Spoke' },
        { handle: 'ParrotX2', name: 'Parrot' },
        { handle: 'wemmbumc', name: 'Wemmbu' },
        { handle: 'FlameFragsMC', name: 'FlameFrags' },
        { handle: 'sethsallies', name: 'Seth' },
      ];
      
      for (const creator of creatorHandles) {
        // First get actual channel ID from handle
        const handleUrl = `https://www.googleapis.com/youtube/v3/channels?part=snippet&forHandle=${creator.handle}&key=${youtubeApiKey}`;
        
        try {
          const handleData = await requestYouTube(handleUrl);
          
          if (handleData.items && handleData.items.length > 0) {
            const actualChannelId = handleData.items[0].id;
            
            const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${actualChannelId}&maxResults=2&order=date&type=video&key=${youtubeApiKey}`;
            
            const searchData = await requestYouTube(searchUrl);
            
            if (searchData.items) {
              const videos = searchData.items.map((item: any) => ({
                videoId: item.id.videoId,
                title: item.snippet.title,
                // Use maxresdefault for highest quality thumbnails
                thumbnail: `https://i.ytimg.com/vi/${item.id.videoId}/maxresdefault.jpg`,
                thumbnailFallback: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url,
                channelId: item.snippet.channelId,
                channelName: item.snippet.channelTitle,
                publishedAt: item.snippet.publishedAt,
                description: item.snippet.description,
              }));
              allVideos.push(...videos);
              console.log(`Fetched ${videos.length} videos from ${creator.name}`);
            }
          }
        } catch (e) {
          console.error(`Failed to fetch videos for ${creator.name}:`, e);
          throw e;
        }
      }

      // Get video statistics
      if (allVideos.length > 0) {
        const videoIds = allVideos.map(v => v.videoId).join(',');
        const statsUrl = `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${videoIds}&key=${youtubeApiKey}`;
        
        const statsData = await requestYouTube(statsUrl);
        
        statsData.items?.forEach((item: any) => {
          const video = allVideos.find(v => v.videoId === item.id);
          if (video) {
            video.viewCount = formatViewCount(item.statistics.viewCount);
            video.viewCountRaw = item.statistics.viewCount;
            video.likeCount = item.statistics.likeCount;
          }
        });
      }

      // Sort by publish date
      allVideos.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

      console.log(`Successfully fetched ${allVideos.length} videos total`);

      return new Response(JSON.stringify({ videos: allVideos.slice(0, 10) }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'getLiveStreams') {
      // Check for live streams from all creators
      const liveStreams: any[] = [];
      
      const creatorHandles = [
        { handle: 'Spokeishere', name: 'Spoke' },
        { handle: 'ParrotX2', name: 'Parrot' },
        { handle: 'wemmbumc', name: 'Wemmbu' },
        { handle: 'FlameFragsMC', name: 'FlameFrags' },
        { handle: 'sethsallies', name: 'Seth' },
      ];
      
      for (const creator of creatorHandles) {
        try {
          // Get channel ID from handle
          const handleUrl = `https://www.googleapis.com/youtube/v3/channels?part=snippet&forHandle=${creator.handle}&key=${youtubeApiKey}`;
          const handleData = await requestYouTube(handleUrl);
          
          if (handleData.items && handleData.items.length > 0) {
            const actualChannelId = handleData.items[0].id;
            const channelSnippet = handleData.items[0].snippet;
            
            // Search for live broadcasts
            const liveUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${actualChannelId}&eventType=live&type=video&key=${youtubeApiKey}`;
            const liveData = await requestYouTube(liveUrl);
            
            if (liveData.items && liveData.items.length > 0) {
              // Get live streaming details for viewer counts
              const liveVideoIds = liveData.items.map((item: any) => item.id.videoId).join(',');
              const liveDetailsUrl = `https://www.googleapis.com/youtube/v3/videos?part=liveStreamingDetails,statistics&id=${liveVideoIds}&key=${youtubeApiKey}`;
              const liveDetailsData = await requestYouTube(liveDetailsUrl);
              
              const viewerCounts: Record<string, string> = {};
              liveDetailsData.items?.forEach((item: any) => {
                if (item.liveStreamingDetails?.concurrentViewers) {
                  viewerCounts[item.id] = item.liveStreamingDetails.concurrentViewers;
                }
              });
              
              for (const item of liveData.items) {
                const viewerCount = viewerCounts[item.id.videoId];
                liveStreams.push({
                  videoId: item.id.videoId,
                  title: item.snippet.title,
                  thumbnail: `https://i.ytimg.com/vi/${item.id.videoId}/maxresdefault.jpg`,
                  thumbnailFallback: item.snippet.thumbnails?.high?.url,
                  channelId: actualChannelId,
                  channelName: channelSnippet.title,
                  creatorName: creator.name,
                  profileImage: channelSnippet.thumbnails?.high?.url || channelSnippet.thumbnails?.default?.url,
                  description: item.snippet.description,
                  isLive: true,
                  startedAt: item.snippet.publishedAt,
                  concurrentViewers: viewerCount || null,
                });
                console.log(`Found live stream from ${creator.name}: ${item.snippet.title} (${viewerCount || 'unknown'} viewers)`);
              }
            }
            
            // Also check for upcoming streams
            const upcomingUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${actualChannelId}&eventType=upcoming&type=video&key=${youtubeApiKey}`;
            const upcomingData = await requestYouTube(upcomingUrl);
            
            if (upcomingData.items && upcomingData.items.length > 0) {
              for (const item of upcomingData.items) {
                liveStreams.push({
                  videoId: item.id.videoId,
                  title: item.snippet.title,
                  thumbnail: `https://i.ytimg.com/vi/${item.id.videoId}/maxresdefault.jpg`,
                  thumbnailFallback: item.snippet.thumbnails?.high?.url,
                  channelId: actualChannelId,
                  channelName: channelSnippet.title,
                  creatorName: creator.name,
                  profileImage: channelSnippet.thumbnails?.high?.url || channelSnippet.thumbnails?.default?.url,
                  description: item.snippet.description,
                  isLive: false,
                  isUpcoming: true,
                  scheduledStart: item.snippet.publishedAt,
                });
                console.log(`Found upcoming stream from ${creator.name}: ${item.snippet.title}`);
              }
            }
          }
        } catch (e) {
          console.error(`Failed to check live streams for ${creator.name}:`, e);
          throw e;
        }
      }

      console.log(`Found ${liveStreams.length} live/upcoming streams`);

      return new Response(JSON.stringify({ streams: liveStreams }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'getMoreVideos' && Array.isArray(channelIds) && channelIds.length > 0) {
      const maxResults = body.maxResults || 10;
      const page = body.page || 1;
      const allVideos: any[] = [];
      
      const creatorHandles = [
        { handle: 'Spokeishere', name: 'Spoke' },
        { handle: 'ParrotX2', name: 'Parrot' },
        { handle: 'wemmbumc', name: 'Wemmbu' },
        { handle: 'FlameFragsMC', name: 'FlameFrags' },
        { handle: 'sethsallies', name: 'Seth' },
      ];
      
      const perCreator = Math.ceil(maxResults / creatorHandles.length) + 2;
      
      for (const creator of creatorHandles) {
        try {
          const handleUrl = `https://www.googleapis.com/youtube/v3/channels?part=snippet&forHandle=${creator.handle}&key=${youtubeApiKey}`;
          const handleData = await requestYouTube(handleUrl);
          
          if (handleData.items && handleData.items.length > 0) {
            const actualChannelId = handleData.items[0].id;
            
            // Use search with pagination
            const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${actualChannelId}&maxResults=${Math.min(50, perCreator * page + 2)}&order=date&type=video&key=${youtubeApiKey}`;
            
            const searchData = await requestYouTube(searchUrl);
            
            if (searchData.items) {
              // Skip the first 2 (already shown as latest)
              const skip = 2 + (page - 1) * perCreator;
              const items = searchData.items.slice(skip, skip + perCreator);
              
              const videos = items.map((item: any) => ({
                videoId: item.id.videoId,
                title: item.snippet.title,
                thumbnail: `https://i.ytimg.com/vi/${item.id.videoId}/maxresdefault.jpg`,
                thumbnailFallback: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url,
                channelId: item.snippet.channelId,
                channelName: item.snippet.channelTitle,
                publishedAt: item.snippet.publishedAt,
                description: item.snippet.description,
              }));
              allVideos.push(...videos);
            }
          }
        } catch (e) {
          console.error(`Failed to fetch more videos for ${creator.name}:`, e);
          throw e;
        }
      }

      // Get video statistics
      if (allVideos.length > 0) {
        const videoIds = allVideos.map(v => v.videoId).join(',');
        const statsUrl = `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${videoIds}&key=${youtubeApiKey}`;
        const statsData = await requestYouTube(statsUrl);
        
        statsData.items?.forEach((item: any) => {
          const video = allVideos.find(v => v.videoId === item.id);
          if (video) {
            video.viewCount = formatViewCount(item.statistics.viewCount);
            video.viewCountRaw = item.statistics.viewCount;
            video.likeCount = item.statistics.likeCount;
          }
        });
      }

      allVideos.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

      return new Response(JSON.stringify({ videos: allVideos }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Invalid action or missing parameters' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error: unknown) {
    const apiError = error instanceof YouTubeApiError ? error :
      new YouTubeApiError(500, 'YOUTUBE_INTERNAL_ERROR', 'YouTube data could not be loaded. Please try again later.');
    console.error('YouTube request failed:', apiError.reason);
    return new Response(JSON.stringify({ error: apiError.message, code: apiError.reason }), {
      status: apiError.status,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

function formatSubscriberCount(count: string): string {
  const num = parseInt(count);
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(0)}K`;
  }
  return count;
}

function formatViewCount(count: string): string {
  const num = parseInt(count);
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M views`;
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(0)}K views`;
  }
  return `${count} views`;
}
