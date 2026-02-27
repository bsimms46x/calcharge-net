import { redirect, type RequestHandler } from '@sveltejs/kit';
import { markSubscriberStatus, upsertSubscriber } from '$lib/server/newsletter';

function getEnv(name: string) {
  return process.env[name]?.trim();
}

export const POST: RequestHandler = async ({ request, url }) => {
  const form = await request.formData();
  const email = String(form.get('email') ?? '').trim().toLowerCase();
  const source = String(form.get('source') ?? 'site').trim();
  const next = String(form.get('next') ?? '/blog').trim() || '/blog';

  if (!email || !email.includes('@')) {
    throw redirect(303, `${next}?subscribed=invalid`);
  }

  await upsertSubscriber(email, source);

  const apiKey = getEnv('BEEHIIV_API_KEY');
  const publicationId = getEnv('BEEHIIV_PUBLICATION_ID');

  if (!apiKey || !publicationId) {
    // Keep local capture even if Beehiiv is not configured yet.
    throw redirect(303, `${next}?subscribed=queued`);
  }

  try {
    const res = await fetch(`https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email,
        reactivate_existing: true,
        send_welcome_email: true,
        utm_source: source
      })
    });

    if (!res.ok) {
      await markSubscriberStatus(email, 'provider_error');
      throw redirect(303, `${next}?subscribed=error`);
    }

    const body = await res.json();
    await markSubscriberStatus(email, 'subscribed', body?.data?.id ?? null);
    throw redirect(303, `${next}?subscribed=ok`);
  } catch {
    await markSubscriberStatus(email, 'provider_error');
    throw redirect(303, `${next}?subscribed=error`);
  }
};
