import { e as escape_html, a as attr } from './attributes-BkpMuMEJ.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data, form } = $$props;
    $$renderer2.push(`<main class="container svelte-1x05zx6"><h1 class="svelte-1x05zx6">Admin Sign In</h1> <p class="sub svelte-1x05zx6">Use your allowlisted admin email.</p> `);
    if (form?.message) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<p class="error svelte-1x05zx6">${escape_html(form.message)}</p>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <div class="grid svelte-1x05zx6"><section class="card svelte-1x05zx6"><h2>Sign in</h2> <form method="POST" action="?/signIn" class="stack svelte-1x05zx6"><input type="hidden" name="next"${attr("value", data.next)} class="svelte-1x05zx6"/> <input name="email" type="email" placeholder="Email"${attr("value", form?.email ?? "")} required="" class="svelte-1x05zx6"/> <input name="password" type="password" placeholder="Password" required="" class="svelte-1x05zx6"/> <button class="svelte-1x05zx6">Sign in</button></form></section> <section class="card svelte-1x05zx6"><h2>Create admin account</h2> <form method="POST" action="?/signUp" class="stack svelte-1x05zx6"><input name="name" placeholder="Name" class="svelte-1x05zx6"/> <input name="email" type="email" placeholder="Allowlisted admin email" required="" class="svelte-1x05zx6"/> <input name="password" type="password" placeholder="Password" required="" class="svelte-1x05zx6"/> <button class="svelte-1x05zx6">Create account</button></form></section></div></main>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-BWrtmlRL.js.map
