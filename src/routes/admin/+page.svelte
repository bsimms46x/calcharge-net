<main class="container">
  <h1>Admin</h1>
  <p class="sub">Manage BayCharge content and data.</p>
  <p class="sub"><a href="/logout">Sign out</a></p>

  <div class="grid">
    <a class="card" href="/admin/blog">Blog manager</a>
    <a class="card" href="/admin/stations">Station manager</a>
  </div>
</main>

<style>
  .container { max-width: 1000px; margin: 2rem auto; padding: 0 1rem; font-family: Inter, system-ui, sans-serif; }
  h1 { font-size: 1.9rem; font-weight: 800; color: #0b1f3a; }
  .sub { color: #64748b; }
  .grid { margin-top: 1rem; display: grid; gap: .8rem; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
  .card { border: 1px solid #ddd; border-radius: 10px; padding: 1rem; text-decoration: none; color: #0b1f3a; font-weight: 700; background: #fff; }
</style>
