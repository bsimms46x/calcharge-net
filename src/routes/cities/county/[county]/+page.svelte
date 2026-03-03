<script lang="ts">
  let { data } = $props();

  const countySlug = data.countyName.toLowerCase().replaceAll(' ', '-');
  const countyHeroPool = data.countyHeroPool ?? [];

  const hashCounty = (name: string) => {
    let h = 0;
    for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    return h;
  };

  const countyHeroImage = data.countyHeroImageUrl || countyHeroPool[hashCounty(countySlug) % countyHeroPool.length];

  const breadcrumbItems = [
    { name: 'Home', url: 'https://calcharge.net/' },
    { name: 'Counties', url: 'https://calcharge.net/counties' },
    { name: `${data.countyName} County`, url: `https://calcharge.net/cities/county/${countySlug}` }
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

  type AffiliateTile = {
    title: string;
    blurb: string;
    image_url: string | null;
    destination_url: string;
  };

  const injectEvery = <T,>(items: T[], affiliates: AffiliateTile[], every = 10) => {
    if (!affiliates?.length) return items.map((item) => ({ type: 'item', item }));
    const out: Array<{ type: 'item'; item: T } | { type: 'affiliate'; item: AffiliateTile; affIdx: number }> = [];
    let ai = 0;
    let sponsoredCount = 0;
    items.forEach((item, idx) => {
      out.push({ type: 'item', item });
      if ((idx + 1) % every === 0 && ai < affiliates.length) out.push({ type: 'affiliate', item: affiliates[ai++], affIdx: sponsoredCount++ });
    });
    if (ai < affiliates.length) out.push({ type: 'affiliate', item: affiliates[ai], affIdx: sponsoredCount++ });
    return out;
  };

  const tiles = $derived(injectEvery(data.cities, data.affiliateItems, 10));
</script>

<svelte:head>
  <title>{data.countyName} County EV Charging | calcharge.net</title>
  <meta name="description" content={`Find EV charging stations across ${data.countyName} County. Browse cities, connector types, and charging networks available throughout ${data.countyName} County, California.`} />
  <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
</svelte:head>

<main class="container">
  <nav class="breadcrumbs" aria-label="Breadcrumb">
    <a href="/">Home</a><span>›</span><a href="/counties">Counties</a><span>›</span><span aria-current="page">{data.countyName} County</span>
  </nav>
  <section class="county-hero" style={`background-image: linear-gradient(135deg, rgba(2,6,23,.3), rgba(2,6,23,.55)), url('${countyHeroImage}')`}>
    <div class="county-hero-overlay">
      <h1>{data.countyName} County</h1>
    </div>
  </section>

  <div class="meta-row">
    <span></span>
    <span class="total-badge">Total: {data.total.toLocaleString()}</span>
  </div>

  <ul class="cities">
    {#each tiles as tile}
      {#if tile.type === 'item'}
        {@const city = tile.item as { citySlug: string; city: string; stationCount: number }}
        <li class="city-card grid-card">
          <a href={`/city/${city.citySlug}`}>
            <div class="city-top">
              <span class="city-name">{city.city}</span>
              <span class="city-badge">{city.stationCount.toLocaleString()}</span>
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
  {#if data.affiliateItems?.length}
    <p class="mt-4 text-xs text-slate-500">Affiliate disclosure: calcharge may earn from qualifying purchases.</p>
  {/if}
</main>

<style>
  .container { max-width: 1100px; margin: 2rem auto; padding: 0 1rem; font-family: Inter, system-ui, sans-serif; }
  .breadcrumbs { display:flex; flex-wrap:wrap; align-items:center; gap:.45rem; margin-bottom:.35rem; font-size:.82rem; color:#64748b; }
  .breadcrumbs a { color:#0b75b9; text-decoration:none; }
  .breadcrumbs a:hover { text-decoration:underline; }
  h1 { font-size: 1.9rem; font-weight: 800; color: #fff; margin: 0; }
  .county-hero { margin: .4rem 0 .9rem; border-radius: 14px; min-height: 210px; border: 1px solid #dbeafe; background: linear-gradient(135deg,#0369a1,#0ea5e9); background-size: cover; background-position: center; display:flex; align-items:flex-end; overflow:hidden; }
  .county-hero-overlay { width:100%; padding: .95rem 1rem; background: linear-gradient(180deg, rgba(2,6,23,0), rgba(2,6,23,.72)); }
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
  @media (max-width: 768px) {
    .grid-card { min-height: auto; }
    .affiliate-card[data-aff-idx]:not([data-aff-idx="0"]) { display:none; }
    .affiliate-card h3, .affiliate-card p { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  }
</style>
