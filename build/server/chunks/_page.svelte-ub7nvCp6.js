import { Y as ensure_array_like } from './index-BrS9Qg4I.js';
import { q as attr, k as escape_html } from './attributes-B1PJBKSq.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    $$renderer2.push(`<main class="container svelte-1wp1p5a"><h1>Station manager</h1> <form method="GET" class="search svelte-1wp1p5a"><input name="q"${attr("value", data.q)} placeholder="Search station/city/network" class="svelte-1wp1p5a"/><button class="svelte-1wp1p5a">Search</button></form> <div class="rows svelte-1wp1p5a"><!--[-->`);
    const each_array = ensure_array_like(data.rows);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let r = each_array[$$index];
      $$renderer2.push(`<form method="POST" action="?/quick" class="row svelte-1wp1p5a"><input type="hidden" name="id"${attr("value", r.id)} class="svelte-1wp1p5a"/> <div class="id svelte-1wp1p5a">#${escape_html(r.id)}</div> <input name="station_name"${attr("value", r.station_name ?? "")} class="svelte-1wp1p5a"/> <input name="ev_network"${attr("value", r.ev_network ?? "")} class="svelte-1wp1p5a"/> <input name="ev_level2_evse_num"${attr("value", r.ev_level2_evse_num ?? 0)} type="number" class="svelte-1wp1p5a"/> <input name="ev_dc_fast_num"${attr("value", r.ev_dc_fast_num ?? 0)} type="number" class="svelte-1wp1p5a"/> <button class="svelte-1wp1p5a">Save</button></form>`);
    }
    $$renderer2.push(`<!--]--></div></main>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-ub7nvCp6.js.map
