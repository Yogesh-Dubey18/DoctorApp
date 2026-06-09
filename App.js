/**
 * App.js — Expo SDK 53 + Navigation v6
 *
 * GestureHandlerRootView — react-native-gesture-handler ke liye zaroori
 * NavigationContainer — poori app ka navigation wrapper
 */

import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './src/navigation/AuthNavigator';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <AuthNavigator />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
