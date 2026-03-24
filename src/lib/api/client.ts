/**
 * Base API client for making HTTP requests
 */

import { env } from '$env/dynamic/public';

export class ApiClient {
	private fetch: typeof fetch;
	private baseUrl: string;

	constructor(fetchFn: typeof fetch, baseUrl?: string) {
		this.fetch = fetchFn;
		this.baseUrl = baseUrl || env.PUBLIC_BASE_URL || '';
	}
	
	/**
	 * Construct full URL from endpoint
	 */
	private getUrl(endpoint: string): string {
		// If endpoint is already a full URL, return as is
		if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
			return endpoint;
		}
		// Otherwise, prepend base URL
		return this.baseUrl ? `${this.baseUrl}${endpoint}` : endpoint;
	}

	/**
	 * Make a GET request to the API
	 */
	async get<T>(endpoint: string): Promise<T | null> {
		try {
			const url = this.getUrl(endpoint);
			const response = await this.fetch(url);
			if (!response.ok) {
				const errorText = await response.text();
				console.error(`[API] Error body:`, errorText);
				return null;
			}
			
			const data = await response.json();
			// Handle API wrapper format: { success, message, data }
			if (data && typeof data === 'object' && 'success' in data && 'data' in data) {
				return data.data as T;
			}
			
			return data as T;
		} catch (error) {
			console.error(`[API] Failed to fetch ${endpoint}:`, error);
			return null;
		}
	}

	/**
	 * Make a POST request to the API
	 */
	async post<T>(endpoint: string, data?: unknown): Promise<T | null> {
		try {
			const url = this.getUrl(endpoint);
			
			const response = await this.fetch(url, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: data ? JSON.stringify(data) : undefined
			});
			
			
			if (!response.ok) {
				
				const errorText = await response.text();
				console.error(`[API] Error body:`, errorText);
				return null;
			}
			
			const responseData = await response.json();
		
			// Handle API wrapper format: { success, message, data }
			if (responseData && typeof responseData === 'object' && 'success' in responseData && 'data' in responseData) {
				
				return responseData.data as T;
			}
			
			return responseData as T;
		} catch (error) {
			console.error(`[API] Failed to post to ${endpoint}:`, error);
			return null;
		}
	}
}
