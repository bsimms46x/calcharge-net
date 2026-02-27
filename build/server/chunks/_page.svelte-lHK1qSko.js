import { h as head, X as ensure_array_like } from './index-zn2GAhdb.js';
import { e as escape_html, a as attr } from './attributes-BkpMuMEJ.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    head("rfncpi", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(data.countyName)} County Cities | BayCharge.net</title>`);
      });
    });
    $$renderer2.push(`<main class="container svelte-rfncpi"><a href="/counties" class="back-link svelte-rfncpi" aria-label="Back to counties">← Counties</a> <h1 class="svelte-rfncpi">${escape_html(data.countyName)} County</h1> <div class="meta-row svelte-rfncpi"><span></span> <span class="total-badge svelte-rfncpi">Total: ${escape_html(data.total.toLocaleString())}</span></div> <ul class="cities svelte-rfncpi"><!--[-->`);
    const each_array = ensure_array_like(data.cities);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let c = each_array[$$index];
      $$renderer2.push(`<li class="city-card svelte-rfncpi"><a${attr("href", `/city/${c.citySlug}`)} class="svelte-rfncpi"><div class="city-top svelte-rfncpi"><span class="city-name svelte-rfncpi">${escape_html(c.city)}</span> <span class="city-badge svelte-rfncpi">${escape_html(c.stationCount.toLocaleString())}</span></div> <div class="city-sub svelte-rfncpi">View charging stations <span class="city-arrow svelte-rfncpi">›</span></div></a></li>`);
    }
    $$renderer2.push(`<!--]--></ul></main>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-lHK1qSko.js.map
