/**
 * AuthNavigator.js
 *
 * React Navigation v7 ke saath Stack Navigator setup.
 *
 * v6 vs v7 difference:
 * - v6: import { createStackNavigator } from '@react-navigation/stack'
 * - v7: same import, but NavigationContainer must be in parent
 *
 * Screens:
 * 1. Splash  - no header, auto redirects to Login after 2 sec
 * 2. Login   - no header
 * 3. Register - header with back button
 * 4. Home    - header, no back button
 */

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import SplashScreen from '../screens/auth/SplashScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HomeScreen from '../screens/home/HomeScreen';

const Stack = createStackNavigator();

const AuthNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        animationEnabled: true,
        cardStyle: { backgroundColor: '#ffffff' },
      }}
    >
      <Stack.Screen
        name="Splash"
        component={SplashScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{
          headerShown: true,
          title: 'Create Account',
          headerStyle: {
            backgroundColor: '#ffffff',
            elevation: 1,
            shadowOpacity: 0.1,
          },
          headerTintColor: '#1a4a7a',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
        }}
      />

      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: true,
          title: 'DoctorApp',
          headerStyle: {
            backgroundColor: '#1a4a7a',
            elevation: 0,
          },
          headerTintColor: '#ffffff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          headerLeft: () => null, // Back button hatao — Home se wapas nahi jaana
          gestureEnabled: false,  // Swipe back bhi disable
        }}
      />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
