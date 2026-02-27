<script lang="ts">
  let { data } = $props();
</script>

<svelte:head>
  <title>{data.countyName} County Cities | BayCharge.net</title>
</svelte:head>

<main class="container">
  <a href="/counties" class="back-link" aria-label="Back to counties">← Counties</a>
  <h1>{data.countyName} County</h1>

  <div class="meta-row">
    <span></span>
    <span class="total-badge">Total: {data.total.toLocaleString()}</span>
  </div>

  <ul class="cities">
    {#each data.cities as c}
      <li class="city-card">
        <a href={`/city/${c.citySlug}`}>
          <div class="city-top">
            <span class="city-name">{c.city}</span>
            <span class="city-badge">{c.stationCount.toLocaleString()}</span>
          </div>
          <div class="city-sub">View charging stations <span class="city-arrow">›</span></div>
        </a>
      </li>
    {/each}
  </ul>
</main>

<style>
  .container { max-width: 1100px; margin: 2rem auto; padding: 0 1rem; font-family: Inter, system-ui, sans-serif; }
  .back-link { color: #475569; text-decoration: none; font-size: .88rem; font-weight: 600; }
  h1 { font-size: 1.9rem; font-weight: 800; color: #0b1f3a; margin: .4rem 0 .5rem; }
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
</style>
