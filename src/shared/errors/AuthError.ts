import { AppError } from './AppError';

/**
 * Authentication error codes
 */
export enum AuthErrorCode {
    INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
    USER_NOT_FOUND = 'USER_NOT_FOUND',
    EMAIL_ALREADY_EXISTS = 'EMAIL_ALREADY_EXISTS',
    WEAK_PASSWORD = 'WEAK_PASSWORD',
    NETWORK_ERROR = 'NETWORK_ERROR',
    SESSION_EXPIRED = 'SESSION_EXPIRED',
    OAUTH_ERROR = 'OAUTH_ERROR',
    VERIFICATION_REQUIRED = 'VERIFICATION_REQUIRED',
    UNKNOWN_ERROR = 'UNKNOWN_ERROR',
}

/**
 * Authentication-specific error class
 */
export class AuthError extends AppError {
    public readonly code: AuthErrorCode;

    constructor(message: string, code: AuthErrorCode = AuthErrorCode.UNKNOWN_ERROR) {
        super(message, code);
        this.name = 'AuthError';
        this.code = code;
    }

    /**
     * Create AuthError from Clerk error
     */
    static fromClerkError(error: any): AuthError {
        const errorMessage = error?.errors?.[0]?.message || error?.message || 'Authentication failed';
        const clerkCode = error?.errors?.[0]?.code || error?.code;

        // Map Clerk error codes to our domain error codes
        let code = AuthErrorCode.UNKNOWN_ERROR;

        if (clerkCode === 'form_password_incorrect' || clerkCode === 'form_identifier_not_found') {
            code = AuthErrorCode.INVALID_CREDENTIALS;
        } else if (clerkCode === 'form_identifier_exists') {
            code = AuthErrorCode.EMAIL_ALREADY_EXISTS;
        } else if (clerkCode === 'form_password_pwned') {
            code = AuthErrorCode.WEAK_PASSWORD;
        } else if (clerkCode === 'verification_required') {
            code = AuthErrorCode.VERIFICATION_REQUIRED;
        } else if (errorMessage.toLowerCase().includes('network')) {
            code = AuthErrorCode.NETWORK_ERROR;
        }

        return new AuthError(errorMessage, code);
    }

    /**
     * Get user-friendly error message
     */
    getUserFriendlyMessage(): string {
        switch (this.code) {
            case AuthErrorCode.INVALID_CREDENTIALS:
                return 'Invalid email or password. Please try again.';
            case AuthErrorCode.EMAIL_ALREADY_EXISTS:
                return 'An account with this email already exists.';
            case AuthErrorCode.WEAK_PASSWORD:
                return 'Password is too weak. Please choose a stronger password.';
            case AuthErrorCode.NETWORK_ERROR:
                return 'Network error. Please check your connection and try again.';
            case AuthErrorCode.SESSION_EXPIRED:
                return 'Your session has expired. Please sign in again.';
            case AuthErrorCode.OAUTH_ERROR:
                return 'OAuth authentication failed. Please try again.';
            case AuthErrorCode.VERIFICATION_REQUIRED:
                return 'Please verify your email address to continue.';
            default:
                return this.message || 'An unexpected error occurred. Please try again.';
        }
    }
}
