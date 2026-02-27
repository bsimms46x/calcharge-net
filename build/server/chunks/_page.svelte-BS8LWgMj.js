import { T as head, Y as ensure_array_like } from './index-BrS9Qg4I.js';
import { k as escape_html, q as attr } from './attributes-B1PJBKSq.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const pageUrl = (p) => `/blog?page=${p}`;
    head("u4k2t", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>BayCharge Blog | EV Charging Guides</title>`);
      });
      $$renderer3.push(`<meta name="description" content="City-level EV charging guides, local insights, and station-focused tips from BayCharge."/>`);
    });
    $$renderer2.push(`<main class="container svelte-u4k2t"><div class="blog-layout svelte-u4k2t"><section><h1 class="svelte-u4k2t">EV Charging Blog</h1> <p class="sub svelte-u4k2t">Guides and local insights from stations in our directory.</p> <div class="meta-row svelte-u4k2t"><span></span> <span class="total-badge svelte-u4k2t">Total: ${escape_html(data.total.toLocaleString())}</span></div> <div class="posts svelte-u4k2t"><!--[-->`);
    const each_array = ensure_array_like(data.posts);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let post = each_array[$$index];
      $$renderer2.push(`<article class="post-item svelte-u4k2t"><a class="post-link svelte-u4k2t"${attr("href", `/blog/${post.slug}`)}><div class="post-body svelte-u4k2t"><h2 class="svelte-u4k2t">${escape_html(post.title)}</h2> <p class="meta svelte-u4k2t">${escape_html(post.city)}, ${escape_html(post.state)}</p> <p class="excerpt svelte-u4k2t">${escape_html(post.excerpt)}...</p> <span class="read-more svelte-u4k2t">Read guide</span></div> `);
      if (post.heroImage) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<img${attr("src", post.heroImage)}${attr("alt", post.title)} loading="lazy" class="post-image svelte-u4k2t" onerror="this.__e=event"/>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></a></article>`);
    }
    $$renderer2.push(`<!--]--></div> <nav class="pager svelte-u4k2t">`);
    if (data.page > 1) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<a${attr("href", pageUrl(data.page - 1))}>← Prev</a>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <span>Page ${escape_html(data.page)} / ${escape_html(data.totalPages)}</span> `);
    if (data.page < data.totalPages) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<a${attr("href", pageUrl(data.page + 1))}>Next →</a>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></nav></section> <aside class="sidebar svelte-u4k2t"><div class="sidebar-card svelte-u4k2t"><h3 class="svelte-u4k2t">Find guides faster</h3> <form action="/blog" method="GET" class="sidebar-search svelte-u4k2t"><input type="text" name="q" placeholder="Search blog (soon)" disabled="" class="svelte-u4k2t"/> <button type="button" disabled="" class="svelte-u4k2t">Go</button></form></div> <div class="sidebar-card svelte-u4k2t"><h3 class="svelte-u4k2t">Get BayCharge updates</h3> <p class="svelte-u4k2t">Get new EV charging guides delivered as they publish.</p> <input type="email" placeholder="Email address" disabled="" class="svelte-u4k2t"/> <button type="button" disabled="" class="svelte-u4k2t">Subscribe</button></div></aside></div></main>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-BS8LWgMj.js.map
