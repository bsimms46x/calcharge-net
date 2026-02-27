<script lang="ts">let { data, form } = $props();</script>

<main class="container">
  <h1>Blog manager</h1>
  <form method="GET" class="search"><input name="q" value={data.q} placeholder="Search posts" /><button>Search</button></form>

  <section class="new">
    <h2>New post</h2>
    <form method="POST" action="?/create" class="stack">
      <input name="title" placeholder="Title" required />
      <input name="excerpt" placeholder="Excerpt" />
      <textarea name="content_md" rows="8" placeholder="Markdown content" required></textarea>
      <button>Create draft</button>
    </form>
    {#if form?.message}<p>{form.message}</p>{/if}
  </section>

  <section>
    <h2>Posts</h2>
    <table>
      <thead><tr><th>Title</th><th>Status</th><th>Updated</th><th></th></tr></thead>
      <tbody>
        {#each data.posts as p}
          <tr>
            <td>{p.title}</td><td>{p.status}</td><td>{new Date(p.updated_at).toLocaleString()}</td>
            <td><a href={`/admin/blog/${p.id}`}>Edit</a></td>
          </tr>
        {/each}
      </tbody>
    </table>
  </section>
</main>

<style>
.container{max-width:1100px;margin:2rem auto;padding:0 1rem;font-family:Inter,system-ui,sans-serif}
h1{font-size:1.8rem;font-weight:800}.search{display:flex;gap:.5rem;margin:.8rem 0}.search input{flex:1}
input,textarea,button{padding:.6rem;border:1px solid #cbd5e1;border-radius:8px}button{background:#1591D7;color:#fff;border:0;font-weight:700}
.new{margin:1rem 0}.stack{display:grid;gap:.5rem}table{width:100%;border-collapse:collapse}th,td{padding:.55rem;border-bottom:1px solid #e2e8f0;text-align:left}
</style>
