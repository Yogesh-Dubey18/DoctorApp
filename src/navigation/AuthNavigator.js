/**
 * src/navigation/AuthNavigator.js
 *
 * Day 3 Update: DoctorProfileScreen add kiya
 *
 * Screens:
 * Splash → Login → Register → Home → DoctorProfile
 *
 * Home pe header nahi hai (headerShown: false)
 * DoctorProfile pe header hai with back button
 */

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import SplashScreen from '../screens/auth/SplashScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HomeScreen from '../screens/home/HomeScreen';
import DoctorProfileScreen from '../screens/home/DoctorProfileScreen';

const Stack = createStackNavigator();

const AuthNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Splash">

      {/* Auth Screens */}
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
          headerStyle: { backgroundColor: '#ffffff' },
          headerTintColor: '#1a4a7a',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      />

      {/* Home Screen — no header, custom header inside screen */}
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />

      {/* Doctor Profile — header with back button */}
      <Stack.Screen
        name="DoctorProfile"
        component={DoctorProfileScreen}
        options={{
          headerShown: true,
          title: 'Doctor Profile',
          headerStyle: {
            backgroundColor: '#1a4a7a',
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: '#ffffff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
        }}
      />

    </Stack.Navigator>
  );
};

export default AuthNavigator;
