export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
  // Clerk-specific fields
  clerkId?: string;
  imageUrl?: string;
  firstName?: string;
  lastName?: string;
  role?: 'admin' | 'seller';
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  expiresIn?: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  user: User;
  tokens?: AuthTokens; // Optional for Clerk (manages tokens internally)
}

export interface OAuthProvider {
  provider: 'google' | 'apple' | 'facebook';
}
