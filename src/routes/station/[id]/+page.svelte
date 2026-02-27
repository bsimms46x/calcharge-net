<script lang="ts">
  let { data } = $props();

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
  <title>{data.station.station_name ?? `Station ${data.station.id}`} | BayCharge.net</title>
</svelte:head>

<main class="bc-container py-8">
  <a href="/cities" class="text-sm text-[#1591D7]">← Back to cities</a>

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
              <span class={`rounded-full px-3 py-1 text-xs font-semibold ${[
                'bg-cyan-50 text-cyan-700',
                'bg-sky-50 text-sky-700',
                'bg-emerald-50 text-emerald-700',
                'bg-teal-50 text-teal-700',
                'bg-indigo-50 text-indigo-700'
              ][i % 5]}`}>
                {c.connector_type ?? 'Unknown connector'}
              </span>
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

      {#if data.photos?.length}
        <div class="mt-6 border-t pt-5">
          <h2 class="text-xl font-semibold">Photos</h2>
          <div class="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
            {#each data.photos as photo}
              <img src={photo} alt={`Photo of ${data.station.station_name ?? `Station ${data.station.id}`}`} loading="lazy" class="h-36 w-full rounded-lg border object-cover" onerror={(e) => ((e.currentTarget as HTMLImageElement).style.display = 'none')} />
            {/each}
          </div>
        </div>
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
            <a class="bc-btn px-3 py-1.5 text-xs" href={directionsUrl()!} target="_blank" rel="noreferrer">Get directions</a>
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
  .article-content :global(p) { margin: .85rem 0; line-height: 1.75; color: #334155; }
  .article-content :global(h3), .article-content :global(h4) { margin-top: 1.2rem; margin-bottom: .45rem; color: #0f172a; }
  .article-content :global(ul), .article-content :global(ol) { margin: .8rem 0 .8rem 1.2rem; }
  .article-content :global(li) { margin: .25rem 0; }
  .article-content :global(blockquote) {
    margin: 1rem 0;
    border-left: 3px solid #68AA19;
    padding: .5rem .85rem;
    background: #f8fafc;
    color: #334155;
  }
  .article-content :global(a) { color: #0a7cff; text-decoration: underline; text-underline-offset: 2px; }
</style>
