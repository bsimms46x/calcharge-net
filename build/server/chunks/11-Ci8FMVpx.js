import { e as error } from './index-B2LGyy1l.js';
import { p as prisma } from './prisma-BxT1E6Q4.js';
import { e as ensureBlogInfra } from './blog-infra-DsaqyN11.js';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';
import '@prisma/client';

const load = async ({ params }) => {
  await ensureBlogInfra(prisma);
  const rows = await prisma.$queryRawUnsafe(
    `SELECT id, title, slug, excerpt, content_md, hero_image, author_name, seo_title, seo_description, published_at
     FROM blog_posts
     WHERE slug = ? AND status = 'published'
     LIMIT 1`,
    params.slug
  );
  const post = rows[0];
  if (!post) throw error(404, "Article not found");
  marked.setOptions({ breaks: true, gfm: true });
  const contentHtml = sanitizeHtml(marked.parse(post.content_md), {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["h1", "h2", "h3", "h4", "img", "blockquote"]),
    allowedAttributes: {
      a: ["href", "name", "target", "rel"],
      img: ["src", "alt"]
    }
  });
  return {
    post: {
      ...post,
      contentHtml,
      author: post.author_name ?? "BayCharge Editorial"
    }
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 11;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BWqw1GFW.js')).default;
const server_id = "src/routes/blog/[slug]/+page.server.ts";
const imports = ["_app/immutable/nodes/11.5M_PCXjY.js","_app/immutable/chunks/DrplOfL-.js","_app/immutable/chunks/BpSOiVBt.js","_app/immutable/chunks/UvjNQJyj.js","_app/immutable/chunks/DUDpDsLK.js","_app/immutable/chunks/BKWntG-s.js","_app/immutable/chunks/BJ3ZrS6Z.js","_app/immutable/chunks/D6XOvBJl.js","_app/immutable/chunks/BpbDzTRF.js"];
const stylesheets = ["_app/immutable/assets/11.D9R84jPG.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=11-Ci8FMVpx.js.map
