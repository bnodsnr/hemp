import type { PageServerLoad } from './$types';
import { createApi } from '$lib/api';

export const load: PageServerLoad = async ({ fetch }) => {
	console.log('[+page.server] Starting data load...');
	
	try {
		// Create API client with SvelteKit's fetch
		const api = createApi(fetch);
		console.log('[+page.server] API client created');

		// Fetch data for various sections in parallel
		console.log('[+page.server] Fetching promo banners...');
		const [categoriesData, promoBannersData] = await Promise.all([
			api.categories.getCategories(),
			// api.products.getTrending(),
			// api.sales.getFlashSales(),
			api.banners.getPromoBanners(),
			//api.collections.getCollections()
		]);

		console.log('[+page.server] Promo banners fetched:', promoBannersData);
		console.log('[+page.server] Is promoBannersData null?', promoBannersData === null);
		console.log('[+page.server] Is promoBannersData array?', Array.isArray(promoBannersData));
		if (promoBannersData) {
			console.log('[+page.server] Promo banners count:', promoBannersData.length);
		}

		const result = {
			// trending: trendingData,
			// flashSales: flashSalesData,
			promoBanners: promoBannersData,
			categoriesData: categoriesData
			// collections: collectionsData
		};
		
		console.log('[+page.server] Returning result:', result);
		return result;
	} catch (error) {
		console.error('[+page.server] Error loading page data:', error);
		return {
			// trending: null,
			// flashSales: null,
			promoBanners: null,
			//collections: null
		};
	}
};