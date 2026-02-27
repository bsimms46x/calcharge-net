import { Y as ensure_array_like } from './index-BrS9Qg4I.js';
import { q as attr, k as escape_html } from './attributes-B1PJBKSq.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data, form } = $$props;
    $$renderer2.push(`<main class="container svelte-1h57cj5"><h1 class="svelte-1h57cj5">Blog manager</h1> <form method="GET" class="search svelte-1h57cj5"><input name="q"${attr("value", data.q)} placeholder="Search posts" class="svelte-1h57cj5"/><button class="svelte-1h57cj5">Search</button></form> <section class="new svelte-1h57cj5"><h2>New post</h2> <form method="POST" action="?/create" class="stack svelte-1h57cj5"><input name="title" placeholder="Title" required="" class="svelte-1h57cj5"/> <input name="excerpt" placeholder="Excerpt" class="svelte-1h57cj5"/> <textarea name="content_md" rows="8" placeholder="Markdown content" required="" class="svelte-1h57cj5"></textarea> <button class="svelte-1h57cj5">Create draft</button></form> `);
    if (form?.message) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<p>${escape_html(form.message)}</p>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></section> <section><h2>Posts</h2> <table class="svelte-1h57cj5"><thead><tr><th class="svelte-1h57cj5">Title</th><th class="svelte-1h57cj5">Status</th><th class="svelte-1h57cj5">Updated</th><th class="svelte-1h57cj5"></th></tr></thead><tbody><!--[-->`);
    const each_array = ensure_array_like(data.posts);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let p = each_array[$$index];
      $$renderer2.push(`<tr><td class="svelte-1h57cj5">${escape_html(p.title)}</td><td class="svelte-1h57cj5">${escape_html(p.status)}</td><td class="svelte-1h57cj5">${escape_html(new Date(p.updated_at).toLocaleString())}</td><td class="svelte-1h57cj5"><a${attr("href", `/admin/blog/${p.id}`)}>Edit</a></td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table></section></main>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-C7dWs-U6.js.map
