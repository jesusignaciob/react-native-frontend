import { create } from 'zustand';
import { User } from '@core/entities/User';
import { SignInWithEmailUseCase } from '@domain/use-cases/auth/SignInWithEmailUseCase';
import { SignUpWithEmailUseCase } from '@domain/use-cases/auth/SignUpWithEmailUseCase';
import { SignOutUseCase } from '@domain/use-cases/auth/SignOutUseCase';
import { GetCurrentUserUseCase } from '@domain/use-cases/auth/GetCurrentUserUseCase';
import { IAuthRepository } from '@core/interfaces/repositories/IAuthRepository';
import { AppError, AuthError } from '@shared/errors';
import { setApiTokenProvider } from '@data/services/api-client';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Use cases (injected)
  signInUseCase: SignInWithEmailUseCase | null;
  signUpUseCase: SignUpWithEmailUseCase | null;
  signOutUseCase: SignOutUseCase | null;
  getCurrentUserUseCase: GetCurrentUserUseCase | null;

  // Actions
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
  clearError: () => void;
  initializeAuth: () => Promise<void>;

  // Dependency injection
  injectDependencies: (repository: IAuthRepository, getToken: () => Promise<string | null>) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  // Use cases (initially null, injected later)
  signInUseCase: null,
  signUpUseCase: null,
  signOutUseCase: null,
  getCurrentUserUseCase: null,

  /**
   * Inject dependencies (repository and use cases)
   */
  injectDependencies: (repository: IAuthRepository, getToken: () => Promise<string | null>) => {
    // Set token provider for API client
    setApiTokenProvider(getToken);

    // Create use cases with injected repository
    set({
      signInUseCase: new SignInWithEmailUseCase(repository),
      signUpUseCase: new SignUpWithEmailUseCase(repository),
      signOutUseCase: new SignOutUseCase(repository),
      getCurrentUserUseCase: new GetCurrentUserUseCase(repository),
    });
  },

  /**
   * Login with email and password
   */
  login: async (email: string, password: string) => {
    const { signInUseCase } = get();
    if (!signInUseCase) {
      throw new Error('Dependencies not injected');
    }

    set({ isLoading: true, error: null });
    try {
      const response = await signInUseCase.execute({ email, password });
      set({
        user: response.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error: unknown) {
      const errorMessage =
        error instanceof AuthError
          ? error.getUserFriendlyMessage()
          : error instanceof AppError
            ? error.message
            : 'Login failed. Please try again.';
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: errorMessage,
      });
      throw error;
    }
  },

  /**
   * Register new user
   */
  register: async (email: string, password: string, name: string) => {
    const { signUpUseCase } = get();
    if (!signUpUseCase) {
      throw new Error('Dependencies not injected');
    }

    set({ isLoading: true, error: null });
    try {
      const response = await signUpUseCase.execute({ email, password, name });
      set({
        user: response.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error: unknown) {
      const errorMessage =
        error instanceof AuthError
          ? error.getUserFriendlyMessage()
          : error instanceof AppError
            ? error.message
            : 'Registration failed. Please try again.';
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: errorMessage,
      });
      throw error;
    }
  },

  /**
   * Logout current user
   */
  logout: async () => {
    const { signOutUseCase } = get();
    if (!signOutUseCase) {
      throw new Error('Dependencies not injected');
    }

    set({ isLoading: true });
    try {
      await signOutUseCase.execute();
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    }
  },

  /**
   * Set user manually
   */
  setUser: (user: User | null) => {
    set({
      user,
      isAuthenticated: user !== null,
    });
  },

  /**
   * Clear error
   */
  clearError: () => {
    set({ error: null });
  },

  /**
   * Initialize authentication state
   */
  initializeAuth: async () => {
    const { getCurrentUserUseCase } = get();
    if (!getCurrentUserUseCase) {
      // Dependencies not yet injected, skip initialization
      return;
    }

    set({ isLoading: true });
    try {
      const user = await getCurrentUserUseCase.execute();
      set({
        user,
        isAuthenticated: user !== null,
        isLoading: false,
      });
    } catch (error) {
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  },
}));
