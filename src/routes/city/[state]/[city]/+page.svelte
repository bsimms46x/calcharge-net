<script lang="ts">
  let { data } = $props();

  const citySlug = data.city.toLowerCase().replaceAll(' ', '-');
  const pageUrl = (p: number) => {
    const params = new URLSearchParams();
    if (data.q) params.set('q', data.q);
    if (data.connector) params.set('connector', data.connector);
    params.set('page', String(p));
    return `/city/${data.state.toLowerCase()}/${citySlug}?${params.toString()}`;
  };
</script>

<svelte:head>
  <title>EV Charging in {data.city} | BayCharge.net</title>
</svelte:head>

<main class="container">
  <a href="/cities" class="back-link" aria-label="Back to city directory">
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M12.5 4.5 7 10l5.5 5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    City directory
  </a>

  <div class="title-row">
    <h1>{data.city}</h1>
    <span class="total-badge">Total: {data.total.toLocaleString()}</span>
  </div>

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
    {#each data.stations as s}
      <li class="station-card">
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
            {#each [...new Set((s.ev_station_connectors ?? []).map((c) => c.connector_type).filter(Boolean))].slice(0,3) as connector, i}
              <span class={`pill ${['pill-cyan', 'pill-sky', 'pill-emerald', 'pill-teal', 'pill-indigo'][i % 5]}`}>{connector}</span>
            {/each}
            {#if [...new Set((s.ev_station_connectors ?? []).map((c) => c.connector_type).filter(Boolean))].length > 3}
              <span class="pill pill-network">+{[...new Set((s.ev_station_connectors ?? []).map((c) => c.connector_type).filter(Boolean))].length - 3} more</span>
            {/if}
          </div>
        </a>
      </li>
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
</main>

<style>
  .container { max-width: 1100px; margin: 2rem auto; padding: 0 1rem; font-family: Inter, system-ui, sans-serif; }
  .back-link {
    display: inline-flex;
    align-items: center;
    gap: .25rem;
    color: #475569;
    text-decoration: none;
    font-size: .88rem;
    font-weight: 600;
    margin-bottom: .4rem;
  }
  .back-link svg { width: 16px; height: 16px; }
  .title-row { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin-bottom: .4rem; }
  h1 { font-size: 1.9rem; font-weight: 800; color: #0b1f3a; }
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
  .pager { margin-top: 1rem; display: flex; gap: 1rem; align-items: center; }

  @media (max-width: 768px) {
    .search { grid-template-columns: 1fr; }
  }
</style>
