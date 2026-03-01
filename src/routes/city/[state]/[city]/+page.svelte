<script lang="ts">
  let { data } = $props();

  const citySlug = data.city.toLowerCase().replaceAll(' ', '-');
  const stateSlug = data.state.toLowerCase();

  const breadcrumbItems = [
    { name: 'Home', url: 'https://baycharge.net/' },
    { name: 'Cities', url: 'https://baycharge.net/cities' },
    { name: data.state.toUpperCase(), url: `https://baycharge.net/cities?state=${stateSlug.toUpperCase()}` },
    { name: data.city, url: `https://baycharge.net/city/${stateSlug}/${citySlug}` }
  ];

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url
    }))
  };
  const pageUrl = (p: number) => {
    const params = new URLSearchParams();
    if (data.q) params.set('q', data.q);
    if (data.connector) params.set('connector', data.connector);
    params.set('page', String(p));
    return `/city/${data.state.toLowerCase()}/${citySlug}?${params.toString()}`;
  };

  const injectEvery = (items: any[], affiliates: any[], every = 7) => {
    if (!affiliates?.length) return items.map((item) => ({ type: 'item', item }));
    const out: any[] = [];
    let ai = 0;
    let sponsoredCount = 0;
    items.forEach((item, idx) => {
      out.push({ type: 'item', item });
      if ((idx + 1) % every === 0 && ai < affiliates.length) out.push({ type: 'affiliate', item: affiliates[ai++], affIdx: sponsoredCount++ });
    });
    if (ai < affiliates.length) out.push({ type: 'affiliate', item: affiliates[ai], affIdx: sponsoredCount++ });
    return out;
  };

  const tiles = $derived(injectEvery(data.stations, data.affiliateItems, 7));
</script>

<svelte:head>
  <title>EV Charging in {data.city}, {data.state.toUpperCase()} | BayCharge</title>
  <meta name="description" content={`Find EV charging stations in ${data.city}, ${data.state.toUpperCase()}. Browse ${data.total ?? ''} charging locations with connector types, networks, and real-time availability.`} />
  <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
</svelte:head>

