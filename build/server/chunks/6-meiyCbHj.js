import { p as prisma } from './prisma-BxT1E6Q4.js';
import { e as ensureBlogInfra } from './blog-infra-DsaqyN11.js';
import { f as fail, r as redirect } from './index-B2LGyy1l.js';
import '@prisma/client';

const load = async ({ params }) => {
  await ensureBlogInfra(prisma);
  const id = Number(params.id);
  const rows = await prisma.$queryRawUnsafe("SELECT * FROM blog_posts WHERE id=? LIMIT 1", id);
  return { post: rows[0] ?? null };
};
const actions = {
  save: async ({ request, params }) => {
    await ensureBlogInfra(prisma);
    const id = Number(params.id);
    const f = await request.formData();
    const title = String(f.get("title") ?? "").trim();
    const slug = String(f.get("slug") ?? "").trim();
    const content = String(f.get("content_md") ?? "").trim();
    if (!title || !slug || !content) return fail(400, { message: "Title, slug, content required" });
    const status = String(f.get("status") ?? "draft") === "published" ? "published" : "draft";
    await prisma.$executeRawUnsafe(
      `UPDATE blog_posts SET title=?, slug=?, excerpt=?, content_md=?, hero_image=?, status=?, seo_title=?, seo_description=?, published_at=CASE WHEN ?='published' AND published_at IS NULL THEN NOW() ELSE published_at END WHERE id=?`,
      title,
      slug,
      String(f.get("excerpt") ?? "").trim() || null,
      content,
      String(f.get("hero_image") ?? "").trim() || null,
      status,
      String(f.get("seo_title") ?? "").trim() || null,
      String(f.get("seo_description") ?? "").trim() || null,
      status,
      id
    );
    throw redirect(303, `/admin/blog/${id}`);
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 6;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DMidgJJx.js')).default;
const server_id = "src/routes/admin/blog/[id]/+page.server.ts";
const imports = ["_app/immutable/nodes/6.Bap1HS-o.js","_app/immutable/chunks/DrplOfL-.js","_app/immutable/chunks/BpSOiVBt.js","_app/immutable/chunks/UvjNQJyj.js","_app/immutable/chunks/DUDpDsLK.js","_app/immutable/chunks/BKWntG-s.js","_app/immutable/chunks/BpbDzTRF.js","_app/immutable/chunks/BsIKblrW.js"];
const stylesheets = ["_app/immutable/assets/6.Bsz7OmOC.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=6-meiyCbHj.js.map
