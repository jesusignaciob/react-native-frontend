import { LoginCredentials, RegisterData, OAuthProvider } from '../../entities/User';

/**
 * Authentication service interface
 * Defines contract for authentication operations
 * Separates authentication logic from data persistence
 */
export interface IAuthService {
    /**
     * Sign in with email and password
     */
    signInWithEmail(credentials: LoginCredentials): Promise<void>;

    /**
     * Sign up with email and password
     */
    signUpWithEmail(data: RegisterData): Promise<void>;

    /**
     * Sign in with OAuth provider
     */
    signInWithOAuth(provider: OAuthProvider): Promise<void>;

    /**
     * Sign out current user
     */
    signOut(): Promise<void>;

    /**
     * Get current session token
     */
    getSessionToken(): Promise<string | null>;

    /**
     * Check if user is signed in
     */
    isSignedIn(): boolean;

    /**
     * Check if authentication state is loaded
     */
    isLoaded(): boolean;
}
