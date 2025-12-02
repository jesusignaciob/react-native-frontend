import { AppError } from './AppError';

export class NetworkError extends AppError {
  constructor(message = 'Network error occurred', statusCode?: number) {
    super(message, 'NETWORK_ERROR', statusCode);
    Object.setPrototypeOf(this, NetworkError.prototype);
  }
}

