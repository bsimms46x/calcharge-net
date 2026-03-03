<script lang="ts">
  let { data } = $props();

  const pageUrl = (p: number) => {
    const params = new URLSearchParams();
    if (data.q) params.set('q', data.q);
    if (data.category) params.set('category', data.category);
    params.set('page', String(p));
    return `/resources?${params.toString()}`;
  };
</script>

<svelte:head>
  <title>EV Resources | calcharge.net</title>
  <meta name="description" content="Browse curated EV charging resources, accessories, and recommended tools for electric vehicle owners. From home chargers to portable adapters and cables." />
</svelte:head>

<main class="bc-container py-10 md:py-14">
  <h1 class="text-3xl font-bold text-slate-900">EV Resources</h1>
  <p class="mt-2 text-slate-600">Recommended charging accessories and tools by category.</p>

  <form method="GET" class="search-wrap mt-5">
    <div class="search-grid">
      <input name="q" value={data.q} placeholder="Search resources (adapter, charger, cable, etc)" class="field" />
      <select name="category" class="field">
        <option value="">All categories</option>
        {#each data.categoryOptions as cat}
          <option value={cat} selected={data.category === cat}>{cat}</option>
        {/each}
      </select>
      <button class="search-btn" type="submit">Search</button>
    </div>
  </form>

  <p class="mt-3 text-sm text-slate-500">Showing {data.total} item{data.total === 1 ? '' : 's'}</p>

  {#if !data.total}
    <div class="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">No resources found for that search.</div>
  {/if}

  {#each data.categories as cat}
    <section class="mt-8">
      <h2 class="text-xl font-semibold text-slate-900">{cat}</h2>
      <div class="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {#each data.grouped[cat] as item}
          <article class="resource-card">
            <span class="sponsored">Sponsored</span>
            {#if item.image_url}
              <img src={item.image_url} alt={item.title} loading="lazy" />
            {/if}
            <h3>{item.title}</h3>
            <p>{item.blurb ?? 'Hand-picked EV resource.'}</p>
            <a href={item.destination_url} target="_blank" rel="sponsored nofollow noopener noreferrer">View on Amazon</a>
          </article>
        {/each}
      </div>
    </section>
  {/each}

  <nav class="mt-8 flex items-center gap-4 text-sm">
    {#if data.page > 1}
      <a href={pageUrl(data.page - 1)}>← Prev</a>
    {/if}
    <span>Page {data.page} / {data.totalPages}</span>
    {#if data.page < data.totalPages}
      <a href={pageUrl(data.page + 1)}>Next →</a>
    {/if}
  </nav>

  <p class="mt-6 text-xs text-slate-500">Affiliate disclosure: calcharge may earn from qualifying purchases.</p>
</main>

<style>
  .search-wrap { margin: 1rem 0; }
  .search-grid { display:grid; grid-template-columns: 1fr 220px auto; gap:.5rem; background:#f8fafc; border:1px solid #dbeafe; border-radius:12px; padding:.6rem; }
  .field { width:100%; border:1px solid #cbd5e1; border-radius:10px; padding:.65rem .75rem; background:#fff; }
  .search-btn { padding:.65rem 1rem; border-radius:8px; background:#68AA19; color:#fff; font-weight:600; border:0; }
  .resource-card { border:1px solid #dbeafe; border-radius:12px; padding:.9rem; background:#fff; display:flex; flex-direction:column; gap:.45rem; min-height: 220px; }
  .resource-card img { width:100%; max-height:110px; object-fit:contain; border-radius:8px; background:#f8fafc; }
  .resource-card h3 { margin:0; font-size:.98rem; font-weight:700; color:#0b1f3a; }
  .resource-card p { margin:0; font-size:.85rem; color:#475569; }
  .resource-card a { margin-top:auto; font-size:.84rem; font-weight:700; color:#1591D7; text-decoration:underline; }
  .sponsored { font-size:.65rem; font-weight:700; color:#64748b; text-transform:uppercase; }
</style>
