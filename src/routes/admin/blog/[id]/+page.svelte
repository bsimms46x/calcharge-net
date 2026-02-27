<script lang="ts">let { data, form } = $props();</script>

<main class="container">
  <a href="/admin/blog">← Back</a>
  <h1>Edit blog post</h1>
  {#if !data.post}<p>Post not found.</p>{:else}
  <form method="POST" action="?/save" class="stack">
    <input name="title" value={data.post.title} required />
    <input name="slug" value={data.post.slug} required />
    <input name="excerpt" value={data.post.excerpt ?? ''} placeholder="Excerpt" />
    <input name="hero_image" value={data.post.hero_image ?? ''} placeholder="Hero image URL" />
    <select name="status" value={data.post.status}><option value="draft">draft</option><option value="published">published</option></select>
    <input name="seo_title" value={data.post.seo_title ?? ''} placeholder="SEO title" />
    <input name="seo_description" value={data.post.seo_description ?? ''} placeholder="SEO description" />
    <textarea name="content_md" rows="18" required>{data.post.content_md}</textarea>
    <button>Save</button>
  </form>
  {/if}
  {#if form?.message}<p>{form.message}</p>{/if}
</main>

<style>
.container{max-width:1000px;margin:2rem auto;padding:0 1rem;font-family:Inter,system-ui,sans-serif}.stack{display:grid;gap:.55rem}
input,textarea,button,select{padding:.6rem;border:1px solid #cbd5e1;border-radius:8px}button{background:#1591D7;color:#fff;border:0;font-weight:700}
</style>
