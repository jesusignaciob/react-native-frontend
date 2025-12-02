import { useAuth, useSignIn, useSignUp, useUser } from '@clerk/clerk-expo';
import { ClerkAuthService } from '@data/services/ClerkAuthService';
import { ClerkAuthRepository } from '@data/repositories/ClerkAuthRepository';
import { IAuthRepository } from '@core/interfaces/repositories/IAuthRepository';
import { useMemo } from 'react';

/**
 * Clerk-specific authentication hook
 * Provides bridge between Clerk and application
 * Follows Single Responsibility and Dependency Inversion principles
 */
export const useClerkAuth = () => {
    const { signIn } = useSignIn();
    const { signUp } = useSignUp();
    const auth = useAuth();
    const { user } = useUser();

    // Create Clerk auth service
    const authService = useMemo(
        () => new ClerkAuthService(signIn, signUp, auth, user),
        [signIn, signUp, auth, user]
    );

    // Create Clerk auth repository
    const authRepository: IAuthRepository = useMemo(
        () => new ClerkAuthRepository(authService, () => user),
        [authService, user]
    );

    return {
        authRepository,
        authService,
        isLoaded: auth.isLoaded,
        isSignedIn: auth.isSignedIn,
        user,
    };
};
