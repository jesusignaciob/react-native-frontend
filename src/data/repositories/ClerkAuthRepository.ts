import { IAuthRepository } from '@core/interfaces/repositories/IAuthRepository';
import { IAuthService } from '@core/interfaces/services/IAuthService';
import {
    LoginCredentials,
    RegisterData,
    AuthResponse,
    User,
} from '@core/entities/User';
import { ClerkUserMapper } from '../mappers/ClerkUserMapper';
import { storageService } from '../storage/StorageService';
import { STORAGE_KEYS } from '@core/constants';
import { useUser } from '@clerk/clerk-expo';

/**
 * Clerk authentication repository implementation
 * Coordinates between auth service and storage
 * Follows Dependency Inversion and Single Responsibility principles
 */
export class ClerkAuthRepository implements IAuthRepository {
    constructor(
        private authService: IAuthService,
        private getUserFn: () => ReturnType<typeof useUser>['user']
    ) { }

    /**
     * Login with email and password
     */
    async login(credentials: LoginCredentials): Promise<AuthResponse> {
        try {
            // Sign in through auth service
            await this.authService.signInWithEmail(credentials);

            // Poll for user update (max 5 seconds)
            let user = null;
            let attempts = 0;
            while (!user && attempts < 10) {
                await new Promise(resolve => setTimeout(resolve, 500));
                user = await this.getCurrentUser();
                attempts++;
                if (!user) console.log(`Polling for user... attempt ${attempts}`);
            }

            if (!user) {
                console.warn('Login successful but user data not available yet. Using temp user.');
                // If still no user, create a minimal user object
                // The user will be fully populated on next app load or when useUser updates
                return {
                    user: {
                        id: 'temp',
                        email: credentials.email,
                        name: credentials.email.split('@')[0],
                        createdAt: new Date(),
                        updatedAt: new Date(),
                        // role: 'seller', // Removed default role
                    },
                    tokens: undefined,
                };
            }

            return {
                user,
                tokens: undefined, // Clerk manages tokens internally
            };
        } catch (error) {
            throw error;
        }
    }

    /**
     * Register new user
     */
    async register(data: RegisterData): Promise<AuthResponse> {
        try {
            // Sign up through auth service
            await this.authService.signUpWithEmail(data);

            // Get current user
            const user = await this.getCurrentUser();
            if (!user) {
                throw new Error('Failed to retrieve user after registration');
            }

            return {
                user,
                tokens: undefined, // Clerk manages tokens internally
            };
        } catch (error) {
            throw error;
        }
    }

    /**
     * Logout current user
     */
    async logout(): Promise<void> {
        try {
            await this.authService.signOut();
        } catch (error) {
            console.error('Error during logout:', error);
        } finally {
            // Clear local storage
            await storageService.removeItem(STORAGE_KEYS.USER_DATA);
        }
    }

    /**
     * Get current authenticated user
     */
    async getCurrentUser(): Promise<User | null> {
        try {
            const clerkUser = this.getUserFn();

            if (!clerkUser) {
                // Try to get from cache
                const cachedUser = await storageService.getItem<User>(STORAGE_KEYS.USER_DATA);
                return cachedUser;
            }

            // Map Clerk user to domain user
            const user = ClerkUserMapper.toDomain(clerkUser);

            // Cache user data
            await storageService.setItem(STORAGE_KEYS.USER_DATA, user);

            return user;
        } catch (error) {
            console.error('Error getting current user:', error);
            return null;
        }
    }

    /**
     * Get current session token
     */
    async getSessionToken(): Promise<string | null> {
        try {
            return await this.authService.getSessionToken();
        } catch (error) {
            console.error('Error getting session token:', error);
            return null;
        }
    }
}
