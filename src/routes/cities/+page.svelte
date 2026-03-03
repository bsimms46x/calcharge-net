<script lang="ts">
  let { data } = $props();

  type AffiliateTile = {
    title: string;
    blurb: string;
    image_url: string | null;
    destination_url: string;
  };

  type StationConnector = { connector_type: string | null };
  type CityTile = {
    city: string;
    state: string;
    citySlug: string;
    stateSlug: string;
    stationCount: number;
    topNetworks?: string[];
    topConnectors?: string[];
    dcFastTotal?: number;
    imageUrl?: string;
  };

  const pageUrl = (p: number) => {
    const params = new URLSearchParams();
    if (data.q) params.set('q', data.q);
    if (data.connector) params.set('connector', data.connector);
    params.set('page', String(p));
    return `/cities?${params.toString()}`;
  };

  const cityPageUrl = (p: number) => {
    const params = new URLSearchParams();
    params.set('cityPage', String(p));
    return `/cities?${params.toString()}`;
  };

  const injectEvery = <T,>(items: T[], affiliates: AffiliateTile[], every: number) => {
    if (!affiliates?.length) return items.map((item) => ({ type: 'item', item }));
    const out: Array<{ type: 'item'; item: T } | { type: 'affiliate'; item: AffiliateTile; affIdx: number }> = [];
    let ai = 0;
    let sponsoredCount = 0;
    items.forEach((item, idx) => {
      out.push({ type: 'item', item });
      if ((idx + 1) % every === 0 && ai < affiliates.length) {
        out.push({ type: 'affiliate', item: affiliates[ai++], affIdx: sponsoredCount++ });
      }
    });
    if (ai < affiliates.length) {
      out.push({ type: 'affiliate', item: affiliates[ai++], affIdx: sponsoredCount++ });
    }
    let loop = 0;
    while (sponsoredCount < 4 && affiliates.length > 0 && loop < 10) {
      const item = affiliates[(ai + loop) % affiliates.length];
      out.push({ type: 'affiliate', item, affIdx: sponsoredCount++ });
      loop++;
    }
    return out;
  };

  const featuredCities = $derived.by(() => {
    if (data.mode !== 'cities') return [];
    return (data.featuredCities ?? []) as CityTile[];
  });

  const remainingCities = $derived.by(() => {
    if (data.mode !== 'cities') return [];
    const featuredNames = new Set((featuredCities ?? []).map((c: CityTile) => c.city));
    return (data.cities ?? []).filter((c: CityTile) => !featuredNames.has(c.city));
  });

  const cityTiles = $derived(data.mode === 'cities' ? injectEvery(remainingCities, data.affiliateItems, 10) : []);
  const stationTiles = $derived(data.mode === 'search' ? injectEvery(data.stations, data.affiliateItems, 7) : []);

  const connectorNames = (connectors: StationConnector[] = []) =>
    [...new Set(connectors.map((connector) => connector.connector_type).filter((value): value is string => Boolean(value)))];

</script>

<svelte:head>
  <title>EV Charging by City | calcharge.net</title>
  <meta name="description" content="Browse EV charging stations by city across California. Find chargers near you with connector type filters, network info, and station counts per city." />
</svelte:head>

