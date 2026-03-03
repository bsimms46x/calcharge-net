<script lang="ts">
  let { data } = $props();

  type AffiliateTile = {
    title: string;
    blurb: string;
    image_url: string | null;
    destination_url: string;
  };

  type CountyTile = {
    name: string;
    slug: string;
    cityCount: number;
    stationCount: number;
    topCity: string;
    imageUrl?: string;
    density: number;
    dcFastTotal: number;
  };

  const injectEvery = <T,>(items: T[], affiliates: AffiliateTile[], every = 10) => {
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
    while (sponsoredCount < 3 && affiliates.length > 0 && loop < 10) {
      const item = affiliates[(ai + loop) % affiliates.length];
      const insertPos = Math.min(out.length, Math.max(1, Math.floor(((loop + 1) * out.length) / (3 + 1))));
      out.splice(insertPos, 0, { type: 'affiliate', item, affIdx: sponsoredCount++ });
      loop++;
    }
    return out;
  };

  const featuredCounties = $derived.by(() => {
    return (data.featuredCounties ?? []) as CountyTile[];
  });

  const remainingCounties = $derived.by(() => {
    const selected = new Set((featuredCounties ?? []).map((c: CountyTile) => c.name));
    return (data.counties ?? []).filter((c: CountyTile) => !selected.has(c.name));
  });

  const tiles = $derived(injectEvery(remainingCounties, data.affiliateItems, 10));
</script>

<svelte:head>
  <title>EV Charging by County | calcharge.net</title>
  <meta name="description" content="Explore EV charging stations by county across California. Compare station counts, connector types, and networks across Alameda, Santa Clara, San Francisco, and more." />
</svelte:head>

