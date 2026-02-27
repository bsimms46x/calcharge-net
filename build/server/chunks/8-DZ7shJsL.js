import { p as prisma } from './prisma-BxT1E6Q4.js';
import { f as fail, r as redirect } from './index-B2LGyy1l.js';
import '@prisma/client';

const load = async ({ url }) => {
  const q = (url.searchParams.get("q") ?? "").trim();
  const rows = await prisma.ev_network_profiles.findMany({
    where: q ? {
      OR: [
        { network_name: { contains: q } },
        { website: { contains: q } },
        { focus: { contains: q } }
      ]
    } : void 0,
    orderBy: { network_name: "asc" },
    take: 300
  });
  return { q, rows };
};
const actions = {
  create: async ({ request }) => {
    const form = await request.formData();
    const name = String(form.get("network_name") ?? "").trim();
    if (!name) return fail(400, { message: "Network name is required." });
    await prisma.ev_network_profiles.create({
      data: {
        network_name: name,
        website: String(form.get("website") ?? "").trim() || null,
        headquarters: String(form.get("headquarters") ?? "").trim() || null,
        focus: String(form.get("focus") ?? "").trim() || null,
        about: String(form.get("about") ?? "").trim() || null,
        founded_year: Number(form.get("founded_year") || 0) || null
      }
    });
    throw redirect(303, "/admin/providers");
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 8;
const server_id = "src/routes/admin/providers/+page.server.ts";
const imports = [];
const stylesheets = [];
const fonts = [];

export { fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=8-DZ7shJsL.js.map
