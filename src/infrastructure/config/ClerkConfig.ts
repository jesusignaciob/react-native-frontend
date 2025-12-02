import Constants from 'expo-constants';

/**
 * Clerk configuration
 * Centralizes all Clerk-related configuration
 */
export class ClerkConfig {
    private static instance: ClerkConfig;

    private readonly publishableKey: string;

    private constructor() {
        const key = Constants.expoConfig?.extra?.clerkPublishableKey ||
            process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

        if (!key) {
            throw new Error(
                'Missing Clerk Publishable Key. ' +
                'Please add EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY to your .env file'
            );
        }

        this.publishableKey = key;
    }

    /**
     * Get singleton instance of ClerkConfig
     */
    public static getInstance(): ClerkConfig {
        if (!ClerkConfig.instance) {
            ClerkConfig.instance = new ClerkConfig();
        }
        return ClerkConfig.instance;
    }

    /**
     * Get Clerk publishable key
     */
    public getPublishableKey(): string {
        return this.publishableKey;
    }

    /**
     * Validate configuration
     * Throws error if configuration is invalid
     */
    public validate(): void {
        if (!this.publishableKey.startsWith('pk_')) {
            throw new Error('Invalid Clerk Publishable Key format');
        }
    }
}

// Export singleton instance
export const clerkConfig = ClerkConfig.getInstance();
