/**
 * Product-related API calls
 */

import type { ApiClient } from './client';
import type { BlogData} from './types';

export class BlogApi {
    constructor(private client: ApiClient) {}

    /**
     * Get all categories
     */
    async getLimitBlogs(): Promise<BlogData[]> {
        const response = await this.client.get<BlogData[]>('/api/get-blogs/');
        // Client already unwraps { success, message, data } format
        // So response is already the data array, or null
        return response || [];
    }
    async getBlogs(): Promise<BlogData[]> {
        const response = await this.client.get<BlogData[]>('/api/get-blogs/');
        // Client already unwraps { success, message, data } format
        // So response is already the data array, or null
        return response || [];
    }
}
