import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { env } from '@infrastructure/config';
import { NetworkError } from '@shared/errors';
import { storageService } from '../storage/StorageService';
import { STORAGE_KEYS } from '@core/constants';

/**
 * Token provider function type
 */
type TokenProvider = () => Promise<string | null>;

class ApiClient {
  private client: AxiosInstance;
  private tokenProvider: TokenProvider;

  constructor(tokenProvider?: TokenProvider) {
    this.client = axios.create({
      baseURL: env.API_BASE_URL,
      timeout: env.API_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Default token provider uses storage
    this.tokenProvider = tokenProvider || this.defaultTokenProvider;
    this.setupInterceptors();
  }

  /**
   * Default token provider (fallback to storage)
   */
  private async defaultTokenProvider(): Promise<string | null> {
    return await storageService.getItem<string>(STORAGE_KEYS.AUTH_TOKEN);
  }

  /**
   * Set custom token provider
   */
  setTokenProvider(provider: TokenProvider): void {
    this.tokenProvider = provider;
  }

  private setupInterceptors(): void {
    this.client.interceptors.request.use(
      async (config: InternalAxiosRequestConfig) => {
        const token = await this.tokenProvider();
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        if (error.response) {
          const status = error.response.status;
          const message = this.getErrorMessage(error);

          if (status === 401) {
            await storageService.removeItem(STORAGE_KEYS.AUTH_TOKEN);
            await storageService.removeItem(STORAGE_KEYS.USER_DATA);
          }

          throw new NetworkError(message, status);
        }

        if (error.request) {
          throw new NetworkError('Network error: No response from server');
        }

        throw new NetworkError('Network error: Request failed');
      }
    );
  }

  private getErrorMessage(error: AxiosError): string {
    if (error.response?.data) {
      const data = error.response.data as { message?: string; error?: string };
      return data.message || data.error || 'An error occurred';
    }
    return error.message || 'An error occurred';
  }

  getInstance(): AxiosInstance {
    return this.client;
  }
}

// Create singleton instance
const apiClientInstance = new ApiClient();

export const apiClient = apiClientInstance.getInstance();
export const setApiTokenProvider = (provider: TokenProvider) => {
  apiClientInstance.setTokenProvider(provider);
};
