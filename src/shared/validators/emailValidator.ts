import { isEmail } from '../utils/validation';

export const validateEmail = (email: string): { isValid: boolean; error?: string } => {
  if (!email) {
    return { isValid: false, error: 'Email is required' };
  }

  if (!isEmail(email)) {
    return { isValid: false, error: 'Invalid email format' };
  }

  return { isValid: true };
};

