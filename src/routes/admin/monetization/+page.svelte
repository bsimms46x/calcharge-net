<script lang="ts">
  let { data } = $props();

  const fields = [
    ['analytics_header_script', 'Analytics Script (Header)'],
    ['analytics_footer_script', 'Analytics Script (Footer)'],
    ['ad_global_header_script', 'Ad Network Global Header Script'],
    ['ad_global_top', 'Global Ad Slot — Top'],
    ['ad_global_bottom', 'Global Ad Slot — Bottom'],
    ['ad_home_top', 'Home Page — Top Slot'],
    ['ad_home_bottom', 'Home Page — Bottom Slot'],
    ['ad_cities_top', 'Cities Page — Top Slot'],
    ['ad_cities_bottom', 'Cities Page — Bottom Slot'],
    ['ad_city_detail_top', 'City Detail Page — Top Slot'],
    ['ad_city_detail_bottom', 'City Detail Page — Bottom Slot'],
    ['ad_station_top', 'Station Detail Page — Top Slot'],
    ['ad_station_bottom', 'Station Detail Page — Bottom Slot'],
    ['ad_blog_top', 'Blog Page — Top Slot'],
    ['ad_blog_bottom', 'Blog Page — Bottom Slot'],
    ['ad_map_top', 'Map Page — Top Slot'],
    ['ad_map_bottom', 'Map Page — Bottom Slot'],
    ['monetization_affiliate_disclosure', 'Affiliate Disclosure'],
    ['city_image_map_json', 'City Image Map JSON'],
    ['social_instagram_icon_url', 'Instagram Icon URL'],
    ['social_facebook_icon_url', 'Facebook Icon URL'],
    ['social_bluesky_icon_url', 'Bluesky Icon URL'],
    ['social_youtube_icon_url', 'YouTube Icon URL'],
    ['social_pinterest_icon_url', 'Pinterest Icon URL'],
    ['social_linkedin_icon_url', 'LinkedIn Icon URL']
  ] as const;
</script>

<main class="container">
  <h1>Monetization Manager</h1>
  <p class="sub">Per-page ad slots + analytics script injection.</p>

  <form method="POST" action="?/save" class="stack">
    {#each fields as [key, label]}
      <label>
        {label}
        <textarea name={key} rows={key.includes('script') ? 6 : 4} placeholder="Paste HTML/script snippet here">{data[key] ?? ''}</textarea>
      </label>
    {/each}

    <button>Save monetization settings</button>
  </form>

  <section class="ideas">
    <h2>Monetization roadmap (next)</h2>
    <ul>
      <li>Featured provider placement auctions by city</li>
      <li>Sponsored station cards on city detail pages</li>
      <li>Affiliate modules on charger/accessory comparison pages</li>
      <li>Email sponsorship placements in calcharge updates</li>
      <li>Provider analytics upsell tier</li>
    </ul>
  </section>
</main>

<style>
  .container{max-width:1000px;margin:0 auto;padding:0 1rem;font-family:Inter,system-ui,sans-serif}
  h1{font-size:1.6rem;font-weight:800;color:#0b1f3a}
  .sub{color:#64748b;margin:.35rem 0 .75rem}
  .stack{display:grid;gap:.75rem}
  label{display:grid;gap:.35rem;font-size:.9rem;font-weight:600;color:#334155}
  textarea{width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:.65rem;font-family:ui-monospace,Menlo,monospace;font-size:.85rem}
  button{width:max-content;padding:.6rem .9rem;border:0;border-radius:8px;background:#1591D7;color:#fff;font-weight:700}
  .ideas{margin-top:1.3rem;border-top:1px solid #e2e8f0;padding-top:.8rem}
  .ideas ul{margin:.4rem 0 0 1rem}
</style>
