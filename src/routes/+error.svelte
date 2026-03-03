<script lang="ts">
	let { status } = $props();

	const isServerError = status >= 500;
	const showNotFound = !isServerError;
</script>

<svelte:head>
	<title>{showNotFound ? '404 | Page Not Found' : `${status} | Server Error`} | calcharge</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="bc-container error-wrap">
	<section class="error-card" class:server={isServerError}>
		<div class="error-code">{showNotFound ? '404' : status}</div>
		<h1>{showNotFound ? 'Page not found' : 'Server error'}</h1>
		<p>
			{showNotFound
				? "Sorry, we couldn't find that page. How about returning to the home page or jumping to Cities or Map?"
				: 'Sorry, something went wrong on our side. Please try again in a moment.'}
		</p>

		<div class="link-row" role="navigation" aria-label="Helpful links">
			<a href="/" class="bc-btn">Home</a>
			<a href="/cities" class="bc-btn-outline">Cities</a>
			<a href="/map" class="bc-btn-outline">Map</a>
		</div>
	</section>
</main>

<style>
	.error-wrap {
		min-height: 62vh;
		display: grid;
		place-items: center;
		padding-top: 2.5rem;
		padding-bottom: 2.5rem;
	}

	.error-card {
		width: 100%;
		max-width: 760px;
		border: 1px solid #e2e8f0;
		border-radius: 18px;
		background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
		padding: 2.25rem 1.5rem;
		text-align: center;
		box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
	}

	.error-card.server {
		background: linear-gradient(180deg, #fff 0%, #fff7f7 100%);
		border-color: #fecaca;
	}

	.error-code {
		font-size: clamp(3.6rem, 10vw, 6.5rem);
		line-height: 1;
		font-weight: 800;
		letter-spacing: -0.03em;
		color: #0f172a;
	}

	h1 {
		margin-top: 0.4rem;
		font-size: clamp(1.3rem, 3vw, 2rem);
		font-weight: 700;
		color: #0f172a;
	}

	p {
		margin: 0.8rem auto 0;
		max-width: 56ch;
		color: #475569;
	}

	.link-row {
		margin-top: 1.35rem;
		display: flex;
		justify-content: center;
		gap: 0.6rem;
		flex-wrap: wrap;
	}

	@media (max-width: 640px) {
		.error-card {
			padding: 1.7rem 1rem;
		}
	}
</style>
