import type { PageServerLoad } from './$types';
import { buildEvents } from '#lib/events.js';

export const load: PageServerLoad = async ({ parent }) => {
  const { homepage } = await parent();
  return {
    homepage,
    baseEvents: buildEvents(homepage, [])
  };
};
