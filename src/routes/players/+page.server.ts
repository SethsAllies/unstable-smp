import type { PageServerLoad } from './$types';
import { supabase } from '#lib/supabase.js';
import { sortPlayers } from '#lib/stats.js';

export const load: PageServerLoad = async () => {
  const { data, error } = await supabase.from('players').select('*').order('display_name', { ascending: true });

  return {
    players: sortPlayers(data ?? []),
    error: error ? error.message : null
  };
};
