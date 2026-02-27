import type { Actions, PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { fail, redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ url }) => {
  const q = (url.searchParams.get('q') ?? '').trim();
  const rows = await prisma.ev_network_profiles.findMany({
    where: q
      ? {
          OR: [
            { network_name: { contains: q } },
            { website: { contains: q } },
            { focus: { contains: q } }
          ]
        }
      : undefined,
    orderBy: { network_name: 'asc' },
    take: 300
  });

  return { q, rows };
};

export const actions: Actions = {
  create: async ({ request }) => {
    const form = await request.formData();
    const name = String(form.get('network_name') ?? '').trim();
    if (!name) return fail(400, { message: 'Network name is required.' });

    await prisma.ev_network_profiles.create({
      data: {
        network_name: name,
        website: String(form.get('website') ?? '').trim() || null,
        headquarters: String(form.get('headquarters') ?? '').trim() || null,
        focus: String(form.get('focus') ?? '').trim() || null,
        about: String(form.get('about') ?? '').trim() || null,
        founded_year: Number(form.get('founded_year') || 0) || null
      }
    });

    throw redirect(303, '/admin/providers');
  }
};
