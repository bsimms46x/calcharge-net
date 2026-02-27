import { h as head } from './index-zn2GAhdb.js';
import { e as escape_html, a as attr } from './attributes-BkpMuMEJ.js';
import { h as html } from './html-FW6Ia4bL.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    head("1teoznn", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(data.post.seo_title ?? data.post.title)} | BayCharge Blog</title>`);
      });
      $$renderer3.push(`<meta name="description"${attr("content", data.post.seo_description ?? data.post.excerpt ?? "")}/> <link rel="canonical"${attr("href", `https://baycharge.net/blog/${data.post.slug}`)}/>`);
    });
    $$renderer2.push(`<main class="container svelte-1teoznn"><a href="/blog" class="back-link svelte-1teoznn">← Back to blog</a> <h1 class="svelte-1teoznn">${escape_html(data.post.title)}</h1> <p class="meta svelte-1teoznn">By ${escape_html(data.post.author)} • ${escape_html(data.post.published_at ? new Date(data.post.published_at).toLocaleDateString() : "")}</p> `);
    if (data.post.hero_image) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<img class="hero svelte-1teoznn"${attr("src", data.post.hero_image)}${attr("alt", data.post.title)} loading="lazy"/>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <article class="prose prose-slate content svelte-1teoznn">${html(data.post.contentHtml)}</article></main>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-BDXgw2wa.js.map
