<main class="admin-shell">
  <header class="admin-header">
    <div>
      <h1>calcharge Admin</h1>
      <p>Content and data management</p>
    </div>
    <a class="signout" href="/logout">Sign out</a>
  </header>

  <nav class="admin-nav">
    <a href="/admin">Dashboard</a>
    <a href="/admin/blog">Blog manager</a>
    <a href="/admin/stations">Station manager</a>
    <a href="/admin/providers">Provider manager</a>
    <a href="/admin/monetization">Monetization</a>
  </nav>

  <section class="admin-content">
    <slot />
  </section>
</main>

<style>
  .admin-shell { max-width: 1200px; margin: 1.5rem auto; padding: 0 1rem; font-family: Inter, system-ui, sans-serif; }
  .admin-header { display: flex; justify-content: space-between; align-items: center; gap: 1rem; margin-bottom: .8rem; }
  .admin-header h1 { margin: 0; font-size: 1.5rem; font-weight: 800; color: #0b1f3a; }
  .admin-header p { margin: .15rem 0 0; color: #64748b; font-size: .9rem; }
  .signout { color: #64748b; text-decoration: none; font-weight: 600; }
  .admin-nav { display: flex; flex-wrap: wrap; gap: .5rem; border-bottom: 1px solid #e2e8f0; padding-bottom: .65rem; margin-bottom: 1rem; }
  .admin-nav a { text-decoration: none; color: #334155; background: #f8fafc; border: 1px solid #e2e8f0; padding: .4rem .65rem; border-radius: 8px; font-size: .88rem; font-weight: 700; }
</style>
