export const env = {
  API_BASE_URL: process.env.EXPO_PUBLIC_API_BASE_URL || 'https://api.example.com',
  API_TIMEOUT: parseInt(process.env.EXPO_PUBLIC_API_TIMEOUT || '10000', 10),
  ENVIRONMENT: process.env.EXPO_PUBLIC_ENVIRONMENT || 'development',
} as const;

