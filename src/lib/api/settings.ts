/**
 * Product-related API calls
 */

import type { ApiClient } from './client';
import type { SettingsData} from './types';

export class SettingApi {
    constructor(private client: ApiClient) {}

    /**
     * Get all categories
     */
    async getSettings(): Promise<SettingsData[]> {
        const response = await this.client.get<SettingsData[]>('/api/get-settings/');
        // Client already unwraps { success, message, data } format
        // So response is already the data array, or null
        return response || [];
    }
}
