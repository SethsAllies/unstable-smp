import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

export async function invokeYouTube(body: Record<string, unknown>) {
  const { data, error } = await supabase.functions.invoke('youtube-api', { body });
  if (error) {
    if (error instanceof FunctionsHttpError) {
      let details: { error?: string } = {};
      try {
        details = await error.context.json();
      } catch { /* Fall back for gateway or non-JSON errors. */ }
      throw new Error(details.error || 'YouTube data is unavailable. Please try again later.');
    }
    throw new Error('Unable to connect to YouTube data. Please try again later.');
  }
  if (data?.error) throw new Error(data.error);
  return data;
}