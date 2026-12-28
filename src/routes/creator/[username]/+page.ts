import { redirect } from '@sveltejs/kit';
import { findCreator } from '#lib/creators.js';
import { href } from '#lib/nav.js';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
  const creator = findCreator(params.username);
  if (!creator) {
    redirect(307, href('players'));
  }
  return { username: creator.username };
};
