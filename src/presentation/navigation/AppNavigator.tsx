import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../hooks/useAuth';
import { LoginScreen, RegisterScreen } from '../screens/auth';
import { HomeScreen } from '../screens/home';
import { ProfileScreen } from '../screens/profile';
import { ProductsListScreen, ProductDetailScreen } from '../screens/products';
import { theme } from '@infrastructure/theme';

import { ClientListScreen, ClientDetailScreen } from '../screens/clients';
import { AdminUploadScreen } from '../screens/admin';

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  ProductDetail: { productId: string };
  ClientDetail: { clientId: string };
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Products: undefined;
  Profile: undefined;
  Clients: undefined;
  AdminUpload: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const AuthStack = createStackNavigator<AuthStackParamList>();
const MainTab = createBottomTabNavigator<MainTabParamList>();

const AuthNavigator = () => {
  return (
    <AuthStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
    </AuthStack.Navigator>
  );
};

const MainNavigator = () => {
  const { user } = useAuth();
  console.log('Current User in Navigator:', JSON.stringify(user, null, 2));
  const isSeller = user?.role === 'seller';
  const isAdmin = user?.role === 'admin';
  console.log('Is Seller:', isSeller, 'Is Admin:', isAdmin);

  return (
    <MainTab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary.main,
        tabBarInactiveTintColor: theme.colors.text.secondary,
        tabBarStyle: {
          borderTopColor: theme.colors.border.light,
        },
      }}
    >
      <MainTab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Inicio',
        }}
      />
      {isSeller && (
        <MainTab.Screen
          name="Clients"
          component={ClientListScreen}
          options={{
            tabBarLabel: 'Clientes',
          }}
        />
      )}
      {isAdmin && (
        <MainTab.Screen
          name="AdminUpload"
          component={AdminUploadScreen}
          options={{
            tabBarLabel: 'Carga Excel',
          }}
        />
      )}
      <MainTab.Screen
        name="Products"
        component={ProductsListScreen}
        options={{
          tabBarLabel: 'Productos',
        }}
      />
      <MainTab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Perfil',
        }}
      />
    </MainTab.Navigator>
  );
};

const AppNavigator: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  // Show loading screen while Clerk is initializing
  if (isLoading) {
    return null; // Or a custom loading component
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        {isAuthenticated ? (
          <>
            <Stack.Screen name="Main" component={MainNavigator} />
            <Stack.Screen
              name="ProductDetail"
              component={ProductDetailScreen}
              options={{
                headerShown: true,
                title: 'Detalles del Producto',
              }}
            />
            <Stack.Screen
              name="ClientDetail"
              component={ClientDetailScreen}
              options={{
                headerShown: true,
                title: 'Detalle del Cliente',
              }}
            />
          </>
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

