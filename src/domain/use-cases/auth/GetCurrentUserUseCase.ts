import { IAuthRepository } from '@core/interfaces/repositories/IAuthRepository';
import { User } from '@core/entities/User';

/**
 * Get current user use case
 * Follows Single Responsibility principle
 */
export class GetCurrentUserUseCase {
    constructor(private authRepository: IAuthRepository) { }

    async execute(): Promise<User | null> {
        return await this.authRepository.getCurrentUser();
    }
}
