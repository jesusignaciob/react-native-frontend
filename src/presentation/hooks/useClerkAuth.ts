import { useAuth, useSignIn, useSignUp, useUser } from '@clerk/clerk-expo';
import { ClerkAuthService } from '@data/services/ClerkAuthService';
import { ClerkAuthRepository } from '@data/repositories/ClerkAuthRepository';
import { IAuthRepository } from '@core/interfaces/repositories/IAuthRepository';
import { useMemo, useRef, useEffect } from 'react';

/**
 * Clerk-specific authentication hook
 * Provides bridge between Clerk and application
 * Follows Single Responsibility and Dependency Inversion principles
 */
export const useClerkAuth = () => {
    const { signIn, setActive } = useSignIn();
    const { signUp } = useSignUp();
    const auth = useAuth();
    const { user, isLoaded: isUserLoaded } = useUser();

    // Use ref to keep track of latest user without triggering re-creation of repository
    const userRef = useRef(user);
    // Update ref synchronously to ensure repository always has latest user during execution
    userRef.current = user;

    // Create Clerk auth service
    const authService = useMemo(
        () => new ClerkAuthService(signIn, signUp, auth, setActive),
        [signIn, signUp, auth, setActive]
    );

    // Create Clerk auth repository
    // Pass a getter that reads from the ref, so the repository instance remains stable
    const authRepository: IAuthRepository = useMemo(
        () => new ClerkAuthRepository(authService, () => userRef.current),
        [authService]
    );

    return {
        authRepository,
        authService,
        isLoaded: auth.isLoaded,
        isSignedIn: auth.isSignedIn,
        user,
    };
};
