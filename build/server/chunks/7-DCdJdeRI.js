import { p as prisma } from './prisma-BxT1E6Q4.js';
import { e as ensureBlogInfra } from './blog-infra-DsaqyN11.js';
import '@prisma/client';

const load = async ({ url }) => {
  await ensureBlogInfra(prisma);
  const page = Math.max(1, Number(url.searchParams.get("page") ?? "1"));
  const pageSize = 4;
  const [rows, totalRows] = await Promise.all([
    prisma.$queryRawUnsafe(
      `SELECT id, title, slug, excerpt, hero_image, author_name, published_at
       FROM blog_posts
       WHERE status = 'published'
       ORDER BY published_at DESC, id DESC
       LIMIT ? OFFSET ?`,
      pageSize,
      (page - 1) * pageSize
    ),
    prisma.$queryRawUnsafe(
      `SELECT COUNT(*) AS total FROM blog_posts WHERE status = 'published'`
    )
  ]);
  const total = Number(totalRows[0]?.total ?? 0);
  return {
    page,
    pageSize,
    total,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
    posts: rows.map((r) => ({
      id: r.id,
      title: r.title,
      slug: r.slug,
      excerpt: r.excerpt ?? "",
      heroImage: r.hero_image,
      author: r.author_name ?? "BayCharge Editorial",
      publishedAt: r.published_at
    }))
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 7;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CbW6Pz1w.js')).default;
const server_id = "src/routes/blog/+page.server.ts";
const imports = ["_app/immutable/nodes/7.DPhsOZf3.js","_app/immutable/chunks/B1EaTQHD.js","_app/immutable/chunks/105-2-Fm.js","_app/immutable/chunks/__3f-HtR.js","_app/immutable/chunks/Dt6AUUZl.js","_app/immutable/chunks/BON55iW9.js","_app/immutable/chunks/BKQcnK1-.js","_app/immutable/chunks/0kQ7-GhH.js","_app/immutable/chunks/B03p8uHT.js"];
const stylesheets = ["_app/immutable/assets/7.CrybHLRD.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=7-DCdJdeRI.js.map
