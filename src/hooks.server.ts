import type { Handle } from '@sveltejs/kit';
import { redirect } from '@sveltejs/kit';
import { auth, getServerSession, isAdminEmail } from '$lib/server/auth';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { building } from '$app/environment';
import { resolveBrandFromHost } from '$lib/server/brand';

export const handle: Handle = async ({ event, resolve }) => {
  // Resolve brand from host (falls back to BRAND_KEY env / calcharge defaults)
  event.locals.brand = await resolveBrandFromHost(event.request.headers.get('host'));

  const session = await getServerSession(event.request.headers);
  event.locals.user = session?.user
    ? {
        sub: session.user.id,
        email: session.user.email,
        roles: isAdminEmail(session.user.email) ? ['admin'] : []
      }
    : null;

  if (event.url.pathname.startsWith('/admin')) {
    if (!session?.user) throw redirect(302, `/login?next=${encodeURIComponent(event.url.pathname)}`);
    if (!isAdminEmail(session.user.email)) throw redirect(302, '/');
  }

  return svelteKitHandler({ auth, event, resolve, building });
};
