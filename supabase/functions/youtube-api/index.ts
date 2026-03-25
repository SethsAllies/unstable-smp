import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const youtubeApiKey = Deno.env.get('YOUTUBE_API_KEY');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Valid actions for this API
const validActions = ['getChannelInfo', 'getLatestVideos', 'getLiveStreams', 'getMoreVideos'];

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Parse JSON with error handling
    let body: { channelIds?: unknown; action?: unknown; maxResults?: number; page?: number };
    try {
      body = await req.json();
    } catch {
      console.error('Invalid JSON in request body');
      return new Response(
        JSON.stringify({ error: 'Invalid JSON in request body' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { channelIds, action } = body;

    // Validate action parameter
    if (!action || typeof action !== 'string') {
      console.error('Missing or invalid action parameter');
      return new Response(
        JSON.stringify({ error: 'Missing or invalid action parameter' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (!validActions.includes(action)) {
      console.error(`Invalid action: ${action}`);
      return new Response(
        JSON.stringify({ error: `Invalid action. Must be one of: ${validActions.join(', ')}` }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate channelIds parameter if provided
    if (channelIds !== undefined) {
      if (!Array.isArray(channelIds)) {
        console.error('channelIds must be an array');
        return new Response(
          JSON.stringify({ error: 'channelIds must be an array' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      if (channelIds.length > 50) {
        console.error(`Too many channelIds: ${channelIds.length}`);
        return new Response(
          JSON.stringify({ error: 'Maximum 50 channels allowed per request' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Validate each channel ID is a non-empty string with reasonable length
      const invalidChannelId = channelIds.find(
        (id) => typeof id !== 'string' || id.length === 0 || id.length > 100
      );
      if (invalidChannelId !== undefined) {
        console.error('Invalid channel ID format detected');
        return new Response(
          JSON.stringify({ error: 'Invalid channel ID format: each must be a non-empty string under 100 characters' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    }
    
    console.log(`YouTube API request - Action: ${action}, Channels: ${Array.isArray(channelIds) ? channelIds.length : 0}`);

    if (!youtubeApiKey) {
      console.error('YouTube API key not configured');
      return new Response(
        JSON.stringify({ error: 'Server configuration error' }),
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
          const handleResponse = await fetch(handleUrl);
          const handleData = await handleResponse.json();
          
          // Log API errors
          if (handleData.error) {
            console.error(`YouTube API error for ${creator.name}:`, JSON.stringify(handleData.error));
            continue;
          }
          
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
          const handleResponse = await fetch(handleUrl);
          const handleData = await handleResponse.json();
          
          if (handleData.items && handleData.items.length > 0) {
            const actualChannelId = handleData.items[0].id;
            
            const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${actualChannelId}&maxResults=2&order=date&type=video&key=${youtubeApiKey}`;
            
            const searchResponse = await fetch(searchUrl);
            const searchData = await searchResponse.json();
            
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
        }
      }

      // Get video statistics
      if (allVideos.length > 0) {
        const videoIds = allVideos.map(v => v.videoId).join(',');
        const statsUrl = `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${videoIds}&key=${youtubeApiKey}`;
        
        const statsResponse = await fetch(statsUrl);
        const statsData = await statsResponse.json();
        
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
          const handleResponse = await fetch(handleUrl);
          const handleData = await handleResponse.json();
          
          if (handleData.items && handleData.items.length > 0) {
            const actualChannelId = handleData.items[0].id;
            const channelSnippet = handleData.items[0].snippet;
            
            // Search for live broadcasts
            const liveUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${actualChannelId}&eventType=live&type=video&key=${youtubeApiKey}`;
            const liveResponse = await fetch(liveUrl);
            const liveData = await liveResponse.json();
            
            if (liveData.items && liveData.items.length > 0) {
              // Get live streaming details for viewer counts
              const liveVideoIds = liveData.items.map((item: any) => item.id.videoId).join(',');
              const liveDetailsUrl = `https://www.googleapis.com/youtube/v3/videos?part=liveStreamingDetails,statistics&id=${liveVideoIds}&key=${youtubeApiKey}`;
              const liveDetailsResponse = await fetch(liveDetailsUrl);
              const liveDetailsData = await liveDetailsResponse.json();
              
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
            const upcomingResponse = await fetch(upcomingUrl);
            const upcomingData = await upcomingResponse.json();
            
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
          const handleResponse = await fetch(handleUrl);
          const handleData = await handleResponse.json();
          
          if (handleData.items && handleData.items.length > 0) {
            const actualChannelId = handleData.items[0].id;
            
            // Use search with pagination
            const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${actualChannelId}&maxResults=${perCreator * page}&order=date&type=video&key=${youtubeApiKey}`;
            
            const searchResponse = await fetch(searchUrl);
            const searchData = await searchResponse.json();
            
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
        }
      }

      // Get video statistics
      if (allVideos.length > 0) {
        const videoIds = allVideos.map(v => v.videoId).join(',');
        const statsUrl = `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${videoIds}&key=${youtubeApiKey}`;
        const statsResponse = await fetch(statsUrl);
        const statsData = await statsResponse.json();
        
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
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in youtube-api function:', errorMessage);
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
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
