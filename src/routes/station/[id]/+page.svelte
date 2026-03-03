<script lang="ts">
  let { data } = $props();

  type NearbyPlace = {
    name: string;
    category: string;
    distance_m: number;
    openingHours?: string | null;
    cuisine?: string | null;
    hasRestroom?: boolean | null;
    website?: string | null;
  };

  const nearbyPlaces = data.nearbyPlaces as NearbyPlace[];

  const citySlug = (data.station.city ?? '').toLowerCase().replaceAll(' ', '-');
  const stateSlug = (data.station.state ?? '').toLowerCase();
  const cityHref = citySlug && stateSlug ? `/city/${stateSlug}/${citySlug}` : '/cities';

  const breadcrumbItems = [
    { name: 'Home', url: 'https://calcharge.net/' },
    { name: 'Stations', url: 'https://calcharge.net/stations' },
    { name: data.station.city ?? 'City', url: `https://calcharge.net${cityHref}` },
    { name: data.station.station_name ?? `Station ${data.station.id}`, url: `https://calcharge.net/station/${data.canonicalSlugId}` }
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

  const getLat = () => (data.station.latitude ? Number(data.station.latitude) : null);
  const getLng = () => (data.station.longitude ? Number(data.station.longitude) : null);
  const directionsUrl = () => {
    const lat = getLat();
    const lng = getLng();
    return lat && lng ? `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}` : null;
  };
  const embedUrl = () => {
    const lat = getLat();
    const lng = getLng();
    return lat && lng ? `https://www.google.com/maps?q=${lat},${lng}&z=14&output=embed` : null;
  };
</script>

<svelte:head>
  <title>{(data.station.station_name ?? `Station ${data.station.id}`).slice(0, 45)} | calcharge</title>
  <meta name="description" content={`${data.station.station_name ?? 'EV charging station'} in ${data.station.city}, ${data.station.state}. ${data.station.ev_network ?? ''} network with Level 2 and DC fast charging. Get directions and connector details.`} />
  <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
</svelte:head>

<main class="bc-container py-8">
  <nav class="breadcrumbs" aria-label="Breadcrumb">
    <a href="/">Home</a><span>›</span><a href="/stations">Stations</a><span>›</span><a href={cityHref}>{data.station.city}</a><span>›</span><span aria-current="page">{data.station.station_name ?? `Station #${data.station.id}`}</span>
  </nav>
  <div class="mt-4 grid gap-6 lg:grid-cols-[2fr,1fr]">
    <section class="bc-card p-6">
      <h1 class="text-3xl font-bold">{data.station.station_name ?? `Station #${data.station.id}`}</h1>
      <p class="mt-2 text-slate-600">{data.station.street_address}, {data.station.city}, {data.station.state} {data.station.zip}</p>

      <div class="mt-4 flex flex-wrap gap-2">
        <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold">{data.station.ev_network ?? 'Unknown network'}</span>
        <span class="rounded-full bg-[#e8f5fc] px-3 py-1 text-xs font-semibold text-[#1591D7]">L2: {data.station.ev_level2_evse_num ?? 0}</span>
        <span class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">DC Fast: {data.station.ev_dc_fast_num ?? 0}</span>
      </div>

      <div class="mt-6 border-t pt-5">
        <h2 class="text-xl font-semibold">Charging details</h2>
        <div class="mt-3 flex flex-wrap gap-2">
          {#if data.station.ev_station_connectors.length}
            {#each data.station.ev_station_connectors as c, i}
              <a href={`/connectors/${(c.connector_type ?? '').toLowerCase().replaceAll(' ', '-').replaceAll('/', '-')}`} class={`rounded-full px-3 py-1 text-xs font-semibold ${[
                'bg-cyan-50 text-cyan-700',
                'bg-sky-50 text-sky-700',
                'bg-emerald-50 text-emerald-700',
                'bg-teal-50 text-teal-700',
                'bg-indigo-50 text-indigo-700'
              ][i % 5]}`}>
                {c.connector_type ?? 'Unknown connector'}
              </a>
            {/each}
          {:else}
            <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">Connector data unavailable</span>
          {/if}
        </div>
      </div>

      <div class="mt-6 border-t pt-5">
        <h2 class="text-xl font-semibold">Access & pricing</h2>
        <p class="mt-2 text-slate-700">{data.station.access_days_time ?? 'Access hours not provided.'}</p>
        <p class="mt-2 text-slate-700">{data.station.ev_pricing ?? 'Pricing not provided.'}</p>
      </div>

      <details class="mt-6 border-t pt-5" open>
        <summary class="cursor-pointer text-xl font-semibold">Is this station info accurate?</summary>
        <p class="mt-2 text-sm text-slate-600">Quick signal to help us prioritize fixes.</p>

        <div class="mt-2 text-sm text-slate-700">
          {#if data.feedback.total > 0}
            👍 {data.feedback.up} • 👎 {data.feedback.down}
            {#if data.feedback.accuracyPct !== null}
              • Accuracy {data.feedback.accuracyPct}%
            {/if}
          {:else}
            No votes yet.
          {/if}
        </div>

        <form class="mt-3 flex flex-wrap gap-2" method="POST" action="/api/station-feedback">
          <input type="hidden" name="stationId" value={data.station.id} />
          <input type="hidden" name="next" value={`/station/${data.canonicalSlugId}`} />
          <button class={`vote-btn ${data.feedback.userVote === 'up' ? 'vote-btn-selected' : ''}`} name="vote" value="up" type="submit">👍 Accurate</button>
        </form>

        <div class="mt-3">
          <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Needs update reason</p>
          <form class="flex flex-wrap gap-2" method="POST" action="/api/station-feedback">
            <input type="hidden" name="stationId" value={data.station.id} />
            <input type="hidden" name="next" value={`/station/${data.canonicalSlugId}`} />
            <input type="hidden" name="vote" value="down" />
            <button class={`reason-chip ${data.feedback.userVote === 'down' && data.feedback.userReason === 'wrong_status' ? 'reason-chip-selected' : ''}`} name="reason" value="wrong_status" type="submit">Wrong status</button>
            <button class={`reason-chip ${data.feedback.userVote === 'down' && data.feedback.userReason === 'wrong_hours' ? 'reason-chip-selected' : ''}`} name="reason" value="wrong_hours" type="submit">Wrong hours</button>
            <button class={`reason-chip ${data.feedback.userVote === 'down' && data.feedback.userReason === 'wrong_location' ? 'reason-chip-selected' : ''}`} name="reason" value="wrong_location" type="submit">Wrong location</button>
            <button class={`reason-chip ${data.feedback.userVote === 'down' && data.feedback.userReason === 'other' ? 'reason-chip-selected' : ''}`} name="reason" value="other" type="submit">Other</button>
          </form>
        </div>

        {#if data.feedback.status === 'ok'}
          <p class="mt-2 text-xs text-emerald-700">Thanks — feedback saved.</p>
        {/if}
      </details>

      {#if nearbyPlaces?.length}
        <details class="mt-6 border-t pt-5" open>
          <summary class="cursor-pointer text-xl font-semibold">Nearby while you charge</summary>
          <p class="mt-2 text-sm text-slate-600">Walkable spots nearby from OpenStreetMap data.</p>
          <div class="mt-3 grid gap-2 sm:grid-cols-2">
            {#each nearbyPlaces as p}
              <div class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
                <div class="font-semibold text-slate-800">{p.name}</div>
                <div class="text-slate-600">
                  {p.category} •
                  {#if p.distance_m < 1609}
                    ~{Math.round(p.distance_m * 3.28084)} ft
                  {:else}
                    ~{(p.distance_m / 1609.34).toFixed(1)} mi
                  {/if}
                </div>

                <div class="mt-1 flex flex-wrap gap-2 text-xs text-slate-600">
                  {#if p.openingHours}
                    <span class="chip">🕒 {p.openingHours}</span>
                  {/if}
                  {#if p.cuisine}
                    <span class="chip">🍽️ {p.cuisine}</span>
                  {/if}
                  <span class={`chip ${p.hasRestroom ? 'chip-ok' : 'chip-muted'}`}>
                    Restroom: {p.hasRestroom ? 'Yes' : 'Unknown'}
                  </span>
                </div>

                {#if p.website}
                  <a class="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1591D7] underline" href={p.website} target="_blank" rel="ugc nofollow noopener noreferrer">
                    Website
                  </a>
                {/if}
              </div>
            {/each}
          </div>
        </details>
      {/if}

      {#if data.articleHtml}
        <div class="prose prose-slate article-content mt-6 max-w-none border-t pt-5">
          <h2>Local charging insights</h2>
          {@html data.articleHtml}
        </div>
      {/if}
    </section>

    <aside class="space-y-4">
      <div class="bc-card p-5">
        <h3 class="text-lg font-semibold">Quick actions</h3>
        <div class="mt-3 flex flex-wrap gap-2">
          {#if directionsUrl()}
            <a class="bc-btn px-3 py-1.5 text-xs" href={directionsUrl()!} target="_blank" rel="nofollow noopener noreferrer">Get directions</a>
          {/if}
          <a class="bc-btn-outline px-3 py-1.5 text-xs" href={`/city/${(data.station.city ?? '').toLowerCase().replaceAll(' ', '-')}`}>View city chargers</a>
        </div>
      </div>

      {#if embedUrl()}
        <div class="bc-card overflow-hidden">
          <iframe title="Station map" src={embedUrl()!} class="h-72 w-full border-0" loading="lazy"></iframe>
        </div>
      {/if}
    </aside>
  </div>
</main>

<style>
  .breadcrumbs { display:flex; flex-wrap:wrap; gap:.45rem; align-items:center; margin-bottom:.45rem; font-size:.82rem; color:#64748b; }
  .breadcrumbs a { color:#0b75b9; text-decoration:none; }
  .breadcrumbs a:hover { text-decoration:underline; }
  .article-content { max-width: 78ch; }
  .article-content :global(h1) { margin: 1.5rem 0 .6rem; font-size: 1.55rem; line-height: 1.25; color: #0b1f3a; font-weight: 850; }
  .article-content :global(h2) { margin: 1.35rem 0 .55rem; font-size: 1.28rem; line-height: 1.3; color: #0b1f3a; font-weight: 820; }
  .article-content :global(h3), .article-content :global(h4) { margin-top: 1.1rem; margin-bottom: .45rem; color: #0f172a; font-weight: 760; }
  .article-content :global(p) { margin: .85rem 0; line-height: 1.78; color: #334155; font-size: 1.01rem; }
  .article-content :global(strong) { color: #0f172a; font-weight: 760; }
  .article-content :global(em) { color: #1e293b; }
  .article-content :global(ul), .article-content :global(ol) { margin: .85rem 0 1rem 1.3rem; padding-left: .5rem; }
  .article-content :global(ul) { list-style: disc; }
  .article-content :global(ol) { list-style: decimal; }
  .article-content :global(li) { margin: .28rem 0; }
  .article-content :global(blockquote) {
    margin: 1rem 0;
    border-left: 3px solid #68AA19;
    padding: .55rem .9rem;
    background: #f8fafc;
    color: #334155;
    border-radius: 8px;
  }
  .article-content :global(a) { color: #0a7cff; text-decoration: underline; text-underline-offset: 2px; }
  .vote-btn { display:inline-flex; align-items:center; justify-content:center; border-radius:.5rem; padding:.45rem .8rem; font-size:.8rem; font-weight:700; border:1px solid #cbd5e1; background:#fff; color:#0f172a; }
  .vote-btn-selected { background:#1591D7; border-color:#1591D7; color:#fff; }
  .reason-chip { border:1px solid #cbd5e1; border-radius:999px; padding:.25rem .6rem; background:#fff; font-size:.75rem; font-weight:600; color:#334155; }
  .reason-chip-selected { background:#1591D7; border-color:#1591D7; color:#fff; }

  .chip { border: 1px solid #cbd5e1; border-radius: 999px; padding: .12rem .5rem; background: #fff; display: inline-flex; align-items: center; gap: .25rem; }
  .chip-icon { width: .85rem; height: .85rem; flex: 0 0 auto; }
  .chip-ok { background: #ecfdf5; border-color: #a7f3d0; color: #065f46; }
  .chip-muted { background: #f8fafc; border-color: #e2e8f0; color: #475569; }
</style>
