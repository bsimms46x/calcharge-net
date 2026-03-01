<script lang="ts">
  let { data } = $props();

  const breadcrumbItems = [
    { name: 'Home', url: 'https://baycharge.net/' },
    { name: 'Blog', url: 'https://baycharge.net/blog' },
    { name: data.post.title, url: `https://baycharge.net/blog/${data.post.slug}` }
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
</script>

<svelte:head>
  <title>{(data.post.seo_title ?? data.post.title).slice(0, 50)} | BayCharge</title>
  <meta name="description" content={data.post.seo_description ?? (data.post.excerpt ? data.post.excerpt.slice(0, 155) : `Read ${data.post.title} on BayCharge — your guide to EV charging in the Bay Area and beyond.`)} />
  <link rel="canonical" href={`https://baycharge.net/blog/${data.post.slug}`} />
  <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
</svelte:head>

<main class="container layout">
  <section>
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a><span>›</span><a href="/blog">Blog</a><span>›</span><span aria-current="page">{data.post.title}</span>
    </nav>
    <h1>{data.post.title}</h1>
    <p class="meta">By {data.post.author} • {data.post.published_at ? new Date(data.post.published_at).toLocaleDateString() : ''}</p>

    {#if data.post.hero_image}
      <img class="hero" src={data.post.hero_image} alt={data.post.title} loading="lazy" />
    {/if}

    <article class="prose prose-slate content" >
      {@html data.post.contentHtml}
    </article>
  </section>

  <aside class="sidebar">
    <div class="sidebar-card">
      <h3>Search</h3>
      <form action="/blog" method="GET" class="sidebar-search">
        <input type="text" name="q" placeholder="Search blog" />
        <button type="submit">Go</button>
      </form>
    </div>

    <div class="sidebar-card">
      <h3>Get BayCharge updates</h3>
      <p>Get new EV charging guides delivered as they publish.</p>
      <form action="/api/newsletter/subscribe" method="POST">
        <input type="hidden" name="source" value="blog-detail-sidebar" />
        <input type="hidden" name="next" value={`/blog/${data.post.slug}`} />
        <input type="email" name="email" placeholder="Email address" required />
        <button type="submit">Subscribe</button>
      </form>
    </div>

    <div class="affiliate-list">
      {#each data.affiliateItems ?? [] as ad}
        <div class="sidebar-card affiliate">
          <span class="sponsored">Sponsored</span>
          {#if ad.image_url}<img src={ad.image_url} alt={ad.title} loading="lazy" class="aff-img" />{/if}
          <h3>{ad.title}</h3>
          <p>{ad.blurb ?? 'Recommended EV charging essential.'}</p>
          <a href={ad.destination_url} target="_blank" rel="sponsored nofollow noopener noreferrer">View on Amazon</a>
        </div>
      {/each}
    </div>
  </aside>
</main>

<style>
  .container { max-width: 1240px; margin: 2rem auto; padding: 0 1rem; font-family: Inter, system-ui, sans-serif; }
  .layout { display:grid; grid-template-columns:minmax(0,1fr) 320px; gap:1.5rem; align-items:start; }
  .sidebar { position: sticky; top: 16rem; display: grid; gap: .85rem; }
  .sidebar-card { border: 1px solid #e2e8f0; border-radius: 12px; padding: 1rem; background: #f8fafc; }
  .sidebar-card h3 { margin: 0 0 .4rem; font-size: 1.05rem; font-weight: 800; color: #0b1f3a; }
  .sidebar-card p { margin: 0 0 .65rem; color: #475569; font-size: .9rem; }
  .sidebar-card input { width: 100%; border: 1px solid #cbd5e1; border-radius: 8px; padding: .55rem .65rem; margin-bottom: .5rem; background: #fff; }
  .sidebar-search { display: grid; grid-template-columns: 1fr auto; gap: .45rem; }
  .sidebar-card button { border: 0; background: #1591D7; color: #fff; border-radius: 8px; padding: .5rem .7rem; font-weight: 700; }
  .affiliate .sponsored { font-size:.65rem; font-weight:700; text-transform:uppercase; color:#64748b; }
  .affiliate .aff-img { width:100%; max-height:110px; object-fit:contain; border-radius:8px; background:#fff; border:1px solid #e2e8f0; margin:.25rem 0; }
  .affiliate h3 { margin:.2rem 0; font-size:1rem; color:#0b1f3a; }
  .affiliate p { margin:0 0 .45rem; color:#475569; font-size:.85rem; }
  .affiliate a { font-size:.82rem; font-weight:700; color:#1591D7; text-decoration:underline; }
  .breadcrumbs { display:flex; flex-wrap:wrap; align-items:center; gap:.45rem; margin-bottom:.4rem; font-size:.82rem; color:#64748b; }
  .breadcrumbs a { color:#0b75b9; text-decoration:none; }
  .breadcrumbs a:hover { text-decoration:underline; }
  h1 { margin-top: .4rem; font-size: 2rem; font-weight: 800; color: #0b1f3a; }
  .meta { margin-top: .35rem; font-size: .85rem; color: #64748b; }
  .hero { margin-top: 1rem; width: 100%; max-height: 430px; object-fit: cover; border-radius: 12px; border: 1px solid #e2e8f0; }
  .content { margin-top: 1.3rem; line-height: 1.8; color: #334155; font-size: 1.05rem; max-width: 760px; }
  .content :global(h1) { margin: 1.75rem 0 .75rem; font-size: 1.8rem; line-height: 1.2; color: #0b1f3a; font-weight: 850; }
  .content :global(h2) { margin: 1.6rem 0 .6rem; font-size: 1.35rem; line-height: 1.3; color: #0b1f3a; font-weight: 800; }
  .content :global(h3) { margin: 1.25rem 0 .45rem; font-size: 1.1rem; line-height: 1.35; color: #0f172a; font-weight: 750; }
  .content :global(p) { margin: .9rem 0; }
  .content :global(ul), .content :global(ol) { margin: .9rem 0 1.1rem 1.35rem; padding-left: .7rem; }
  .content :global(ul) { list-style: disc; }
  .content :global(ol) { list-style: decimal; }
  .content :global(li) { margin: .35rem 0; padding-left: .15rem; }
  .content :global(strong) { color: #0f172a; }
  .content :global(blockquote) { margin: 1rem 0; padding: .75rem 1rem; border-left: 4px solid #1591D7; background: #f8fafc; border-radius: 8px; color: #334155; }
  .content :global(a) { color: #0b75b9; text-decoration: underline; text-underline-offset: 2px; }
  .content :global(hr) { border: 0; border-top: 1px solid #e2e8f0; margin: 1.3rem 0; }
  @media (max-width: 980px) {
    .layout { grid-template-columns: 1fr; }
    .sidebar { position: static; }
  }
  @media (max-width: 768px) {
    .affiliate-list .affiliate:nth-child(n+2) { display:none; }
  }
</style>
