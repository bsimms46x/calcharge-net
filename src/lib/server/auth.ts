import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { prisma } from '$lib/server/prisma';
import { building } from '$app/environment';
import { getRequestEvent } from '$app/server';

export const auth = betterAuth({
  appName: 'BayCharge',
  baseURL: process.env.BETTER_AUTH_URL || 'http://localhost:5173',
  basePath: '/api/auth',
  secret: process.env.BETTER_AUTH_SECRET || 'baycharge-build-secret-change-in-prod',
  database: prismaAdapter(prisma, {
    provider: 'mysql'
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    minPasswordLength: 8
  },
  plugins: [
    sveltekitCookies(() => getRequestEvent())
  ],
  advanced: {
    crossSubDomainCookies: {
      enabled: false
    }
  }
});

export async function getServerSession(headers: Headers) {
  return auth.api.getSession({ headers });
}

export function isAdminEmail(email?: string | null) {
  const allow = (process.env.ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (!email) return false;
  return allow.includes(email.toLowerCase());
}
