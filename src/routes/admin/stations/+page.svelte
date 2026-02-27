<script lang="ts">let { data } = $props();</script>

<main class="container">
  <h1>Station manager</h1>
  <form method="GET" class="search"><input name="q" value={data.q} placeholder="Search station/city/network" /><button>Search</button></form>

  <div class="rows">
    {#each data.rows as r}
      <form method="POST" action="?/quick" class="row">
        <input type="hidden" name="id" value={r.id} />
        <div class="id">#{r.id}</div>
        <input name="station_name" value={r.station_name ?? ''} />
        <input name="ev_network" value={r.ev_network ?? ''} />
        <input name="ev_level2_evse_num" value={r.ev_level2_evse_num ?? 0} type="number" />
        <input name="ev_dc_fast_num" value={r.ev_dc_fast_num ?? 0} type="number" />
        <button>Save</button>
      </form>
    {/each}
  </div>
</main>

<style>
.container{max-width:1200px;margin:2rem auto;padding:0 1rem;font-family:Inter,system-ui,sans-serif}.search{display:flex;gap:.5rem;margin:.8rem 0}.search input{flex:1}
input,button{padding:.55rem;border:1px solid #cbd5e1;border-radius:8px}button{background:#1591D7;color:#fff;border:0;font-weight:700}
.rows{display:grid;gap:.45rem}.row{display:grid;grid-template-columns:90px 2fr 1fr 120px 120px 90px;gap:.4rem;align-items:center}.id{font-size:.85rem;color:#64748b}
</style>
