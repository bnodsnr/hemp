import type { PageLoad } from './$types';
import { error } from '@sveltejs/kit';
import { createApi } from '$lib/api';

export const load: PageLoad = async ({ params, fetch }) => {
 
    try {
        // Create API client with SvelteKit's fetch
        const api = createApi(fetch);
        
        // Fetch category by unique slug
        const blogsData = await api.blogs.getBlogs();
        console.log("blogsData:", blogsData);
        const settingsData = await api.settings.getSettings();
        
        if (!blogsData) {
            throw error(404, `Category not found:`);
        }
        
        // Optional: Verify SEO slug matches for URL consistency
        
        return {
            blogsData: blogsData,
            settingsData: settingsData,
           
        };
    } catch (e: any) {
        console.error('[+page.ts] Error loading category data:', e);
        if (e.status === 404) {
            throw e;
        }
        throw error(500, 'Failed to load category');
    }
};
