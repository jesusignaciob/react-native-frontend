import { useAuth, useSignIn, useSignUp, useUser } from '@clerk/clerk-expo';
import { IAuthService } from '@core/interfaces/services/IAuthService';
import { LoginCredentials, RegisterData, OAuthProvider } from '@core/entities/User';
import { AuthError, AuthErrorCode } from '@shared/errors/AuthError';

/**
 * Clerk authentication service implementation
 * Encapsulates all Clerk SDK interactions
 * Follows Single Responsibility and Dependency Inversion principles
 */
export class ClerkAuthService implements IAuthService {
    private signIn: ReturnType<typeof useSignIn>['signIn'];
    private signUp: ReturnType<typeof useSignUp>['signUp'];
    private auth: ReturnType<typeof useAuth>;
    private setActive: ReturnType<typeof useSignIn>['setActive'];

    constructor(
        signIn: ReturnType<typeof useSignIn>['signIn'],
        signUp: ReturnType<typeof useSignUp>['signUp'],
        auth: ReturnType<typeof useAuth>,
        setActive: ReturnType<typeof useSignIn>['setActive']
    ) {
        this.signIn = signIn;
        this.signUp = signUp;
        this.auth = auth;
        this.setActive = setActive;
    }

    /**
     * Sign in with email and password
     */
    async signInWithEmail(credentials: LoginCredentials): Promise<void> {
        try {
            if (!this.signIn) {
                throw new AuthError('Sign in not initialized', AuthErrorCode.UNKNOWN_ERROR);
            }

            const result = await this.signIn.create({
                identifier: credentials.email,
                password: credentials.password,
            });

            if (result.status === 'complete') {
                if (this.setActive) {
                    await this.setActive({ session: result.createdSessionId });
                }
            } else {
                throw new AuthError('Sign in incomplete', AuthErrorCode.UNKNOWN_ERROR);
            }
        } catch (error) {
            throw AuthError.fromClerkError(error);
        }
    }

    /**
     * Sign up with email and password
     */
    async signUpWithEmail(data: RegisterData): Promise<void> {
        try {
            if (!this.signUp) {
                throw new AuthError('Sign up not initialized', AuthErrorCode.UNKNOWN_ERROR);
            }

            // Split name into first and last name
            const nameParts = data.name.trim().split(' ');
            const firstName = nameParts[0] || '';
            const lastName = nameParts.slice(1).join(' ') || '';

            const result = await this.signUp.create({
                emailAddress: data.email,
                password: data.password,
                firstName,
                lastName,
            });

            // Check if email verification is required
            if (result.status === 'missing_requirements') {
                // Prepare email verification
                await this.signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
                throw new AuthError(
                    'Email verification required',
                    AuthErrorCode.VERIFICATION_REQUIRED
                );
            }

            if (result.status === 'complete') {
                if (this.setActive) {
                    await this.setActive({ session: result.createdSessionId });
                }
            } else {
                throw new AuthError('Sign up incomplete', AuthErrorCode.UNKNOWN_ERROR);
            }
        } catch (error) {
            if (error instanceof AuthError) {
                throw error;
            }
            throw AuthError.fromClerkError(error);
        }
    }

    /**
     * Sign in with OAuth provider
     */
    async signInWithOAuth(provider: OAuthProvider): Promise<void> {
        try {
            // OAuth implementation will be handled in the UI layer
            // This method is a placeholder for the service contract
            throw new AuthError('OAuth not implemented in service', AuthErrorCode.OAUTH_ERROR);
        } catch (error) {
            throw AuthError.fromClerkError(error);
        }
    }

    /**
     * Sign out current user
     */
    async signOut(): Promise<void> {
        try {
            await this.auth.signOut();
        } catch (error) {
            throw AuthError.fromClerkError(error);
        }
    }

    /**
     * Get current session token
     */
    async getSessionToken(): Promise<string | null> {
        try {
            const token = await this.auth.getToken();
            return token;
        } catch (error) {
            console.error('Error getting session token:', error);
            return null;
        }
    }

    /**
     * Check if user is signed in
     */
    isSignedIn(): boolean {
        return this.auth.isSignedIn || false;
    }

    /**
     * Check if authentication state is loaded
     */
    isLoaded(): boolean {
        return this.auth.isLoaded || false;
    }
}
