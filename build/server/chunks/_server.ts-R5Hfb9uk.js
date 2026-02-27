import { j as json } from './index-B2LGyy1l.js';
import { p as prisma } from './prisma-BxT1E6Q4.js';
import '@prisma/client';

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const GET = async ({ url }) => {
  const minLat = clamp(Number(url.searchParams.get("minLat") ?? 36.8), 36, 39.5);
  const maxLat = clamp(Number(url.searchParams.get("maxLat") ?? 38.9), 36, 39.5);
  const minLng = clamp(Number(url.searchParams.get("minLng") ?? -123.2), -124.5, -120);
  const maxLng = clamp(Number(url.searchParams.get("maxLng") ?? -121.3), -124.5, -120);
  const q = (url.searchParams.get("q") ?? "").trim();
  const connector = (url.searchParams.get("connector") ?? "").trim();
  const fastOnly = (url.searchParams.get("fastOnly") ?? "false") === "true";
  const stations = await prisma.ev_stations.findMany({
    where: {
      latitude: { gte: minLat, lte: maxLat },
      longitude: { gte: minLng, lte: maxLng },
      ...q ? {
        OR: [
          { station_name: { contains: q } },
          { city: { contains: q } },
          { ev_network: { contains: q } }
        ]
      } : {},
      ...fastOnly ? { ev_dc_fast_num: { gt: 0 } } : {},
      ...connector ? {
        ev_station_connectors: {
          some: {
            connector_type: { equals: connector }
          }
        }
      } : {}
    },
    select: {
      id: true,
      station_name: true,
      city: true,
      state: true,
      latitude: true,
      longitude: true,
      ev_network: true,
      ev_level2_evse_num: true,
      ev_dc_fast_num: true
    },
    take: 600
  });
  return json({
    stations: stations.map((s) => ({
      ...s,
      latitude: s.latitude ? Number(s.latitude) : null,
      longitude: s.longitude ? Number(s.longitude) : null
    }))
  });
};

export { GET };
//# sourceMappingURL=_server.ts-R5Hfb9uk.js.map
