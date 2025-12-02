import { LoginCredentials, RegisterData, AuthResponse, User } from '../../entities/User';

export interface IAuthRepository {
  login(credentials: LoginCredentials): Promise<AuthResponse>;
  register(data: RegisterData): Promise<AuthResponse>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<User | null>;
  getSessionToken(): Promise<string | null>;
}
