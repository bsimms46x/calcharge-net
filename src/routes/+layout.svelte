<script lang="ts">
	import '../app.css';

	let { children, data } = $props();
	let searchOpen = $state(false);
	let mobileMenuOpen = $state(false);
</script>

<svelte:head>
	<link rel="icon" type="image/png" href="/favicon.png" />
	{@html data?.monetization?.analyticsHeaderScript || ''}
	{@html data?.monetization?.adGlobalHeaderScript || ''}
</svelte:head>

<div class="min-h-screen bg-white text-slate-900">
	<header class="border-b border-slate-200 bg-white">
		<div class="bc-container py-3">
			<div class="flex items-center justify-between">
				<a href="/" class="flex items-center" aria-label="BayCharge.net home">
					<img src="/images/baycharge-logo-1_small.png" alt="BayCharge.net" class="h-12 w-auto" />
				</a>

				<div class="flex items-center gap-2">
					<button
						type="button"
						class="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50"
						onclick={() => (searchOpen = !searchOpen)}
						aria-label="Toggle search"
						title="Search"
					>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4">
							<circle cx="11" cy="11" r="8"></circle>
							<path d="m21 21-4.3-4.3"></path>
						</svg>
					</button>

					<button
						type="button"
						class="menu-btn inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50"
						onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
						aria-label="Toggle menu"
						title="Menu"
					>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4">
							<path d="M3 6h18M3 12h18M3 18h18" />
						</svg>
					</button>
				</div>
			</div>

			<nav class="main-nav mt-3 flex items-center gap-5 text-sm font-medium text-slate-700" class:open={mobileMenuOpen}>
				<a href="/" onclick={() => (mobileMenuOpen = false)}>Home</a>
				<a href="/cities" onclick={() => (mobileMenuOpen = false)}>Cities</a>
				<a href="/counties" onclick={() => (mobileMenuOpen = false)}>Counties</a>
				<a href="/connectors" onclick={() => (mobileMenuOpen = false)}>Connectors</a>
				<a href="/map" onclick={() => (mobileMenuOpen = false)}>Map</a>
				<a href="/blog" onclick={() => (mobileMenuOpen = false)}>Blog</a>
			</nav>
		</div>
		{#if searchOpen}
			<div class="bc-container pb-3">
				<form action="/cities" method="GET" class="flex gap-2">
					<input
						type="text"
						name="q"
						placeholder="Search stations, city, network..."
						class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
					/>
					<button class="bc-btn" type="submit">Search</button>
				</form>
			</div>
		{/if}
	</header>

	{#if data?.monetization?.adGlobalTop}
		<div class="bc-container my-4">
			{@html data.monetization.adGlobalTop}
		</div>
	{/if}

	{#if data?.monetization?.adPageTop}
		<div class="bc-container my-4">
			{@html data.monetization.adPageTop}
		</div>
	{/if}

	{@render children()}

	{#if data?.monetization?.adPageBottom}
		<div class="bc-container my-6">
			{@html data.monetization.adPageBottom}
		</div>
	{/if}

	{#if data?.monetization?.adGlobalBottom}
		<div class="bc-container my-6">
			{@html data.monetization.adGlobalBottom}
		</div>
	{/if}

	{@html data?.monetization?.analyticsFooterScript || ''}

	<footer class="mt-14 border-t border-slate-200 bg-slate-50">
		<div class="bc-container grid gap-6 py-10 md:grid-cols-3">
			<div>
				<p class="text-base font-semibold">BayCharge.net</p>
				<p class="mt-2 text-sm text-slate-600">EV charging directory with city-first discovery and detailed station pages.</p>
			</div>
			<div>
				<p class="text-sm font-semibold uppercase tracking-wide text-slate-500">Explore</p>
				<ul class="mt-2 space-y-2 text-sm">
					<li><a href="/cities">Browse cities</a></li>
					<li><a href="/counties">Browse counties</a></li>
					<li><a href="/map">Charging map</a></li>
					<li><a href="/blog">Charging blog</a></li>
				</ul>
			</div>
			<div>
				<p class="text-sm font-semibold uppercase tracking-wide text-slate-500">Top routes</p>
				<ul class="mt-2 space-y-2 text-sm">
					<li><a href="/city/san-francisco">San Francisco chargers</a></li>
					<li><a href="/city/oakland">Oakland chargers</a></li>
					<li><a href="/city/san-jose">San Jose chargers</a></li>
				</ul>
			</div>
		</div>
	</footer>
</div>

<style>
	.menu-btn { display: none; }

	@media (max-width: 900px) {
		.menu-btn { display: inline-flex; }
		.main-nav {
			display: none;
			flex-direction: column;
			align-items: flex-start;
			gap: 0.25rem;
			border-top: 1px solid #e2e8f0;
			padding-top: 0.6rem;
		}
		.main-nav.open { display: flex; }
		.main-nav a {
			width: 100%;
			padding: 0.45rem 0.1rem;
		}
	}
</style>
