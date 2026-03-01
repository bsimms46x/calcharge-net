// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			user: { sub?: string; email?: string; roles?: string[] } | null;
			brand?: import('$lib/server/brand').BrandConfig;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
