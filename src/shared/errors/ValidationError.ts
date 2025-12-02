import { AppError } from './AppError';

export class ValidationError extends AppError {
  public readonly fields?: Record<string, string[]>;

  constructor(
    message = 'Validation error',
    fields?: Record<string, string[]>
  ) {
    super(message, 'VALIDATION_ERROR', 400);
    this.fields = fields;
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}

