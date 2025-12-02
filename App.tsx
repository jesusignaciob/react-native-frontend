import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ClerkProvider } from '@clerk/clerk-expo';
import AppNavigator from './src/presentation/navigation/AppNavigator';
import { clerkConfig } from './src/infrastructure/config/ClerkConfig';
import { tokenCache } from './src/infrastructure/config/TokenCache';

export default function App() {
  // Validate Clerk configuration on app start
  clerkConfig.validate();

  return (
    <ClerkProvider
      publishableKey={clerkConfig.getPublishableKey()}
      tokenCache={tokenCache}
    >
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StatusBar style="auto" />
        <AppNavigator />
      </GestureHandlerRootView>
    </ClerkProvider>
  );
}