<main class="container">
  <h1>Counties</h1>

  {#if featuredCounties.length}
    <p class="section-kicker">Featured counties</p>
    <section class="featured-wrap" aria-label="Featured counties">
      <div class="featured-row">
        {#if featuredCounties[0]}
          <a class="featured-card" href={`/cities/county/${featuredCounties[0].slug}`} style={featuredCounties[0].imageUrl ? `background-image: linear-gradient(135deg, rgba(7,89,133,.2), rgba(14,165,233,.25)), url('${featuredCounties[0].imageUrl}')` : ''}>
            <div class="featured-overlay">
              <h2>{featuredCounties[0].name}</h2>
              <p>{featuredCounties[0].stationCount.toLocaleString()} stations • {featuredCounties[0].cityCount} cities</p>
            </div>
          </a>
        {/if}
        {#if featuredCounties[1]}
          <a class="featured-card" href={`/cities/county/${featuredCounties[1].slug}`} style={featuredCounties[1].imageUrl ? `background-image: linear-gradient(135deg, rgba(7,89,133,.2), rgba(14,165,233,.25)), url('${featuredCounties[1].imageUrl}')` : ''}>
            <div class="featured-overlay">
              <h2>{featuredCounties[1].name}</h2>
              <p>{featuredCounties[1].stationCount.toLocaleString()} stations • {featuredCounties[1].cityCount} cities</p>
            </div>
          </a>
        {/if}
      </div>
    </section>
  {/if}

  <div class="meta-row">
    <span></span>
    <span class="total-badge">Total: {data.counties.length.toLocaleString()}</span>
  </div>

  <ul class="cities">
    {#each tiles as tile}
      {#if tile.type === 'item'}
        {@const county = tile.item as CountyTile}
        <li class="city-card grid-card">
          <a href={`/cities/county/${county.slug}`}>
            <div class="city-top">
              <span class="city-name">{county.name}</span>
              <span class="city-badge">{county.stationCount.toLocaleString()}</span>
            </div>
            <div class="mt-2 flex flex-wrap gap-1.5">
              <span class="meta-chip">Top city: {county.topCity}</span>
              <span class="meta-chip">Density: {county.density}/city</span>
              <span class="meta-chip dc">DC fast {county.dcFastTotal}</span>
            </div>
            <div class="city-sub">{county.cityCount} mapped cities <span class="city-arrow">›</span></div>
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
  {#if data.affiliateItems?.length}
    <p class="mt-4 text-xs text-slate-500">Affiliate disclosure: calcharge may earn from qualifying purchases.</p>
  {/if}
</main>

<style>
  .container { max-width: 1100px; margin: 2rem auto; padding: 0 1rem; font-family: Inter, system-ui, sans-serif; }
  h1 { font-size: 1.9rem; font-weight: 800; color: #0b1f3a; margin: .4rem 0 .5rem; }
  .section-kicker { margin:.2rem 0 .45rem; font-size:.82rem; font-weight:700; color:#64748b; text-transform:uppercase; letter-spacing:.03em; }
  .featured-wrap { margin: .25rem 0 1rem; }
  .featured-row { display:grid; grid-template-columns: 1fr 1fr; gap:.7rem; }
  .featured-card { display:block; position:relative; overflow:hidden; border-radius:12px; border:1px solid #dbeafe; color:#fff; text-decoration:none; min-height:170px; background: linear-gradient(135deg,#075985,#0ea5e9); background-size: cover; background-position: center; }
  .featured-overlay { position:absolute; inset:auto 0 0 0; padding:.75rem .85rem; background:linear-gradient(180deg, rgba(2,6,23,0), rgba(2,6,23,.72)); }
  .featured-card h2 { margin:0; color:#fff; font-weight:800; font-size:1.1rem; }
  .featured-card p { margin:.3rem 0 0; color:#e2e8f0; font-size:.8rem; }
  .meta-row { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin-bottom: 1rem; }
  .total-badge { background: #1591D7; color: #fff; font-size: .75rem; font-weight: 700; border-radius: 999px; padding: .35rem .6rem; }
  .cities { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: .75rem; }
  .cities li { border: 1px solid #ddd; border-radius: 10px; }
  .cities a { display: block; padding: .9rem 1rem; text-decoration: none; color: inherit; }
  .city-card { background: linear-gradient(180deg, #fff, #f8fafc); transition: all .18s ease; }
  .city-card:hover { transform: translateY(-2px); border-color: #bfdbfe; box-shadow: 0 8px 20px rgba(15,23,42,.07); }
  .city-top { display: flex; align-items: center; justify-content: space-between; gap: .75rem; }
  .city-name { font-size: 1.02rem; font-weight: 800; color: #0b1f3a; }
  .city-sub { margin-top: .35rem; font-size: .78rem; color: #64748b; display: flex; align-items: center; gap: .2rem; }
  .city-arrow { font-size: 1rem; line-height: 1; color: #94a3b8; }
  .city-badge { background: #1591D7; color: #fff; font-size: .72rem; font-weight: 700; line-height: 1; padding: .35rem .5rem; border-radius: 999px; box-shadow: 0 2px 8px rgba(21,145,215,.28); }
  .grid-card { min-height: 170px; }
  .affiliate-card { border:1px solid #dbeafe; border-radius:10px; padding:.9rem; background:#fff; display:flex; flex-direction:column; gap:.4rem; }
  .affiliate-card img { width:100%; max-height:90px; object-fit:contain; border-radius:8px; background:#f8fafc; }
  .affiliate-card h3 { margin:0; font-size:.92rem; color:#0b1f3a; }
  .affiliate-card p { margin:0; font-size:.78rem; color:#475569; }
  .affiliate-card a { margin-top:auto; font-size:.8rem; font-weight:700; color:#1591D7; text-decoration:underline; }
  .sponsored { font-size:.65rem; font-weight:700; text-transform:uppercase; color:#64748b; }
  .meta-chip { font-size:.66rem; font-weight:700; color:#334155; background:#f1f5f9; border-radius:999px; padding:.2rem .45rem; }
  .meta-chip.dc { background:#ecfdf5; color:#047857; }
  @media (max-width: 768px) {
    .featured-row { grid-template-columns: 1fr; }
    .grid-card { min-height: auto; }
    .affiliate-card[data-aff-idx]:not([data-aff-idx="0"]):not([data-aff-idx="1"]) { display:none; }
    .affiliate-card h3, .affiliate-card p { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  }
</style>
