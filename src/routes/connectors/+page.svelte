<script lang="ts">
  let { data } = $props();
</script>

<svelte:head>
  <title>EV Connector Types | BayCharge.net</title>
  <meta name="description" content="Browse EV charging connector types and see how many station locations support each connector." />
</svelte:head>

<main class="container">
  <h1>Connector Types</h1>
  <p class="sub">Pick a connector to see stations that support your vehicle.</p>

  <div class="meta-row">
    <span></span>
    <span class="total-badge">Total: {data.connectors.length.toLocaleString()}</span>
  </div>

  <ul class="connectors">
    {#each data.connectors as c}
      <li class="connector-card">
        <a href={`/cities?connector=${encodeURIComponent(c.name)}`}>
          <div class="connector-top">
            <h2>{c.name}</h2>
            <span class="connector-badge">{c.stationCount.toLocaleString()}</span>
          </div>
          <div class="connector-sub">Compatible station locations <span class="connector-arrow">›</span></div>
        </a>
      </li>
    {/each}
  </ul>
</main>

<style>
  .container { max-width: 1100px; margin: 2rem auto; padding: 0 1rem; font-family: Inter, system-ui, sans-serif; }
  h1 { font-size: 1.9rem; font-weight: 800; color: #0b1f3a; margin-bottom: .25rem; }
  .sub { color: #64748b; margin-bottom: .5rem; }
  .meta-row { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin-bottom: 1rem; }
  .total-badge { background: #1591D7; color: #fff; font-size: .75rem; font-weight: 700; border-radius: 999px; padding: .35rem .6rem; }

  .connectors { list-style: none; padding: 0; display: grid; gap: .85rem; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); }
  .connector-card { border: 1px solid #ddd; border-radius: 10px; background: linear-gradient(180deg, #fff, #f8fafc); transition: all .18s ease; }
  .connector-card:hover { transform: translateY(-2px); border-color: #bfdbfe; box-shadow: 0 8px 20px rgba(15,23,42,.07); }
  .connector-card a { display: block; padding: .95rem 1rem; color: inherit; text-decoration: none; }
  .connector-top { display: flex; align-items: center; justify-content: space-between; gap: .65rem; }
  h2 { margin: 0; font-size: 1rem; font-weight: 800; color: #0b1f3a; }
  .connector-badge { background: #1591D7; color: #fff; font-size: .72rem; font-weight: 700; line-height: 1; padding: .35rem .5rem; border-radius: 999px; box-shadow: 0 2px 8px rgba(21,145,215,.28); }
  .connector-sub { margin-top: .35rem; font-size: .78rem; color: #64748b; display: flex; align-items: center; gap: .2rem; }
  .connector-arrow { font-size: 1rem; line-height: 1; color: #94a3b8; }
</style>
