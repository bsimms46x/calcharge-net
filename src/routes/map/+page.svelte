<script lang="ts">
  import { onMount } from 'svelte';

  let { data } = $props();

  let query = $state('');
  let connector = $state('');
  let fastOnly = $state(false);
  let selected = $state<any>(null);
  let cityLayer: any;
  let stationLayer: any;
  let map: any;

  const cityItems = data.cities;

  const visibleCities = () =>
    cityItems.filter((c: any) => {
      const q = query.trim().toLowerCase();
      return !q || `${c.city} ${c.state}`.toLowerCase().includes(q);
    });

  const clearLayer = (layer: any) => {
    if (!layer) return;
    layer.eachLayer((l: any) => l.remove());
  };

  const drawCities = async (L: any) => {
    clearLayer(cityLayer);
    for (const city of visibleCities()) {
      if (!city.lat || !city.lng) continue;
      const marker = L.circleMarker([Number(city.lat), Number(city.lng)], {
        radius: Math.min(20, 7 + Math.log10(city.station_count + 1) * 4),
        color: '#1591D7',
        weight: 2,
        fillColor: '#1591D7',
        fillOpacity: 0.45
      }).addTo(cityLayer);

      marker.on('click', () => {
        selected = {
          type: 'city',
          title: `${city.city}, ${city.state}`,
          subtitle: `${city.station_count.toLocaleString()} stations`,
          href: `/city/${city.citySlug}`
        };
      });
    }
  };

  const drawStations = async (L: any) => {
    if (!map) return;
    const bounds = map.getBounds();
    const params = new URLSearchParams({
      minLat: String(bounds.getSouth()),
      maxLat: String(bounds.getNorth()),
      minLng: String(bounds.getWest()),
      maxLng: String(bounds.getEast()),
      q: query,
      connector,
      fastOnly: String(fastOnly)
    });

    const res = await fetch(`/api/map/stations?${params.toString()}`);
    if (!res.ok) return;
    const body = await res.json();

    clearLayer(stationLayer);
    for (const s of body.stations ?? []) {
      if (!s.latitude || !s.longitude) continue;
      const marker = L.circleMarker([s.latitude, s.longitude], {
        radius: 6,
        color: '#68AA19',
        weight: 2,
        fillColor: '#68AA19',
        fillOpacity: 0.5
      }).addTo(stationLayer);

      marker.on('click', () => {
        selected = {
          type: 'station',
          title: s.station_name || `Station #${s.id}`,
          subtitle: `${s.city || ''}${s.city && s.state ? ', ' : ''}${s.state || ''}`,
          meta: `L2 ${s.ev_level2_evse_num ?? 0} • DC ${s.ev_dc_fast_num ?? 0}`,
          href: `/station/${s.id}`
        };
      });
    }
  };

  onMount(async () => {
    const L = await import('leaflet');

    map = L.map('bay-map', { zoomControl: false }).setView([37.77, -122.2], 9);
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    cityLayer = L.layerGroup().addTo(map);
    stationLayer = L.layerGroup().addTo(map);

    await drawCities(L);

    const refreshMode = async () => {
      const z = map.getZoom();
      if (z >= 11) {
        cityLayer.clearLayers();
        await drawStations(L);
      } else {
        stationLayer.clearLayers();
        await drawCities(L);
      }
    };

    map.on('zoomend moveend', refreshMode);

    (window as any).__calchargeMapRefresh = async () => {
      await refreshMode();
    };
  });

  const applyFilters = async () => {
    const fn = (window as any).__calchargeMapRefresh;
    if (typeof fn === 'function') await fn();
  };

  const resetView = () => {
    if (!map) return;
    map.setView([37.77, -122.2], 9);
    selected = null;
  };
</script>

<svelte:head>
  <title>California EV Charging Map | calcharge.net</title>
  <meta name="description" content="Interactive California EV charging map with city-level and station-level pins." />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" crossorigin="" />
</svelte:head>

<main class="bc-container py-8">
  <h1 class="text-3xl font-bold">California EV Charging Map</h1>
  <p class="mt-2 text-slate-600">Zoom out for city density pins. Zoom in for individual station pins.</p>
  <p class="mt-2 rounded-md border border-blue-100 bg-blue-50 px-3 py-2 text-sm text-blue-900">
    <strong>Map tip:</strong> At wide city-level zoom, pins are aggregated. <strong>Zoom in to filter stations</strong> by connector type and fast charging.
  </p>

  <div class="map-wrap mt-5">
    <div id="bay-map" class="map-canvas"></div>

    <div class="panel filter-panel bc-card">
      <h3>Map filters</h3>
      <input bind:value={query} placeholder="Search city or station" />
      <select bind:value={connector}>
        <option value="">All connectors</option>
        {#each data.connectorOptions as option}
          <option value={option}>{option}</option>
        {/each}
      </select>
      <label class="check"><input type="checkbox" bind:checked={fastOnly} /> Fast charging only</label>
      <div class="row">
        <span class="hint">Zoom in for station pins</span>
        <button type="button" class="bc-btn" onclick={applyFilters}>Apply</button>
      </div>
      <button type="button" class="bc-btn-outline w-full" onclick={resetView}>Reset map view</button>
    </div>

    <div class="panel legend-panel bc-card">
      <h4>Legend</h4>
      <p><span class="dot city"></span> City pin (station density)</p>
      <p><span class="dot station"></span> Station pin (zoomed in)</p>
    </div>

    {#if selected}
      <div class="panel info-panel bc-card">
        <p class="title">{selected.title}</p>
        {#if selected.subtitle}<p class="sub">{selected.subtitle}</p>{/if}
        {#if selected.meta}<p class="sub">{selected.meta}</p>{/if}
        <a class="bc-btn mt-2" href={selected.href}>Open details</a>
      </div>
    {/if}
  </div>
</main>

<style>
  .map-wrap { position: relative; }
  .map-canvas { height: 72vh; width: 100%; border-radius: 14px; border: 1px solid #e2e8f0; overflow: hidden; }
  .panel { position: absolute; z-index: 500; padding: .8rem; }
  .filter-panel { top: .8rem; left: .8rem; width: 270px; display: grid; gap: .45rem; }
  .filter-panel h3 { font-weight: 700; font-size: .95rem; }
  .filter-panel input[type='text'], .filter-panel select { border: 1px solid #cbd5e1; border-radius: 8px; padding: .45rem .55rem; background: #fff; }
  .filter-panel label { font-size: .78rem; color: #475569; }
  .filter-panel .check { display: flex; align-items: center; gap: .45rem; font-size: .82rem; color: #334155; }
  .filter-panel .row { display: flex; justify-content: space-between; align-items: center; font-size: .8rem; }
  .filter-panel .hint { color: #64748b; }

  .legend-panel { right: .8rem; bottom: .8rem; font-size: .8rem; }
  .legend-panel h4 { font-weight: 700; margin-bottom: .35rem; }
  .dot { display: inline-block; width: .65rem; height: .65rem; border-radius: 999px; margin-right: .35rem; }
  .dot.city { background: #1591D7; }
  .dot.station { background: #68AA19; }

  .info-panel { right: .8rem; top: .8rem; width: 260px; }
  .info-panel .title { font-weight: 700; color: #0f172a; }
  .info-panel .sub { font-size: .85rem; color: #475569; margin-top: .15rem; }

  @media (max-width: 900px) {
    .filter-panel, .info-panel { position: static; width: 100%; margin-top: .7rem; }
    .legend-panel { left: .8rem; right: auto; bottom: .8rem; }
  }
</style>
