/**
 * App.js
 *
 * IMPORTANT FOR React Native 0.85 + Navigation v7:
 * - GestureHandlerRootView MUST wrap everything at the top level
 * - NavigationContainer is from @react-navigation/native
 * - Without GestureHandlerRootView, Stack Navigator will crash
 */

import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './src/navigation/AuthNavigator';

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <AuthNavigator />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
};

export default App;
