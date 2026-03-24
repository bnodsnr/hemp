import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const isDev = process.argv.includes('dev');
	
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			// SPA fallback for dynamic routes so adapter-static can be used on a static host
			fallback: 'index.html',
			precompress: true,
			// allow dynamic routes (they will be served client-side via the fallback)
			strict: false
		}),
		paths: {
			base: ''
		}
	}
};

export default config;
