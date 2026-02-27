import { p as prisma } from './prisma-BxT1E6Q4.js';
import { e as ensureBlogInfra } from './blog-infra-DsaqyN11.js';
import { s as slugify } from './format-BYtcBcBW.js';
import { f as fail, r as redirect } from './index-B2LGyy1l.js';
import '@prisma/client';

const load = async ({ url }) => {
  await ensureBlogInfra(prisma);
  const q = (url.searchParams.get("q") ?? "").trim();
  const rows = await prisma.$queryRawUnsafe(
    `SELECT id,title,slug,status,published_at,updated_at FROM blog_posts
     ${q ? "WHERE title LIKE ? OR slug LIKE ?" : ""}
     ORDER BY updated_at DESC LIMIT 200`,
    ...q ? [`%${q}%`, `%${q}%`] : []
  );
  return { q, posts: rows };
};
const actions = {
  create: async ({ request }) => {
    await ensureBlogInfra(prisma);
    const f = await request.formData();
    const title = String(f.get("title") ?? "").trim();
    const content = String(f.get("content_md") ?? "").trim();
    if (!title || !content) return fail(400, { message: "Title and content are required." });
    const slugBase = slugify(title);
    let slug = slugBase;
    let i = 1;
    while (true) {
      const e = await prisma.$queryRawUnsafe("SELECT COUNT(*) c FROM blog_posts WHERE slug=?", slug);
      if (!Number(e[0]?.c)) break;
      i += 1;
      slug = `${slugBase}-${i}`;
    }
    await prisma.$executeRawUnsafe(
      `INSERT INTO blog_posts (title,slug,excerpt,content_md,status,author_name,seo_title,seo_description,published_at)
       VALUES (?,?,?,?, 'draft','BayCharge Editorial',?,?,NULL)`,
      title,
      slug,
      String(f.get("excerpt") ?? "").trim() || null,
      content,
      title,
      String(f.get("excerpt") ?? "").trim() || null
    );
    throw redirect(303, "/admin/blog");
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 5;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-C7dWs-U6.js')).default;
const server_id = "src/routes/admin/blog/+page.server.ts";
const imports = ["_app/immutable/nodes/5.afkS1D__.js","_app/immutable/chunks/S7BMpcSa.js","_app/immutable/chunks/DgG3ffAx.js","_app/immutable/chunks/ZOOa9T0x.js","_app/immutable/chunks/BRRCfdy9.js","_app/immutable/chunks/CssGN5He.js","_app/immutable/chunks/Dp1EEEIB.js","_app/immutable/chunks/DWDCkr5E.js"];
const stylesheets = ["_app/immutable/assets/5.CvwvXcVJ.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=5-BLHHQILk.js.map
