import { IAuthRepository } from '@core/interfaces/repositories/IAuthRepository';

/**
 * Sign out use case
 * Follows Single Responsibility principle
 */
export class SignOutUseCase {
    constructor(private authRepository: IAuthRepository) { }

    async execute(): Promise<void> {
        await this.authRepository.logout();
    }
}
