<script lang="ts">
	import '../app.css';

	let { children, data } = $props();
	let searchOpen = $state(false);
	let mobileMenuOpen = $state(false);

	const brand = $derived(data?.brand ?? { name: 'CalCharge', domain: 'calcharge.net', key: 'calcharge', themeColor: '#0ea5e9' });

	const socialIcons = {
		instagram: 'https://cdn.baycharge.net/baycharge/shared/icons/social/instagram.svg',
		facebook: 'https://cdn.baycharge.net/baycharge/shared/icons/social/facebook.svg',
		bluesky: 'https://cdn.baycharge.net/baycharge/shared/icons/social/bluesky.svg',
		youtube: 'https://cdn.baycharge.net/baycharge/shared/icons/social/youtube.svg',
		pinterest: 'https://cdn.baycharge.net/baycharge/shared/icons/social/pinterest.svg',
		linkedin: 'https://cdn.baycharge.net/baycharge/shared/icons/social/linkedin.svg'
	};
</script>

<svelte:head>
	<link rel="icon" type="image/png" href="/favicon.png" />
	{@html data?.monetization?.adGlobalHeaderScript || ''}
</svelte:head>

<div class="min-h-screen bg-white text-slate-900">
	<header class="border-b border-slate-200 bg-white">
		<div class="bc-container py-3">
			<div class="flex items-center justify-between">
				<a href="/" class="flex items-center" aria-label={`${brand?.name}.net home`}>
					<span class="logo-text" style="color: {brand?.themeColor ?? '#0ea5e9'}">{brand?.name ?? 'CalCharge'}<span class="logo-dot">.net</span></span>
				</a>

				<div class="right-controls flex items-center gap-4">
					<nav class="main-nav flex items-center gap-5 text-sm font-medium text-slate-700">
						<a href="/">Home</a>
						<a href="/cities">Cities</a>
						<a href="/counties">Counties</a>
						<a href="/connectors">Connectors</a>
						<a href="/map">Map</a>
						<a href="/blog">Blog</a>
						<a href="/resources">Resources</a>
						<a href="/about">About</a>
						<a href="/contact">Contact</a>
					</nav>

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

			<nav class="mobile-nav mt-3 text-sm font-medium text-slate-700" class:open={mobileMenuOpen}>
				<a href="/" onclick={() => (mobileMenuOpen = false)}>Home</a>
				<a href="/cities" onclick={() => (mobileMenuOpen = false)}>Cities</a>
				<a href="/counties" onclick={() => (mobileMenuOpen = false)}>Counties</a>
				<a href="/connectors" onclick={() => (mobileMenuOpen = false)}>Connectors</a>
				<a href="/map" onclick={() => (mobileMenuOpen = false)}>Map</a>
				<a href="/blog" onclick={() => (mobileMenuOpen = false)}>Blog</a>
				<a href="/resources" onclick={() => (mobileMenuOpen = false)}>Resources</a>
				<a href="/about" onclick={() => (mobileMenuOpen = false)}>About</a>
				<a href="/contact" onclick={() => (mobileMenuOpen = false)}>Contact</a>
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
		<div class="bc-container grid gap-6 py-10 md:grid-cols-4">
			<div>
				<p class="text-base font-semibold">{brand?.name ?? 'CalCharge'}.net</p>
				<p class="mt-2 text-sm text-slate-600">California EV charging directory with statewide coverage.</p>
			</div>
			<div>
				<p class="text-sm font-semibold uppercase tracking-wide text-slate-500">Explore</p>
				<ul class="mt-2 space-y-2 text-sm">
					<li><a href="/cities">Browse cities</a></li>
					<li><a href="/counties">Browse counties</a></li>
					<li><a href="/map">Charging map</a></li>
					<li><a href="/blog">Charging blog</a></li>
					<li><a href="/resources">EV resources</a></li>
					<li><a href="/about">About</a></li>
					<li><a href="/contact">Contact</a></li>
					<li><a href="/contact?type=advertising">Advertising inquiry</a></li>
				</ul>
			</div>
			<div>
				<p class="text-sm font-semibold uppercase tracking-wide text-slate-500">Top routes</p>
				<ul class="mt-2 space-y-2 text-sm">
					<li><a href="/city/ca/los-angeles">Los Angeles chargers</a></li>
					<li><a href="/city/ca/san-francisco">San Francisco chargers</a></li>
					<li><a href="/city/ca/san-diego">San Diego chargers</a></li>
				</ul>
			</div>
			<div>
				<p class="text-sm font-semibold uppercase tracking-wide text-slate-500">Social</p>
				<div class="mt-3 flex flex-wrap gap-2">
					<a class="social-pill" href={data?.social?.instagram || 'https://instagram.com'} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
						<img src={socialIcons.instagram} alt="Instagram" loading="lazy" />
						<span>Instagram</span>
					</a>
					<a class="social-pill" href={data?.social?.facebook || 'https://facebook.com'} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
						<img src={socialIcons.facebook} alt="Facebook" loading="lazy" />
						<span>Facebook</span>
					</a>
					<a class="social-pill" href={data?.social?.bluesky || 'https://bsky.app'} target="_blank" rel="noopener noreferrer" aria-label="Bluesky">
						<img src={socialIcons.bluesky} alt="Bluesky" loading="lazy" />
						<span>Bluesky</span>
					</a>
					<a class="social-pill" href={data?.social?.youtube || 'https://youtube.com'} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
						<img src={socialIcons.youtube} alt="YouTube" loading="lazy" />
						<span>YouTube</span>
					</a>
					<a class="social-pill" href={data?.social?.pinterest || 'https://pinterest.com'} target="_blank" rel="noopener noreferrer" aria-label="Pinterest">
						<img src={socialIcons.pinterest} alt="Pinterest" loading="lazy" />
						<span>Pinterest</span>
					</a>
					<a class="social-pill" href={data?.social?.linkedin || 'https://linkedin.com'} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
						<img src={socialIcons.linkedin} alt="LinkedIn" loading="lazy" />
						<span>LinkedIn</span>
					</a>
				</div>
			</div>
		</div>
		<div class="border-t border-slate-200">
			<div class="bc-container py-4 text-center text-xs text-slate-500">
				© {new Date().getFullYear()} {brand?.name ?? 'CalCharge'}.net. All rights reserved. &nbsp;·&nbsp; <a href="/privacy" class="hover:underline">Privacy Policy</a>
			</div>
		</div>
	</footer>
</div>

<style>
	.logo-text {
		font-size: 1.35rem;
		font-weight: 800;
		letter-spacing: -0.02em;
		line-height: 1;
	}
	.logo-dot {
		color: #64748b;
		font-weight: 400;
	}
	.menu-btn { display: none; }
	.mobile-nav { display: none; }
	.social-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		border: 1px solid #cbd5e1;
		border-radius: 999px;
		padding: 0.3rem 0.55rem;
		background: #fff;
		font-size: 0.75rem;
		font-weight: 600;
		color: #334155;
	}
	.social-pill img { width: 14px; height: 14px; }
	.social-pill:hover { background: #f8fafc; border-color: #94a3b8; }

	@media (max-width: 900px) {
		.menu-btn { display: inline-flex; }
		.main-nav { display: none; }
		.mobile-nav {
			display: none;
			flex-direction: column;
			gap: 0.25rem;
			border-top: 1px solid #e2e8f0;
			padding-top: 0.6rem;
		}
		.mobile-nav.open { display: flex; }
		.mobile-nav a {
			width: 100%;
			padding: 0.45rem 0.1rem;
		}
	}
</style>
