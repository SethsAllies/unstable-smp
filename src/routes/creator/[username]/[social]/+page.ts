import { redirect } from '@sveltejs/kit';
import { CREATOR_SOCIALS } from '#lib/creators.js';
import { hrefRoute } from '#lib/nav.js';
import type { PageLoad } from './$types';

/**
 * Preserves the original `/creator/:username/:social` short links as real
 * redirects instead of a client-side spinner page.
 */
export const load: PageLoad = ({ params }) => {
  const socials = CREATOR_SOCIALS[params.username.toLowerCase()];
  const target = socials?.[params.social.toLowerCase() as keyof typeof socials];

  if (target) {
    redirect(302, target, { external: true });
  }

  redirect(302, hrefRoute('/creator/[username]', { username: params.username }));
};
