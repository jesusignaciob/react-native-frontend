# React Native Frontend - Expo

A modern React Native frontend application built with Expo, following SOLID principles and Clean Code architecture.

## Architecture

This project follows Clean Architecture principles with a layered structure:

- **Core**: Domain entities and interfaces
- **Data**: Repository implementations, API services, and data mappers
- **Domain**: Use cases and business logic
- **Presentation**: Screens, components, hooks, and navigation
- **Shared**: Utilities, validators, formatters, and error handling
- **Infrastructure**: Configuration, theme, and environment setup

## Features

- ✅ TypeScript for type safety
- ✅ Clean Architecture with SOLID principles
- ✅ **Clerk Authentication** (Email/Password, OAuth ready)
- ✅ Navigation with React Navigation (Stack + Tab)
- ✅ State management with Zustand
- ✅ Form handling with React Hook Form + Zod validation
- ✅ API client with Axios and interceptors
- ✅ Local storage with AsyncStorage
- ✅ Reusable UI components
- ✅ Theme system
- ✅ Error handling with domain-specific errors
- ✅ ESLint + Prettier for code quality
- ✅ Dependency Injection pattern

## Tech Stack

- **Expo SDK** ~51.0.0
- **React Native** 0.74.5
- **TypeScript** ~5.3.3
- **React Navigation** 6.x
- **Zustand** 4.x
- **Axios** 1.x
- **React Hook Form** 7.x
- **Zod** 3.x
- **Clerk** (Authentication)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

**Note**: You don't need to install Expo CLI globally. The project uses `npx expo` which is included with the Expo SDK. If you prefer to install it globally (optional), see [Troubleshooting](#troubleshooting) below.

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set your configuration:
   ```
   EXPO_PUBLIC_API_BASE_URL=https://api.example.com
   EXPO_PUBLIC_API_TIMEOUT=10000
   EXPO_PUBLIC_ENVIRONMENT=development
   EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_key_here
   ```

   **Clerk Setup:**
   - Create an account at [https://clerk.com](https://clerk.com)
   - Create a new application in the Clerk Dashboard
   - Copy your Publishable Key and add it to `.env`
   - Configure authentication methods (Email/Password is enabled by default)
   - Optional: Enable OAuth providers (Google, Apple, Facebook)

4. Start the development server:
   ```bash
   npm start
   ```

5. Run on your preferred platform:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your device

## Project Structure

```
src/
├── core/              # Domain entities and interfaces
│   ├── entities/      # Domain models (User, etc.)
│   ├── interfaces/    # Repository interfaces
│   ├── types/         # TypeScript types
│   └── constants/     # App constants
├── data/              # Data layer
│   ├── repositories/  # Repository implementations
│   ├── services/      # API services
│   ├── mappers/       # Data mappers
│   └── storage/       # Local storage service
├── domain/            # Business logic
│   ├── use-cases/     # Use cases by module
│   └── repositories/  # Repository interfaces (re-exports)
├── presentation/      # UI layer
│   ├── screens/       # Screen components
│   ├── components/    # Reusable components
│   ├── hooks/         # Custom hooks
│   ├── navigation/    # Navigation configuration
│   └── store/         # Zustand stores
├── shared/            # Shared utilities
│   ├── utils/         # Utility functions
│   ├── validators/    # Validation functions
│   ├── formatters/    # Formatting functions
│   └── errors/        # Error classes
└── infrastructure/    # Configuration
    ├── config/        # App configuration
    └── theme/         # Theme and styles
```

## Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run web` - Run on web
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier

## SOLID Principles Applied

1. **Single Responsibility**: Each class/function has one responsibility
2. **Open/Closed**: Uses interfaces and abstractions for extensibility
3. **Liskov Substitution**: Repository implementations are interchangeable
4. **Interface Segregation**: Small, specific interfaces
5. **Dependency Inversion**: Dependencies on abstractions, not implementations

## Code Quality

- ESLint for linting
- Prettier for code formatting
- TypeScript for type safety
- Consistent code style across the project

## Troubleshooting

### Permission Error When Installing Expo CLI Globally

If you encounter permission errors when trying to install `expo-cli` globally, you have several options:

**Option 1: Use npx (Recommended)**
You don't need to install Expo CLI globally. The project already includes Expo SDK, and you can use:
```bash
npx expo start
```

**Option 2: Configure npm to use a different directory for global packages**
```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
npm install -g expo-cli
```

**Option 3: Use sudo (Not recommended)**
```bash
sudo npm install -g expo-cli
```

**Note**: The project works perfectly fine without installing Expo CLI globally. All commands in `package.json` scripts use the local Expo installation.


## Documentation

- [User Stories & Requirements](docs/user-stories.md)

## License

See LICENSE file for details.
