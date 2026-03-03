import { toSvelteKitHandler } from 'better-auth/svelte-kit';
import type { RequestHandler } from '@sveltejs/kit';
import { auth } from '$lib/server/auth';

const authHandler = toSvelteKitHandler(auth);

export const GET: RequestHandler = (event) => authHandler(event);
export const POST: RequestHandler = (event) => authHandler(event);
