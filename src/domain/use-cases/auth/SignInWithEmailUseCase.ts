import { IAuthRepository } from '@core/interfaces/repositories/IAuthRepository';
import { LoginCredentials, AuthResponse } from '@core/entities/User';

/**
 * Sign in with email use case
 * Follows Single Responsibility and Dependency Inversion principles
 */
export class SignInWithEmailUseCase {
    constructor(private authRepository: IAuthRepository) { }

    async execute(credentials: LoginCredentials): Promise<AuthResponse> {
        // Validate credentials
        if (!credentials.email || !credentials.password) {
            throw new Error('Email and password are required');
        }

        if (!this.isValidEmail(credentials.email)) {
            throw new Error('Invalid email format');
        }

        // Execute sign in through repository
        return await this.authRepository.login(credentials);
    }

    private isValidEmail(email: string): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}
