<script lang="ts">
  let { data } = $props();
</script>

<svelte:head>
  <title>{data.post.seo_title ?? data.post.title} | BayCharge Blog</title>
  <meta name="description" content={data.post.seo_description ?? data.post.excerpt ?? ''} />
  <link rel="canonical" href={`https://baycharge.net/blog/${data.post.slug}`} />
</svelte:head>

<main class="container">
  <a href="/blog" class="back-link">← Back to blog</a>
  <h1>{data.post.title}</h1>
  <p class="meta">By {data.post.author} • {data.post.published_at ? new Date(data.post.published_at).toLocaleDateString() : ''}</p>

  {#if data.post.hero_image}
    <img class="hero" src={data.post.hero_image} alt={data.post.title} loading="lazy" />
  {/if}

  <article class="prose prose-slate content" >
    {@html data.post.contentHtml}
  </article>
</main>

<style>
  .container { max-width: 900px; margin: 2rem auto; padding: 0 1rem; font-family: Inter, system-ui, sans-serif; }
  .back-link { color: #475569; text-decoration: none; font-size: .88rem; font-weight: 600; }
  h1 { margin-top: .4rem; font-size: 2rem; font-weight: 800; color: #0b1f3a; }
  .meta { margin-top: .35rem; font-size: .85rem; color: #64748b; }
  .hero { margin-top: 1rem; width: 100%; max-height: 430px; object-fit: cover; border-radius: 12px; border: 1px solid #e2e8f0; }
  .content { margin-top: 1.3rem; line-height: 1.75; color: #334155; }
</style>
