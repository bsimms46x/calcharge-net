<script lang="ts">
  let { data, form } = $props();
</script>

<main class="container">
  <h1>Admin Sign In</h1>
  <p class="sub">Use your allowlisted admin email.</p>

  {#if form?.message}
    <p class="error">{form.message}</p>
  {/if}

  <div class="grid">
    <section class="card">
      <h2>Sign in</h2>
      <form method="POST" action="?/signIn" class="stack">
        <input type="hidden" name="next" value={data.next} />
        <input name="email" type="email" placeholder="Email" value={form?.email ?? ''} required />
        <input name="password" type="password" placeholder="Password" required />
        <button>Sign in</button>
      </form>
    </section>

    <section class="card">
      <h2>Create admin account</h2>
      <form method="POST" action="?/signUp" class="stack">
        <input name="name" placeholder="Name" />
        <input name="email" type="email" placeholder="Allowlisted admin email" required />
        <input name="password" type="password" placeholder="Password" required />
        <button>Create account</button>
      </form>
    </section>
  </div>
</main>

<style>
  .container { max-width: 900px; margin: 2rem auto; padding: 0 1rem; font-family: Inter, system-ui, sans-serif; }
  h1 { font-size: 1.8rem; font-weight: 800; color: #0b1f3a; }
  .sub { color: #64748b; }
  .error { margin: .6rem 0; color: #b91c1c; font-weight: 600; }
  .grid { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); margin-top: 1rem; }
  .card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 1rem; }
  .stack { display: grid; gap: .55rem; }
  input, button { padding: .6rem; border: 1px solid #cbd5e1; border-radius: 8px; }
  button { border: 0; background: #1591D7; color: #fff; font-weight: 700; }
</style>
