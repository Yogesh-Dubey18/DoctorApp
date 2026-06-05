/**
 * AppNavigator.js
 *
 * Abhi sirf AuthNavigator wrap karta hai.
 * Day 5+ par jab Bottom Tab Navigator aayega,
 * tab ye file expand hogi.
 */

import React from 'react';
import AuthNavigator from './AuthNavigator';

const AppNavigator = () => {
  return <AuthNavigator />;
};

export default AppNavigator;
