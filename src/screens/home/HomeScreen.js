/**
 * HomeScreen.js
 *
 * Abhi ke liye sirf placeholder screen hai.
 * Day 3 par yahan doctor list aayegi FlatList ke saath.
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
} from 'react-native';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1a4a7a" barStyle="light-content" />
      <Text style={styles.welcomeText}>Welcome to DoctorApp</Text>
      <Text style={styles.subText}>Home Screen — Doctor List Coming Day 3</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a4a7a',
    textAlign: 'center',
  },
  subText: {
    fontSize: 14,
    color: '#6b8cad',
    marginTop: 10,
    textAlign: 'center',
    lineHeight: 22,
  },
});

export default HomeScreen;
