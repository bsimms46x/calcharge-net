<script lang="ts">
	let { data, form } = $props();
</script>

<svelte:head>
	<title>Contact | BayCharge.net</title>
	<meta name="description" content="Contact BayCharge with questions, feedback, or advertising inquiries. We're happy to help EV drivers find charging stations and connect businesses with our audience." />
</svelte:head>

<main class="bc-container py-10 md:py-14">
	<div class="mx-auto grid max-w-5xl gap-6 md:grid-cols-[1fr_1.2fr]">
		<section class="bc-card p-6 md:p-7">
			<p class="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Contact</p>
			<h1 class="mt-2 text-3xl font-bold text-slate-900">Get in touch</h1>
			<p class="mt-3 text-slate-600">
				Questions, feedback, corrections, issue reports, or partnership ideas — send us a note.
			</p>

			<div class="mt-6 space-y-3 text-sm text-slate-700">
				<div class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
					<strong>General inquiries:</strong> Contact form
				</div>
				<div class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
					<strong>Advertising inquiries:</strong> Choose “Advertising” in the form
				</div>
			</div>
		</section>

		<section class="bc-card p-6 md:p-7">
			{#if form?.success}
				<div class="mb-4 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
					{form.message}
				</div>
			{/if}
			{#if form?.error}
				<div class="mb-4 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">
					{form.error}
				</div>
			{/if}

			<form method="POST" action="?/submit" class="space-y-4">
				<div>
					<label for="name" class="mb-1 block text-sm font-medium text-slate-700">Name</label>
					<input id="name" name="name" required class="field" value={form?.values?.name ?? ''} />
				</div>

				<div>
					<label for="email" class="mb-1 block text-sm font-medium text-slate-700">Email</label>
					<input id="email" name="email" type="email" required class="field" value={form?.values?.email ?? ''} />
				</div>

				<div>
					<label for="inquiryType" class="mb-1 block text-sm font-medium text-slate-700">Inquiry type</label>
					<select id="inquiryType" name="inquiryType" class="field" value={form?.values?.inquiryType ?? data.defaultType ?? 'general'}>
						<option value="general">General</option>
						<option value="report_issue">Report an issue</option>
						<option value="advertising">Advertising</option>
					</select>
				</div>

				<div>
					<label for="subject" class="mb-1 block text-sm font-medium text-slate-700">Subject</label>
					<input id="subject" name="subject" required class="field" value={form?.values?.subject ?? ''} />
				</div>

				<div>
					<label for="message" class="mb-1 block text-sm font-medium text-slate-700">Message</label>
					<textarea id="message" name="message" rows="6" required class="field">{form?.values?.message ?? ''}</textarea>
				</div>

				<button type="submit" class="bc-btn w-full sm:w-auto">Send message</button>
			</form>
		</section>
	</div>
</main>

<style>
	.field {
		width: 100%;
		border: 1px solid #cbd5e1;
		border-radius: 10px;
		padding: 0.65rem 0.75rem;
		font-size: 0.95rem;
		background: #fff;
	}

	textarea.field {
		resize: vertical;
	}
</style>
