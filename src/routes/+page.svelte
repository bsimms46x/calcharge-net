<svelte:head>
  <title>BayCharge.net | EV Charging Directory for Bay Area & California</title>
  <meta
    name="description"
    content="Find EV charging stations by city, compare charging networks, and get detailed charging info across the Bay Area and California."
  />
</svelte:head>

<main>
  <section class="bc-container py-12 md:py-16">
    <div class="grid gap-8 md:grid-cols-2 md:items-center">
      <div>
        <p class="mb-3 inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
          BayCharge.net
        </p>
        <h1 class="text-4xl font-bold leading-tight md:text-5xl">Find reliable EV charging across the Bay Area</h1>
        <p class="mt-4 text-lg text-slate-600">
          BayCharge is a directory-first EV charging platform with city hubs, detailed station pages, network insights, and local charging content built for search and real-world usability.
        </p>
        <form action="/cities" method="GET" class="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            class="w-full rounded-md border border-slate-300 px-4 py-2 text-sm"
            type="text"
            name="q"
            placeholder="Search stations, city, network (e.g., Tesla, Oakland, EVgo)"
          />
          <button class="rounded-md px-4 py-2 text-sm font-medium text-white transition-colors hover:brightness-95" style="background:#68AA19" type="submit">Search stations</button>
          <a class="bc-btn-outline" href="/cities">Browse cities</a>
        </form>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <img
          class="h-48 w-full rounded-xl object-cover md:h-56"
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/2021_Kia_EV6_GT-Line_S.jpg/1280px-2021_Kia_EV6_GT-Line_S.jpg"
          alt="Electric vehicle charging at dusk"
          loading="lazy"
        />
        <img
          class="h-48 w-full rounded-xl object-cover md:h-56"
          src="https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80"
          alt="EV charging station closeup"
          loading="lazy"
        />
        <img
          class="col-span-2 h-52 w-full rounded-xl object-cover md:h-64"
          src="https://images.unsplash.com/photo-1620891549027-942fdc95d3f5?auto=format&fit=crop&w=1600&q=80"
          alt="Row of EV charging units"
          loading="lazy"
        />
      </div>
    </div>
  </section>

  <section class="bc-container pb-12 md:pb-16">
    <div class="grid gap-4 md:grid-cols-3">
      <a href="/cities" class="bc-card block p-5 hover:border-slate-300 hover:shadow-md">
        <h2 class="text-lg font-semibold">Bay Area Cities</h2>
        <p class="mt-2 text-sm text-slate-600">Browse stations by city before drilling into networks, connectors, and station-level detail.</p>
      </a>
      <a href="/map" class="bc-card block p-5 hover:border-slate-300 hover:shadow-md">
        <h2 class="text-lg font-semibold">Map-based station discovery</h2>
        <p class="mt-2 text-sm text-slate-600">Explore EV charging on an interactive map with city pins and direct links to local station pages.</p>
      </a>
      <a href="/cities?q=CCS" class="bc-card block p-5 hover:border-slate-300 hover:shadow-md">
        <h2 class="text-lg font-semibold">Find your connector type</h2>
        <p class="mt-2 text-sm text-slate-600">Quickly find compatible charging options by connector type, speed, and local availability.</p>
      </a>
    </div>
  </section>
</main>
