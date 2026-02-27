<script lang="ts">
  let { data } = $props();

  const pageUrl = (p: number) => {
    const params = new URLSearchParams();
    params.set('page', String(p));
    if (data.q) params.set('q', data.q);
    return `/blog?${params.toString()}`;
  };
</script>

<svelte:head>
  <title>BayCharge Blog | EV Charging Guides</title>
  <meta name="description" content="City-level EV charging guides, local insights, and station-focused tips from BayCharge." />
</svelte:head>

<main class="container">
  <div class="blog-layout">
    <section>
      <h1>EV Charging Blog</h1>
      <p class="sub">Fresh EV news, charging guides, policy updates, and practical ownership insights.</p>

      <div class="posts">
        {#if !data.posts.length}
          <p class="sub">No blog posts matched your search.</p>
        {/if}
        {#each data.posts as post}
          <article class="post-item">
            <a class="post-link" href={`/blog/${post.slug}`}>
              <div class="post-body">
                <h2>{post.title}</h2>
                <p class="meta">{post.author} {post.publishedAt ? `• ${new Date(post.publishedAt).toLocaleDateString()}` : ''}</p>
                <p class="excerpt">{post.excerpt}...</p>
                <span class="read-more">Read more</span>
              </div>
              {#if post.heroImage}
                <img src={post.heroImage} alt={post.title} loading="lazy" class="post-image" onerror={(e) => ((e.currentTarget as HTMLImageElement).style.display = 'none')} />
              {/if}
            </a>
          </article>
        {/each}
      </div>

      <nav class="pager">
        {#if data.page > 1}
          <a href={pageUrl(data.page - 1)}>← Prev</a>
        {/if}
        <span>Page {data.page} / {data.totalPages}</span>
        {#if data.page < data.totalPages}
          <a href={pageUrl(data.page + 1)}>Next →</a>
        {/if}
      </nav>
    </section>

    <aside class="sidebar">
      {#if data.subscribed === 'ok'}
        <div class="sidebar-card"><p class="ok">Subscribed. Welcome to BayCharge updates.</p></div>
      {:else if data.subscribed === 'queued'}
        <div class="sidebar-card"><p class="ok">Saved locally. Beehiiv is not configured yet.</p></div>
      {:else if data.subscribed === 'error'}
        <div class="sidebar-card"><p class="err">Could not subscribe right now. Please try again.</p></div>
      {:else if data.subscribed === 'invalid'}
        <div class="sidebar-card"><p class="err">Please enter a valid email.</p></div>
      {/if}

      <div class="sidebar-card">
        <h3>Search</h3>
        <form action="/blog" method="GET" class="sidebar-search">
          <input type="text" name="q" placeholder="Search blog" value={data.q ?? ''} />
          <button type="submit">Go</button>
        </form>
      </div>
      <div class="sidebar-card">
        <h3>Get BayCharge updates</h3>
        <p>Get new EV charging guides delivered as they publish.</p>
        <form action="/api/newsletter/subscribe" method="POST">
          <input type="hidden" name="source" value="blog-sidebar" />
          <input type="hidden" name="next" value="/blog" />
          <input type="email" name="email" placeholder="Email address" required />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </aside>
  </div>
</main>

<style>
  .container { max-width: 1240px; margin: 2rem auto; padding: 0 1rem; font-family: Inter, system-ui, sans-serif; }
  .blog-layout { display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 1.5rem; align-items: start; }
  h1 { font-size: 1.9rem; font-weight: 800; color: #0b1f3a; margin-bottom: .25rem; }
  .sub { color: #64748b; margin-bottom: .5rem; }
  .meta-row { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin-bottom: 1rem; }
  .total-badge { background: #1591D7; color: #fff; font-size: .75rem; font-weight: 700; border-radius: 999px; padding: .35rem .6rem; }

  .posts { display: grid; gap: 1rem; }
  .post-item { border-top: 1px solid #e2e8f0; padding-top: 1rem; }
  .post-link { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 1rem; text-decoration: none; color: inherit; }
  .post-image { width: 100%; height: 190px; object-fit: cover; border-radius: 10px; border: 1px solid #e2e8f0; }
  .post-body h2 { margin: 0 0 .35rem; font-size: 1.45rem; line-height: 1.2; font-weight: 800; color: #0b1f3a; }
  .meta { font-size: .82rem; color: #64748b; margin: 0 0 .45rem; }
  .excerpt { margin: 0; color: #334155; line-height: 1.72; font-size: 1rem; }
  .read-more { margin-top: .55rem; display: inline-flex; font-size: .82rem; font-weight: 700; color: #1591D7; }

  .sidebar { position: sticky; top: 1rem; display: grid; gap: .85rem; }
  .sidebar-card { border: 1px solid #e2e8f0; border-radius: 12px; padding: 1rem; background: #f8fafc; }
  .sidebar-card h3 { margin: 0 0 .4rem; font-size: 1.05rem; font-weight: 800; color: #0b1f3a; }
  .sidebar-card p { margin: 0 0 .65rem; color: #475569; font-size: .9rem; }
  .sidebar-card .ok { color: #166534; font-weight: 600; margin: 0; }
  .sidebar-card .err { color: #b91c1c; font-weight: 600; margin: 0; }
  .sidebar-card input { width: 100%; border: 1px solid #cbd5e1; border-radius: 8px; padding: .55rem .65rem; margin-bottom: .5rem; background: #fff; }
  .sidebar-search { display: grid; grid-template-columns: 1fr auto; gap: .45rem; }
  .sidebar-card button { border: 0; background: #1591D7; color: #fff; border-radius: 8px; padding: .5rem .7rem; font-weight: 700; }

  .pager { margin-top: 1.25rem; display: flex; gap: 1rem; align-items: center; }

  @media (max-width: 980px) {
    .blog-layout { grid-template-columns: 1fr; }
    .sidebar { position: static; }
  }

  @media (max-width: 760px) {
    .post-link { grid-template-columns: 1fr; }
    .post-image { height: 190px; }
  }
</style>