<main class="container">
  <h1>Cities</h1>

  <form method="GET" class="search-wrap">
    <div class="search">
      <input name="q" value={data.q} placeholder="Search by station, city, state, network" />
      <select name="connector" value={data.connector}>
        <option value="">All connectors</option>
        {#each data.connectorOptions as option}
          <option value={option}>{option}</option>
        {/each}
      </select>
      <button type="submit">Search</button>
    </div>
  </form>
  <p class="mt-2 text-sm"><span class="connector-link">Featured cities</span></p>

  {#if data.mode === 'cities'}
    {#if featuredCities.length}
      <section class="featured-wrap" aria-label="Featured cities">
        <div class="featured-grid">
          {#if featuredCities[0]}
            <a class="featured-card featured-main" href={`/city/${featuredCities[0].stateSlug}/${featuredCities[0].citySlug}`} style={featuredCities[0].imageUrl ? `background-image: linear-gradient(135deg, rgba(3,105,161,.25), rgba(14,165,233,.2)), url('${featuredCities[0].imageUrl}')` : ''}>
              <div class="featured-overlay">
                <h2>{featuredCities[0].city}</h2>
                <p>{featuredCities[0].stationCount.toLocaleString()} stations</p>
              </div>
            </a>
          {/if}

          <div class="featured-side">
            {#if featuredCities[1]}
              <a class="featured-card" href={`/city/${featuredCities[1].stateSlug}/${featuredCities[1].citySlug}`} style={featuredCities[1].imageUrl ? `background-image: linear-gradient(135deg, rgba(3,105,161,.25), rgba(14,165,233,.2)), url('${featuredCities[1].imageUrl}')` : ''}>
                <div class="featured-overlay">
                  <h3>{featuredCities[1].city}</h3>
                  <p>{featuredCities[1].stationCount.toLocaleString()} stations</p>
                </div>
              </a>
            {/if}
            <div class="featured-mini-row">
              {#if featuredCities[2]}
                <a class="featured-card featured-mini" href={`/city/${featuredCities[2].stateSlug}/${featuredCities[2].citySlug}`} style={featuredCities[2].imageUrl ? `background-image: linear-gradient(135deg, rgba(3,105,161,.25), rgba(14,165,233,.2)), url('${featuredCities[2].imageUrl}')` : ''}>
                  <div class="featured-overlay">
                    <h3>{featuredCities[2].city}</h3>
                  </div>
                </a>
              {/if}
              {#if featuredCities[3]}
                <a class="featured-card featured-mini" href={`/city/${featuredCities[3].stateSlug}/${featuredCities[3].citySlug}`} style={featuredCities[3].imageUrl ? `background-image: linear-gradient(135deg, rgba(3,105,161,.25), rgba(14,165,233,.2)), url('${featuredCities[3].imageUrl}')` : ''}>
                  <div class="featured-overlay">
                    <h3>{featuredCities[3].city}</h3>
                  </div>
                </a>
              {/if}
            </div>
          </div>
        </div>
      </section>
    {/if}

    <div class="meta-row">
      <span></span>
      <span class="total-badge">Total: {data.cityTotal.toLocaleString()}</span>
    </div>
    <ul class="cities">
      {#each cityTiles as tile}
        {#if tile.type === 'item'}
          {@const city = tile.item as CityTile}
          <li class="city-card grid-card">
            <a href={`/city/${city.citySlug}`}>
              <div class="city-top">
                <span class="city-name">{city.city}</span>
                <span class="city-badge">{city.stationCount.toLocaleString()}</span>
              </div>
              <div class="mt-2 flex flex-wrap gap-1.5">
                {#each (city.topNetworks ?? []).slice(0,2) as n}
                  <span class="meta-chip">{n}</span>
                {/each}
              </div>
              <div class="mt-2 flex flex-wrap gap-1.5">
                {#each (city.topConnectors ?? []).slice(0,3) as c}
                  <span class="meta-chip connector">{c}</span>
                {/each}
                <span class="meta-chip dc">DC fast {city.dcFastTotal}</span>
              </div>
              <div class="city-sub">View charging stations <span class="city-arrow">›</span></div>
            </a>
          </li>
        {:else}
          {@const ad = tile.item as AffiliateTile}
          <li class="affiliate-card grid-card" data-aff-idx={0}>
            <span class="sponsored">Sponsored</span>
            {#if ad.image_url}<img src={ad.image_url} alt={ad.title} loading="lazy" />{/if}
            <h3>{ad.title}</h3>
            <p>{ad.blurb ?? 'Recommended EV charging essential.'}</p>
            <a href={ad.destination_url} target="_blank" rel="sponsored nofollow noopener noreferrer">View on Amazon</a>
          </li>
        {/if}
      {/each}
    </ul>
    <nav class="pager">
      {#if data.cityPage > 1}
        <a href={cityPageUrl(data.cityPage - 1)}>← Prev</a>
      {/if}
      <span>Page {data.cityPage} / {data.cityTotalPages}</span>
      {#if data.cityPage < data.cityTotalPages}
        <a href={cityPageUrl(data.cityPage + 1)}>Next →</a>
      {/if}
    </nav>
  {:else}
    <div class="meta-row">
      <span></span>
      <span class="total-badge">Total: {data.total.toLocaleString()}</span>
    </div>
    <ul class="grid">
      {#each stationTiles as tile}
        {#if tile.type === 'item'}
          {@const s = tile.item as { slugId: string; id: number; station_name: string | null; city: string | null; ev_network: string | null; ev_level2_evse_num: number | null; ev_dc_fast_num: number | null; ev_station_connectors?: StationConnector[] }}
          <li class="station-card grid-card">
            <a href={`/station/${s.slugId}`}>
              <div class="card-top">
                <h2 class="station-name">{s.station_name ?? `Station #${s.id}`}</h2>
                <span class="view-chip">View</span>
              </div>
              <p class="city-line">{s.city}</p>
              <p><span class="pill pill-network">{s.ev_network ?? 'Unknown network'}</span></p>
              <div class="metrics-row">
                <span class="metric">⚡ L2 {s.ev_level2_evse_num ?? 0}</span>
                <span class="metric">🔋 DC {s.ev_dc_fast_num ?? 0}</span>
                <span class="metric">🔌 {(s.ev_station_connectors ?? []).length}</span>
              </div>
              <div class="mt-2 flex flex-wrap gap-2">
                {#each connectorNames(s.ev_station_connectors).slice(0, 3) as connector, i}
                  <span class={`pill ${['pill-cyan', 'pill-sky', 'pill-emerald', 'pill-teal', 'pill-indigo'][i % 5]}`}>{connector}</span>
                {/each}
              </div>
            </a>
          </li>
        {:else}
          {@const ad = tile.item as AffiliateTile}
          <li class="affiliate-card grid-card" data-aff-idx={0}>
            <span class="sponsored">Sponsored</span>
            {#if ad.image_url}<img src={ad.image_url} alt={ad.title} loading="lazy" />{/if}
            <h3>{ad.title}</h3>
            <p>{ad.blurb ?? 'Recommended EV charging essential.'}</p>
            <a href={ad.destination_url} target="_blank" rel="sponsored nofollow noopener noreferrer">View on Amazon</a>
          </li>
        {/if}
      {/each}
    </ul>

    <nav class="pager">
      {#if data.page > 1}
        <a href={pageUrl(data.page - 1)}>← Prev</a>
      {/if}
      <span>Page {data.page} / {data.totalPages}</span>
      {#if data.page < data.totalPages}
        <a href={pageUrl(data.page + 1)}>Next →</a>
      {/if}
    </nav>
  {/if}
  {#if data.affiliateItems?.length}
    <p class="mt-4 text-xs text-slate-500">Affiliate disclosure: calcharge may earn from qualifying purchases.</p>
  {/if}
</main>

<style>
  .container { max-width: 1100px; margin: 2rem auto; padding: 0 1rem; font-family: Inter, system-ui, sans-serif; }
  h1 { font-size: 1.9rem; font-weight: 800; color: #0b1f3a; margin-bottom: .5rem; }
  .featured-wrap { margin: .85rem 0 1rem; }
  .featured-grid { display: grid; grid-template-columns: 2fr 1fr; gap: .7rem; }
  .featured-side { display: grid; grid-template-rows: 1fr auto; gap: .7rem; }
  .featured-mini-row { display: grid; grid-template-columns: 1fr 1fr; gap: .7rem; }
  .featured-card { position: relative; overflow: hidden; border-radius: 12px; min-height: 120px; background: linear-gradient(135deg, #0369a1, #0ea5e9); background-size: cover; background-position: center; border: 1px solid #dbeafe; text-decoration: none; color: #fff; }
  .featured-main { min-height: 250px; }
  .featured-mini { min-height: 74px; }
  .featured-overlay { position: absolute; inset: auto 0 0 0; padding: .65rem .75rem; background: linear-gradient(180deg, rgba(2,6,23,0), rgba(2,6,23,.7)); }
  .featured-overlay h2, .featured-overlay h3 { margin: 0; color: #fff; font-weight: 800; }
  .featured-overlay h2 { font-size: 1.18rem; }
  .featured-overlay h3 { font-size: .95rem; }
  .featured-overlay p { margin: .15rem 0 0; font-size: .78rem; color: #e2e8f0; }
  .search-wrap { margin: 1rem 0; }
  .search {
    display: grid;
    grid-template-columns: 1fr 220px auto;
    gap: .5rem;
    background: #f8fafc;
    border: 1px solid #dbeafe;
    border-radius: 12px;
    padding: .6rem;
  }
  input, select { width: 100%; padding: .65rem .7rem; border: 1px solid #cbd5e1; border-radius: 8px; background: #fff; }
  button { padding: .65rem 1rem; border-radius: 8px; background: #68AA19; color: #fff; font-weight: 600; }
  .grid { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1rem; }
  .cities { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: .75rem; }
  .cities li { border: 1px solid #ddd; border-radius: 10px; }
  .cities a { display: block; padding: .9rem 1rem; text-decoration: none; color: inherit; }
  .city-card { background: linear-gradient(180deg, #fff, #f8fafc); transition: all .18s ease; }
  .city-card:hover { transform: translateY(-2px); border-color: #bfdbfe; box-shadow: 0 8px 20px rgba(15,23,42,.07); }
  .city-top { display: flex; align-items: center; justify-content: space-between; gap: .75rem; }
  .city-name { font-size: 1.02rem; font-weight: 800; color: #0b1f3a; }
  .city-sub { margin-top: .35rem; font-size: .78rem; color: #64748b; display: flex; align-items: center; gap: .2rem; }
  .city-arrow { font-size: 1rem; line-height: 1; color: #94a3b8; }
  .city-badge {
    background: #1591D7;
    color: #fff;
    font-size: .72rem;
    font-weight: 700;
    line-height: 1;
    padding: .35rem .5rem;
    border-radius: 999px;
    box-shadow: 0 2px 8px rgba(21,145,215,.28);
  }
  li { border: 1px solid #ddd; border-radius: 10px; }
  li a { display: block; padding: 1rem; color: inherit; text-decoration: none; }
  .station-card { background: linear-gradient(180deg, #fff, #f8fafc); transition: all .18s ease; }
  .station-card:hover { transform: translateY(-2px); border-color: #bfdbfe; box-shadow: 0 8px 20px rgba(15,23,42,.07); }
  .card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: .6rem; }
  .view-chip { font-size: .68rem; font-weight: 700; color: #334155; background: #eef2ff; border-radius: 999px; padding: .25rem .45rem; }
  .city-line { color: #475569; margin: .15rem 0 .45rem; }
  .metrics-row { margin-top: .55rem; display: flex; flex-wrap: wrap; gap: .45rem; }
  .metric { font-size: .72rem; color: #334155; background: #f1f5f9; border-radius: 999px; padding: .25rem .5rem; font-weight: 600; }
  h2 { font-size: 1rem; margin: 0 0 .35rem; }
  .station-name { font-weight: 700; font-size: .95rem; color: #0b1f3a; }
  .connector-link {
    display: inline-flex;
    align-items: center;
    color: #475569;
    text-decoration: none;
    font-size: .88rem;
    font-weight: 600;
  }
  .pill { font-size: .72rem; line-height: 1; padding: .35rem .55rem; border-radius: 999px; font-weight: 700; }
  .pill-l2 { background: #e8f5fc; color: #1591D7; }
  .pill-dc { background: #dcfce7; color: #15803d; }
  .pill-network { background: #f1f5f9; color: #334155; }
  .pill-cyan { background: #ecfeff; color: #0e7490; }
  .pill-sky { background: #f0f9ff; color: #0369a1; }
  .pill-emerald { background: #ecfdf5; color: #047857; }
  .pill-teal { background: #f0fdfa; color: #0f766e; }
  .pill-indigo { background: #eef2ff; color: #4338ca; }
  .meta-row { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin-bottom: 1rem; }
  .meta { color: #555; }
  .total-badge {
    background: #1591D7;
    color: #fff;
    font-size: .75rem;
    font-weight: 700;
    border-radius: 999px;
    padding: .35rem .6rem;
  }
  .grid-card { min-height: 170px; }
  .affiliate-card { border:1px solid #dbeafe; border-radius:10px; padding:.9rem; background:#fff; display:flex; flex-direction:column; gap:.4rem; }
  .affiliate-card img { width:100%; max-height:90px; object-fit:contain; border-radius:8px; background:#f8fafc; }
  .affiliate-card h3 { margin:0; font-size:.92rem; color:#0b1f3a; }
  .affiliate-card p { margin:0; font-size:.78rem; color:#475569; }
  .affiliate-card a { margin-top:auto; font-size:.8rem; font-weight:700; color:#1591D7; text-decoration:underline; }
  .sponsored { font-size:.65rem; font-weight:700; text-transform:uppercase; color:#64748b; }
  .meta-chip { font-size:.66rem; font-weight:700; color:#334155; background:#f1f5f9; border-radius:999px; padding:.2rem .45rem; }
  .meta-chip.connector { background:#ecfeff; color:#0e7490; }
  .meta-chip.dc { background:#ecfdf5; color:#047857; }
  .pager { margin-top: 1rem; display: flex; gap: 1rem; align-items: center; }

  @media (max-width: 768px) {
    .search { grid-template-columns: 1fr; }
    .featured-grid { grid-template-columns: 1fr; }
    .featured-side { grid-template-rows: auto; }
    .featured-main { min-height: 180px; }
    .grid-card { min-height: auto; }
    .affiliate-card[data-aff-idx]:not([data-aff-idx="0"]):not([data-aff-idx="1"]) { display:none; }
    .affiliate-card h3, .affiliate-card p { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  }
</style>
