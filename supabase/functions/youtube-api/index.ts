import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const youtubeApiKey = Deno.env.get('YOUTUBE_API_KEY');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { channelIds, action } = await req.json();
    
    console.log(`YouTube API request - Action: ${action}, Channels: ${channelIds?.length || 0}`);

    if (!youtubeApiKey) {
      console.error('YouTube API key not configured');
      throw new Error('YouTube API key not configured');
    }

    if (action === 'getChannelInfo' && channelIds?.length > 0) {
      // Fetch channel info for multiple channels
      const channelIdsStr = channelIds.join(',');
      const url = `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${channelIdsStr}&key=${youtubeApiKey}`;
      
      console.log(`Fetching channel info for: ${channelIdsStr}`);
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.error) {
        console.error('YouTube API error:', data.error);
        throw new Error(data.error.message);
      }

      const channels = data.items?.map((item: any) => ({
        channelId: item.id,
        title: item.snippet.title,
        description: item.snippet.description,
        profileImage: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.default?.url,
        subscriberCount: formatSubscriberCount(item.statistics.subscriberCount),
        subscriberCountRaw: item.statistics.subscriberCount,
        viewCount: item.statistics.viewCount,
        videoCount: item.statistics.videoCount,
      })) || [];

      console.log(`Successfully fetched ${channels.length} channels`);

      return new Response(JSON.stringify({ channels }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'getLatestVideos' && channelIds?.length > 0) {
      // Fetch latest videos from channels
      const allVideos: any[] = [];
      
      for (const channelId of channelIds) {
        const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&maxResults=3&order=date&type=video&key=${youtubeApiKey}`;
        
        const searchResponse = await fetch(searchUrl);
        const searchData = await searchResponse.json();
        
        if (searchData.items) {
          const videos = searchData.items.map((item: any) => ({
            videoId: item.id.videoId,
            title: item.snippet.title,
            thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url,
            channelId: item.snippet.channelId,
            channelName: item.snippet.channelTitle,
            publishedAt: item.snippet.publishedAt,
            description: item.snippet.description,
          }));
          allVideos.push(...videos);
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

      console.log(`Successfully fetched ${allVideos.length} videos`);

      return new Response(JSON.stringify({ videos: allVideos.slice(0, 10) }), {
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
