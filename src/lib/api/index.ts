/**
 * Main API exports - centralized API client
 */

import { ApiClient } from './client';
import { AuthApi } from './auth';
import { ProductsApi } from './products';
import { SalesApi } from './sales';
import { BannersApi } from './banners';
import { CategoriesApi } from './categories';
import { CollectionsApi } from './collections';
import { TrendigProducts } from './trendingproduct';
import { FlashSales } from './flashsale';
import { BlogApi } from './blogs';
import { SettingApi } from './settings';
import type { SettingsData } from './types';
import { TestimonialApi } from './testimonials';

/**
 * Create API instances with the provided fetch function
 * @param fetchFn - SvelteKit's fetch function
 * @param baseUrl - Optional base URL override (uses PUBLIC_BASE_URL by default)
 */
export function createApi(fetchFn: typeof fetch, baseUrl?: string) {
	const client = new ApiClient(fetchFn, baseUrl);
	return {
		auth: new AuthApi(client),
		products: new ProductsApi(client),
		sales: new SalesApi(client),
		heroBanners: new BannersApi(client),
		promoBanners: new BannersApi(client),
		collections: new CollectionsApi(client),
		categories: new CategoriesApi(client),	
		trendingProducts: new TrendigProducts(client),
		flashSales: new FlashSales(client),
		blogs: new BlogApi(client),
		settings: new SettingApi(client),
		testimonials: new TestimonialApi(client)
	};
}

// Export types
export * from './types';
export type { ApiClient } from './client';

// Convenience functions for common operations
import { browser } from '$app/environment';
import type { HeroBanner } from '$lib';
import test from 'node:test';

/**
 * Get products by category ID
 */
export async function getProductsByCategory(categoryId: number): Promise<any[]> {
	const api = createApi(fetch);
	return api.products.getByCategory(categoryId);
}

/**
 * Get all categories
 */
export async function getCategories(): Promise<any[]> {
	const api = createApi(fetch);
	const result = await api.categories.getCategories();
	// The API returns an array or an object with categories
	return Array.isArray(result) ? result : [];
}

/**
 * Get site settings
 */
export async function getSettings(): Promise<SettingsData[]> {
    const api = createApi(fetch);
    return api.settings.getSettings();
}
