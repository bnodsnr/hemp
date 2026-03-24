import type { PageLoad } from './$types';
import { createApi } from '$lib/api';

export const load: PageLoad = async () => {
    try {
        const api = createApi(fetch);
		const [settings] = await Promise.all([
			api.settings.getSettings()
		]);
		return {
			settings: settings || [],
		};
	} catch (error) {
		console.error('Error loading products:', error);
		return {
			settings: []
		};
	}
};
