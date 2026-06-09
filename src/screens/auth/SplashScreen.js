import React, { useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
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
      <StatusBar backgroundColor="#1a4a7a" barStyle="light-content" />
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
  },
});

export default SplashScreen;
