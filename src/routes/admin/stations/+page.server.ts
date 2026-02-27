import type { Actions, PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { fail, redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ url }) => {
  const q = (url.searchParams.get('q') ?? '').trim();
  const rows = await prisma.ev_stations.findMany({
    where: q
      ? {
          OR: [
            { station_name: { contains: q } },
            { city: { contains: q } },
            { ev_network: { contains: q } }
          ]
        }
      : undefined,
    select: { id: true, station_name: true, city: true, state: true, ev_network: true, ev_dc_fast_num: true, ev_level2_evse_num: true },
    orderBy: { id: 'desc' },
    take: 200
  });
  return { q, rows };
};

export const actions: Actions = {
  quick: async ({ request }) => {
    const f = await request.formData();
    const id = Number(f.get('id'));
    if (!id) return fail(400, { message: 'Missing id' });
    await prisma.ev_stations.update({
      where: { id },
      data: {
        station_name: String(f.get('station_name') ?? '').trim() || null,
        ev_network: String(f.get('ev_network') ?? '').trim() || null,
        ev_level2_evse_num: Number(f.get('ev_level2_evse_num') ?? 0) || 0,
        ev_dc_fast_num: Number(f.get('ev_dc_fast_num') ?? 0) || 0
      }
    });
    throw redirect(303, '/admin/stations');
  }
};
