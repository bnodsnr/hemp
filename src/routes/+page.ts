import type { PageLoad } from './$types';
import { createApi } from '$lib/api';

export const load: PageLoad = async ({ fetch }) => {
	try {
		// Create API client with SvelteKit's fetch
		const api = createApi(fetch);
		// Fetch data for various sections in parallel
		const [categoriesData,heroBannersData, promoBannersData, trendingData, flashSalesData, allSubCategoriesData, allProductsData, blogsData, settingsData, testimonialsData, bestSellersData] = await Promise.all([
			api.categories.getCategories(),
            api.heroBanners.getHeroBanners(),
            api.promoBanners.getPromoBanners(),
            api.trendingProducts.getTrendingProducts(),
			api.flashSales.getFlashSales(),
			api.products.getAllSubCategories(),
			api.products.getAllProducts(),
			api.blogs.getLimitBlogs(),
			api.settings.getSettings(),
			api.testimonials.getTestimonials(),
			api.products.getBestSellers()
		]);
		const result = {
			heroBannersData: heroBannersData,
			promoBannersData: promoBannersData,
            categoriesData: categoriesData,
            trendingData:trendingData,
			flashSalesData: flashSalesData, 
            allSubCategoriesData: allSubCategoriesData,
            allProductsData: allProductsData,
            blogsData: blogsData,
            testimonialsData: testimonialsData,
            settingsData: settingsData,
            bestSellersData: bestSellersData
		};
		return result;
	} catch (error) {
		console.error('[+page.ts] Error loading page data:', error);
		return {
			promoBanners: null,
			categoriesData: null,
			trendingData: null,
			flashSalesData: null,
			blogsData: null,
			testimonialsData: null,
			settingsData: null
		};
	}
};
