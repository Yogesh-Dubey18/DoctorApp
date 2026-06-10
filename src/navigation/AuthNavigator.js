/**
 * src/navigation/AuthNavigator.js
 * Day 4 — Complete Navigator
 *
 * Screens added:
 * - SlotPickerScreen   (header: Select Slot)
 * - BookingSummaryScreen (header: Booking Summary)
 * - BookingConfirmationScreen (no header — full screen)
 *
 * Full flow:
 * Splash → Login → Register
 *       → Home → DoctorProfile → SlotPicker → BookingSummary → BookingConfirmation
 *                                                                       ↓
 *                                                                   (reset to Home)
 */

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import SplashScreen from '../screens/auth/SplashScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HomeScreen from '../screens/home/HomeScreen';
import DoctorProfileScreen from '../screens/home/DoctorProfileScreen';
import SlotPickerScreen from '../screens/booking/SlotPickerScreen';
import BookingSummaryScreen from '../screens/booking/BookingSummaryScreen';
import BookingConfirmationScreen from '../screens/booking/BookingConfirmationScreen';

const Stack = createStackNavigator();

const AuthNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Splash">

      {/* ===== Auth Screens ===== */}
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

      {/* ===== Main Screens ===== */}
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false, gestureEnabled: false }}
      />
      <Stack.Screen
        name="DoctorProfile"
        component={DoctorProfileScreen}
        options={{
          headerShown: true,
          title: 'Doctor Profile',
          headerStyle: { backgroundColor: '#1a4a7a', elevation: 0, shadowOpacity: 0 },
          headerTintColor: '#ffffff',
          headerTitleStyle: { fontWeight: 'bold', fontSize: 18 },
        }}
      />

      {/* ===== Booking Flow Screens ===== */}
      <Stack.Screen
        name="SlotPicker"
        component={SlotPickerScreen}
        options={{
          headerShown: true,
          title: 'Select Slot',
          headerStyle: { backgroundColor: '#ffffff', elevation: 1, shadowOpacity: 0.1 },
          headerTintColor: '#1a4a7a',
          headerTitleStyle: { fontWeight: 'bold', fontSize: 18 },
        }}
      />
      <Stack.Screen
        name="BookingSummary"
        component={BookingSummaryScreen}
        options={{
          headerShown: true,
          title: 'Booking Summary',
          headerStyle: { backgroundColor: '#ffffff', elevation: 1, shadowOpacity: 0.1 },
          headerTintColor: '#1a4a7a',
          headerTitleStyle: { fontWeight: 'bold', fontSize: 18 },
        }}
      />
      <Stack.Screen
        name="BookingConfirmation"
        component={BookingConfirmationScreen}
        options={{
          headerShown: false,    // Full screen — koi header nahi
          gestureEnabled: false, // Back swipe disable
        }}
      />

    </Stack.Navigator>
  );
};

export default AuthNavigator;
