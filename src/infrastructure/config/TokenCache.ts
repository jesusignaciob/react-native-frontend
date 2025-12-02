import * as SecureStore from 'expo-secure-store';
import { TokenCache } from '@clerk/clerk-expo/dist/cache';

/**
 * Token cache implementation using expo-secure-store
 * Provides secure storage for Clerk authentication tokens
 */
class SecureTokenCache implements TokenCache {
    /**
     * Get token from secure storage
     */
    async getToken(key: string): Promise<string | null> {
        try {
            const value = await SecureStore.getItemAsync(key);
            return value;
        } catch (error) {
            console.error(`Error getting token for key ${key}:`, error);
            return null;
        }
    }

    /**
     * Save token to secure storage
     */
    async saveToken(key: string, value: string): Promise<void> {
        try {
            await SecureStore.setItemAsync(key, value);
        } catch (error) {
            console.error(`Error saving token for key ${key}:`, error);
            throw error;
        }
    }

    /**
     * Clear token from secure storage
     */
    async clearToken(key: string): Promise<void> {
        try {
            await SecureStore.deleteItemAsync(key);
        } catch (error) {
            console.error(`Error clearing token for key ${key}:`, error);
            // Don't throw on clear errors
        }
    }
}

// Export singleton instance
export const tokenCache = new SecureTokenCache();
