import type { PageLoad } from './$types';
import { error } from '@sveltejs/kit';
import { createApi } from '$lib/api';

export const load: PageLoad = async ({ params, fetch }) => {
	const { seo_slug, slug } = params;
	
	if (!slug) {
		throw error(404, 'Category slug is required');
	}
	
	try {
		// Create API client with SvelteKit's fetch
		const api = createApi(fetch);
		
		// Fetch category by unique slug
		const categoryData = await api.categories.getCategoryBySlug(slug);
		const settingsData = await api.settings.getSettings();
		
		if (!categoryData) {
			throw error(404, `Category not found: ${slug}`);
		}
		
		// Optional: Verify SEO slug matches for URL consistency
		if (categoryData.seo_slug && seo_slug !== categoryData.seo_slug) {
			console.warn(`SEO slug mismatch. Expected: ${categoryData.seo_slug}, Got: ${seo_slug}`);
		}
		
		return {
			category: categoryData,
			settingsData: settingsData,
			products: categoryData.products || [],
			subcategories: categoryData.subcategories || [],
			seo_slug,
			slug
		};
	} catch (e: any) {
		console.error('[+page.ts] Error loading category data:', e);
		if (e.status === 404) {
			throw e;
		}
		throw error(500, 'Failed to load category');
	}
};
