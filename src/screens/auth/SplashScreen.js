/**
 * SplashScreen.js
 *
 * Kya karta hai:
 * - Dark blue background (#1a4a7a) dikhata hai
 * - "DoctorApp" title white bold 36px
 * - "Your health, simplified" subtitle light blue 16px
 * - 2 second baad automatically Login screen par jaata hai
 * - Koi button nahi, koi user input nahi
 *
 * useEffect: Component mount hone pe run hota hai
 * setTimeout: 2000ms = 2 seconds baad callback chalata hai
 * navigation.replace: navigate ki jagah replace isliye use kiya
 *   kyunki replace stack se Splash ko hata deta hai —
 *   matlab user Login se back press karke Splash par nahi jaayega
 * clearTimeout (cleanup): agar kisi reason se component
 *   unmount ho jaye timer expire hone se pehle, to memory
 *   leak rokta hai
 */

import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const SplashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#1a4a7a"
        barStyle="light-content"
        translucent={false}
      />
      <Text style={styles.appName}>DoctorApp</Text>
      <Text style={styles.subtitle}>Your health, simplified</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a4a7a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  appName: {
    color: '#ffffff',
    fontSize: 36,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  subtitle: {
    color: '#aac4e0',
    fontSize: 16,
    marginTop: 12,
    letterSpacing: 0.5,
  },
});

export default SplashScreen;
