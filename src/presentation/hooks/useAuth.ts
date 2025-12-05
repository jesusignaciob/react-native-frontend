import { useEffect, useRef, useMemo } from 'react';
import { useAuthStore } from '../store/authStore';
import { useClerkAuth } from './useClerkAuth';

/**
 * Provider-agnostic authentication hook
 * Integrates Clerk with application store
 */
export const useAuth = () => {
  const {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    setUser,
    clearError,
    initializeAuth,
    injectDependencies,
  } = useAuthStore();

  const { authRepository, authService, isLoaded, isSignedIn, user: clerkUser } = useClerkAuth();

  // Track if dependencies have been injected
  const dependenciesInjected = useRef(false);

  // Create stable token provider function
  const tokenProvider = useMemo(
    () => () => authService.getSessionToken(),
    [authService]
  );

  // Inject dependencies only once when Clerk is loaded
  useEffect(() => {
    if (isLoaded && !dependenciesInjected.current) {
      injectDependencies(authRepository, tokenProvider);
      dependenciesInjected.current = true;
    }
  }, [isLoaded, authRepository, tokenProvider, injectDependencies]);

  // Sync Clerk user with store only when dependencies are ready
  useEffect(() => {
    if (isLoaded && dependenciesInjected.current && clerkUser) {
      // Only initialize if we don't have a user or if the user ID has changed
      if (user?.id !== clerkUser.id) {
        initializeAuth();
      }
    }
  }, [isLoaded, clerkUser?.id, user?.id]);

  return {
    user,
    isAuthenticated: isAuthenticated || isSignedIn || false,
    isLoading: isLoading || !isLoaded,
    error,
    login,
    register,
    logout,
    setUser,
    clearError,
    initializeAuth,
  };
};
