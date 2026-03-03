import { redirect, type RequestHandler } from '@sveltejs/kit';
import { saveStationFeedback } from '$lib/server/station-feedback';

export const POST: RequestHandler = async ({ request, cookies }) => {
  const form = await request.formData();
  const stationId = Number(form.get('stationId'));
  const vote = form.get('vote') === 'down' ? 'down' : 'up';
  const reason = String(form.get('reason') ?? '').trim() || null;
  const next = String(form.get('next') ?? '/stations').trim() || '/stations';

  if (!Number.isFinite(stationId) || stationId <= 0) {
    throw redirect(303, next);
  }

  await saveStationFeedback(stationId, vote, reason);

  cookies.set(`station-feedback-vote-${stationId}`, vote, {
    path: '/',
    httpOnly: false,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365
  });

  if (reason) {
    cookies.set(`station-feedback-reason-${stationId}`, reason, {
      path: '/',
      httpOnly: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 365
    });
  }

  const separator = next.includes('?') ? '&' : '?';
  throw redirect(303, `${next}${separator}feedback=ok`);
};
