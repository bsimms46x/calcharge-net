import { h as head, X as ensure_array_like } from './index-zn2GAhdb.js';
import { e as escape_html, a as attr } from './attributes-BkpMuMEJ.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    head("cd8bcj", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Counties | BayCharge.net</title>`);
      });
    });
    $$renderer2.push(`<main class="container svelte-cd8bcj"><h1 class="svelte-cd8bcj">Counties</h1> <div class="meta-row svelte-cd8bcj"><span></span> <span class="total-badge svelte-cd8bcj">Total: ${escape_html(data.counties.length.toLocaleString())}</span></div> <ul class="cities svelte-cd8bcj"><!--[-->`);
    const each_array = ensure_array_like(data.counties);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let c = each_array[$$index];
      $$renderer2.push(`<li class="city-card svelte-cd8bcj"><a${attr("href", `/cities/county/${c.slug}`)} class="svelte-cd8bcj"><div class="city-top svelte-cd8bcj"><span class="city-name svelte-cd8bcj">${escape_html(c.name)}</span> <span class="city-badge svelte-cd8bcj">${escape_html(c.stationCount.toLocaleString())}</span></div> <div class="city-sub svelte-cd8bcj">${escape_html(c.cityCount)} mapped cities <span class="city-arrow svelte-cd8bcj">›</span></div></a></li>`);
    }
    $$renderer2.push(`<!--]--></ul></main>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-CfZpDiIl.js.map
