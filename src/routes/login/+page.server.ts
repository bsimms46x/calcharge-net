import type { Actions, PageServerLoad } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { auth, isAdminEmail } from '$lib/server/auth';

export const load: PageServerLoad = async ({ url, locals }) => {
  if (locals.user) throw redirect(302, '/admin');
  return { next: url.searchParams.get('next') || '/admin' };
};

export const actions: Actions = {
  signIn: async ({ request, url }) => {
    const form = await request.formData();
    const email = String(form.get('email') || '').trim();
    const password = String(form.get('password') || '');
    const next = String(form.get('next') || '/admin');

    const result = await auth.api.signInEmail({
      headers: request.headers,
      body: { email, password }
    });

    if (!result?.user) return fail(400, { message: 'Invalid credentials', email, next });
    if (!isAdminEmail(result.user.email)) return fail(403, { message: 'This account is not allowlisted for admin.', email, next });

    throw redirect(303, next);
  },
  signUp: async ({ request }) => {
    const form = await request.formData();
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    const password = String(form.get('password') || '');

    if (!isAdminEmail(email)) return fail(403, { message: 'Email not allowlisted in ADMIN_EMAILS', email });

    const result = await auth.api.signUpEmail({
      headers: request.headers,
      body: { name: name || 'Admin', email, password }
    });

    if (!result?.user) return fail(400, { message: 'Unable to create account', email });
    throw redirect(303, '/admin');
  }
};
