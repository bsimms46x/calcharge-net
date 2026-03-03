import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { stationSlug, toPlain } from '$lib/server/format';
import { getStationFeedbackSummary } from '$lib/server/station-feedback';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

export const load: PageServerLoad = async ({ params, cookies, url }) => {
  const raw = params.id;
  const idPart = raw.includes('-') ? raw.slice(raw.lastIndexOf('-') + 1) : raw;
  const id = Number(idPart);
  if (!Number.isFinite(id)) throw error(400, 'Invalid station id');

  const station = await prisma.ev_stations.findUnique({
    where: { id },
    include: {
      ev_station_connectors: true,
      ev_charging_units: true,
      ev_station_extras: true
    }
  });

  if (!station) throw error(404, 'Station not found');

  const plain = toPlain(station);
  const rawPhotos = plain.ev_station_extras?.photo_urls ?? '';

  const extractPhotoUrls = (value: string) => {
    const trimmed = value.trim();

    // Try JSON array first
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed
            .map((p) => String(p).trim())
            .filter((p) => p.startsWith('http'));
        }
      } catch {
        // fall through to regex extraction
      }
    }

    // Fallback: extract URLs from free-form text/markdown
    const matches = trimmed.match(/https?:\/\/[^\s)\]"',]+/g) ?? [];
    return matches.map((m) => m.trim());
  };

  const photos = Array.from(new Set(extractPhotoUrls(rawPhotos))).filter((u) => {
    try {
      const url = new URL(u);
      return ['http:', 'https:'].includes(url.protocol);
    } catch {
      return false;
    }
  });

  const articleMarkdown = plain.ev_station_extras?.location_article ?? '';
  marked.setOptions({ breaks: true, gfm: true });

  const articleHtml = articleMarkdown
    ? sanitizeHtml(marked.parse(articleMarkdown) as string, {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(['h1', 'h2', 'h3', 'h4', 'img', 'blockquote']),
        allowedAttributes: {
          a: ['href', 'name', 'target', 'rel'],
          img: ['src', 'alt']
        }
      })
    : '';

  const feedback = await getStationFeedbackSummary(
    id,
    cookies.get(`station-feedback-vote-${id}`) === 'down' ? 'down' : cookies.get(`station-feedback-vote-${id}`) === 'up' ? 'up' : null,
    cookies.get(`station-feedback-reason-${id}`) ?? null,
    url.searchParams.get('feedback') === 'ok' ? 'ok' : 'idle'
  );

  return {
    station: plain,
    photos,
    articleHtml,
    canonicalSlugId: stationSlug(station.station_name, station.city, station.id),
    feedback,
    nearbyPlaces: []
  };
};
