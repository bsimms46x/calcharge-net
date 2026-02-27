import { q as attr, k as escape_html } from './attributes-B1PJBKSq.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data, form } = $$props;
    $$renderer2.push(`<main class="container svelte-3962q1"><a href="/admin/blog">← Back</a> <h1>Edit blog post</h1> `);
    if (!data.post) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<p>Post not found.</p>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<form method="POST" action="?/save" class="stack svelte-3962q1"><input name="title"${attr("value", data.post.title)} required="" class="svelte-3962q1"/> <input name="slug"${attr("value", data.post.slug)} required="" class="svelte-3962q1"/> <input name="excerpt"${attr("value", data.post.excerpt ?? "")} placeholder="Excerpt" class="svelte-3962q1"/> <input name="hero_image"${attr("value", data.post.hero_image ?? "")} placeholder="Hero image URL" class="svelte-3962q1"/> `);
      $$renderer2.select(
        { name: "status", value: data.post.status, class: "" },
        ($$renderer3) => {
          $$renderer3.option({ value: "draft" }, ($$renderer4) => {
            $$renderer4.push(`draft`);
          });
          $$renderer3.option({ value: "published" }, ($$renderer4) => {
            $$renderer4.push(`published`);
          });
        },
        "svelte-3962q1"
      );
      $$renderer2.push(` <input name="seo_title"${attr("value", data.post.seo_title ?? "")} placeholder="SEO title" class="svelte-3962q1"/> <input name="seo_description"${attr("value", data.post.seo_description ?? "")} placeholder="SEO description" class="svelte-3962q1"/> <textarea name="content_md" rows="18" required="" class="svelte-3962q1">`);
      const $$body = escape_html(data.post.content_md);
      if ($$body) {
        $$renderer2.push(`${$$body}`);
      }
      $$renderer2.push(`</textarea> <button class="svelte-3962q1">Save</button></form>`);
    }
    $$renderer2.push(`<!--]--> `);
    if (form?.message) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<p>${escape_html(form.message)}</p>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></main>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-DMidgJJx.js.map
