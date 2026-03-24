import type { PageLoad } from './$types';
import { error } from '@sveltejs/kit';
import { createApi } from '$lib/api';

export const load: PageLoad = async ({ params, fetch }) => {
	const { seo_slug, slug } = params;
	console.log('Loading product page for slug:', slug);
	
	if (!slug) {
		throw error(404, 'Product slug is required');
	}
	
	try {
		// Create API client with SvelteKit's fetch
		const api = createApi(fetch);
		
		// Fetch product by unique slug
		const productData = await api.products.getProductBySlug(slug);
		const relatedProducts = await api.products.getRelatedProducts(slug);
		
		if (!productData) {
			throw error(404, `Product not found: ${slug}`);
		}
		
		// Optional: Verify SEO slug matches for URL consistency
		// if (productData.seo_slug && seo_slug !== productData.seo_slug) {
		// 	console.warn(`SEO slug mismatch. Expected: ${productData.seo_slug}, Got: ${seo_slug}`);
		// }
		
		return {
			product: productData,
			relatedProducts,
			seo_slug,
			slug
		};
	} catch (e: any) {
		console.error('[+page.ts] Error loading product data:', e);
		if (e.status === 404) {
			throw e;
		}
		throw error(500, 'Failed to load product');
	}
};
