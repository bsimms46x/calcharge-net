import { e as error } from './index-B2LGyy1l.js';
import { p as prisma } from './prisma-BxT1E6Q4.js';
import { t as toPlain, a as stationSlug } from './format-BYtcBcBW.js';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';
import '@prisma/client';

const load = async ({ params }) => {
  const raw = params.id;
  const idPart = raw.includes("-") ? raw.slice(raw.lastIndexOf("-") + 1) : raw;
  const id = Number(idPart);
  if (!Number.isFinite(id)) throw error(400, "Invalid station id");
  const station = await prisma.ev_stations.findUnique({
    where: { id },
    include: {
      ev_station_connectors: true,
      ev_charging_units: true,
      ev_station_extras: true
    }
  });
  if (!station) throw error(404, "Station not found");
  const plain = toPlain(station);
  const rawPhotos = plain.ev_station_extras?.photo_urls ?? "";
  const extractPhotoUrls = (value) => {
    const trimmed = value.trim();
    if (trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((p) => String(p).trim()).filter((p) => p.startsWith("http"));
        }
      } catch {
      }
    }
    const matches = trimmed.match(/https?:\/\/[^\s)\]"',]+/g) ?? [];
    return matches.map((m) => m.trim());
  };
  const photos = Array.from(new Set(extractPhotoUrls(rawPhotos))).filter((u) => {
    try {
      const url = new URL(u);
      return ["http:", "https:"].includes(url.protocol);
    } catch {
      return false;
    }
  });
  const articleMarkdown = plain.ev_station_extras?.location_article ?? "";
  marked.setOptions({ breaks: true, gfm: true });
  const articleHtml = articleMarkdown ? sanitizeHtml(marked.parse(articleMarkdown), {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["h1", "h2", "h3", "h4", "img", "blockquote"]),
    allowedAttributes: {
      a: ["href", "name", "target", "rel"],
      img: ["src", "alt"]
    }
  }) : "";
  return {
    station: plain,
    photos,
    articleHtml,
    canonicalSlugId: stationSlug(station.station_name, station.city, station.id)
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 20;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-I4HV35Nf.js')).default;
const server_id = "src/routes/station/[id]/+page.server.ts";
const imports = ["_app/immutable/nodes/20.YQJuzc5N.js","_app/immutable/chunks/DrplOfL-.js","_app/immutable/chunks/BpSOiVBt.js","_app/immutable/chunks/UvjNQJyj.js","_app/immutable/chunks/DUDpDsLK.js","_app/immutable/chunks/BKWntG-s.js","_app/immutable/chunks/BfiEP2yN.js","_app/immutable/chunks/BJ3ZrS6Z.js","_app/immutable/chunks/D6XOvBJl.js","_app/immutable/chunks/BpbDzTRF.js","_app/immutable/chunks/CojEXgMO.js"];
const stylesheets = ["_app/immutable/assets/20.DkMdkO-i.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=20-ByyoEI9J.js.map
