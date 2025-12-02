import { IAuthRepository } from '@core/interfaces/repositories/IAuthRepository';
import { RegisterData, AuthResponse } from '@core/entities/User';

/**
 * Sign up with email use case
 * Follows Single Responsibility and Dependency Inversion principles
 */
export class SignUpWithEmailUseCase {
    constructor(private authRepository: IAuthRepository) { }

    async execute(data: RegisterData): Promise<AuthResponse> {
        // Validate registration data
        if (!data.email || !data.password || !data.name) {
            throw new Error('Email, password, and name are required');
        }

        if (!this.isValidEmail(data.email)) {
            throw new Error('Invalid email format');
        }

        if (!this.isValidPassword(data.password)) {
            throw new Error(
                'Password must be at least 8 characters and contain uppercase, lowercase, and numbers'
            );
        }

        if (data.name.trim().length < 2) {
            throw new Error('Name must be at least 2 characters');
        }

        // Execute sign up through repository
        return await this.authRepository.register(data);
    }

    private isValidEmail(email: string): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    private isValidPassword(password: string): boolean {
        return (
            password.length >= 8 &&
            /[A-Z]/.test(password) &&
            /[a-z]/.test(password) &&
            /[0-9]/.test(password)
        );
    }
}
