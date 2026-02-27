import { T as head, Y as ensure_array_like } from './index-BrS9Qg4I.js';
import { k as escape_html, q as attr } from './attributes-B1PJBKSq.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    head("55l82p", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>EV Connector Types | BayCharge.net</title>`);
      });
      $$renderer3.push(`<meta name="description" content="Browse EV charging connector types and see how many station locations support each connector."/>`);
    });
    $$renderer2.push(`<main class="container svelte-55l82p"><h1 class="svelte-55l82p">Connector Types</h1> <p class="sub svelte-55l82p">Pick a connector to see stations that support your vehicle.</p> <div class="meta-row svelte-55l82p"><span></span> <span class="total-badge svelte-55l82p">Total: ${escape_html(data.connectors.length.toLocaleString())}</span></div> <ul class="connectors svelte-55l82p"><!--[-->`);
    const each_array = ensure_array_like(data.connectors);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let c = each_array[$$index];
      $$renderer2.push(`<li class="connector-card svelte-55l82p"><a${attr("href", `/cities?connector=${encodeURIComponent(c.name)}`)} class="svelte-55l82p"><div class="connector-top svelte-55l82p"><h2 class="svelte-55l82p">${escape_html(c.name)}</h2> <span class="connector-badge svelte-55l82p">${escape_html(c.stationCount.toLocaleString())}</span></div> <div class="connector-sub svelte-55l82p">Compatible station locations <span class="connector-arrow svelte-55l82p">›</span></div></a></li>`);
    }
    $$renderer2.push(`<!--]--></ul></main>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-DQoOzkWQ.js.map