<main class="container">
  <nav class="breadcrumbs" aria-label="Breadcrumb">
    <a href="/">Home</a><span>›</span><a href="/cities">Cities</a><span>›</span><span>{data.state.toUpperCase()}</span><span>›</span><span aria-current="page">{data.city}</span>
  </nav>
  <section class="city-hero" style={data.heroImageUrl ? `background-image: linear-gradient(135deg, rgba(2,6,23,.3), rgba(2,6,23,.55)), url('${data.heroImageUrl}')` : ''}>
    <div class="city-hero-overlay">
      <div class="title-row">
        <h1>{data.city}</h1>
        <span class="total-badge">Total: {data.total.toLocaleString()}</span>
      </div>
    </div>
  </section>

  <form method="GET" class="search-wrap">
    <div class="search">
      <input name="q" value={data.q} placeholder="Search this city by station or network" />
      <select name="connector" value={data.connector}>
        <option value="">All connectors</option>
        {#each data.connectorOptions as option}
          <option value={option}>{option}</option>
        {/each}
      </select>
      <button type="submit">Search</button>
    </div>
  </form>

  <ul class="grid">
    {#each tiles as tile}
      {#if tile.type === 'item'}
        {@const s = tile.item}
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
              {#each [...new Set((s.ev_station_connectors ?? []).map((c: any) => c.connector_type).filter(Boolean))].slice(0,3) as connector, i}
                <span class={`pill ${['pill-cyan', 'pill-sky', 'pill-emerald', 'pill-teal', 'pill-indigo'][i % 5]}`}>{connector}</span>
              {/each}
            </div>
          </a>
        </li>
      {:else}
        <li class="affiliate-card grid-card" data-aff-idx={tile.affIdx}>
          <span class="sponsored">Sponsored</span>
          {#if tile.item.image_url}<img src={tile.item.image_url} alt={tile.item.title} loading="lazy" />{/if}
          <h3>{tile.item.title}</h3>
          <p>{tile.item.blurb ?? 'Recommended EV charging essential.'}</p>
          <a href={tile.item.destination_url} target="_blank" rel="sponsored nofollow noopener noreferrer">View on Amazon</a>
        </li>
      {/if}
    {/each}
  </ul>
  {#if data.affiliateItems?.length}
    <p class="mt-4 text-xs text-slate-500">Affiliate disclosure: BayCharge may earn from qualifying purchases.</p>
  {/if}

  <nav class="pager">
    {#if data.page > 1}
      <a href={pageUrl(data.page - 1)}>← Prev</a>
    {/if}
    <span>Page {data.page} / {data.totalPages}</span>
    {#if data.page < data.totalPages}
      <a href={pageUrl(data.page + 1)}>Next →</a>
    {/if}
  </nav>
</main>

<style>
  .container { max-width: 1100px; margin: 2rem auto; padding: 0 1rem; font-family: Inter, system-ui, sans-serif; }
  .breadcrumbs { display:flex; flex-wrap:wrap; align-items:center; gap:.45rem; margin-bottom:.35rem; font-size:.82rem; color:#64748b; }
  .breadcrumbs a { color:#0b75b9; text-decoration:none; }
  .breadcrumbs a:hover { text-decoration:underline; }
  .city-hero { margin: .4rem 0 .9rem; border-radius: 14px; min-height: 220px; border: 1px solid #dbeafe; background: linear-gradient(135deg,#0369a1,#0ea5e9); background-size: cover; background-position: center; display:flex; align-items:flex-end; overflow:hidden; }
  .city-hero-overlay { width:100%; padding: .95rem 1rem; background: linear-gradient(180deg, rgba(2,6,23,0), rgba(2,6,23,.72)); }
  .title-row { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin-bottom: .25rem; }
  h1 { font-size: 1.9rem; font-weight: 800; color: #fff; }
  .total-badge {
    background: #1591D7;
    color: #fff;
    font-size: .78rem;
    font-weight: 700;
    border-radius: 999px;
    padding: .4rem .65rem;
    line-height: 1;
  }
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
  .pill { font-size: .72rem; line-height: 1; padding: .35rem .55rem; border-radius: 999px; font-weight: 700; }
  .pill-l2 { background: #e8f5fc; color: #1591D7; }
  .pill-dc { background: #dcfce7; color: #15803d; }
  .pill-network { background: #f1f5f9; color: #334155; }
  .pill-cyan { background: #ecfeff; color: #0e7490; }
  .pill-sky { background: #f0f9ff; color: #0369a1; }
  .pill-emerald { background: #ecfdf5; color: #047857; }
  .pill-teal { background: #f0fdfa; color: #0f766e; }
  .pill-indigo { background: #eef2ff; color: #4338ca; }
  .grid-card { min-height: 180px; }
  .affiliate-card { border:1px solid #dbeafe; border-radius:10px; padding:.9rem; background:#fff; display:flex; flex-direction:column; gap:.4rem; }
  .affiliate-card img { width:100%; max-height:90px; object-fit:contain; border-radius:8px; background:#f8fafc; }
  .affiliate-card h3 { margin:0; font-size:.92rem; color:#0b1f3a; }
  .affiliate-card p { margin:0; font-size:.78rem; color:#475569; }
  .affiliate-card a { margin-top:auto; font-size:.8rem; font-weight:700; color:#1591D7; text-decoration:underline; }
  .sponsored { font-size:.65rem; font-weight:700; text-transform:uppercase; color:#64748b; }
  .pager { margin-top: 1rem; display: flex; gap: 1rem; align-items: center; }

  @media (max-width: 768px) {
    .search { grid-template-columns: 1fr; }
    .grid-card { min-height: auto; }
    .affiliate-card[data-aff-idx]:not([data-aff-idx="0"]) { display:none; }
    .affiliate-card h3, .affiliate-card p { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  }
</style>
