/**
 * LoginScreen.js
 *
 * Kya karta hai:
 * - Mobile number input (numeric keyboard)
 * - Password input (hidden text - secureTextEntry)
 * - Validation: agar koi field empty ho to red error message
 * - Login button: dono fields filled ho to Home navigate karta hai
 * - "Register" link: RegisterScreen par jaata hai
 * - Register ke baad aata success message dikhata hai (green box)
 *
 * useState:
 *   - mobile: mobile number ki value store karta hai
 *   - password: password ki value store karta hai
 *   - mobileError: mobile field ka error message
 *   - passwordError: password field ka error message
 *
 * useRoute:
 *   - Register screen se aane par successMessage receive karta hai
 *   - route.params?.successMessage — agar params na ho to crash na ho
 *     isliye ?. (optional chaining) use kiya
 *
 * KeyboardAvoidingView:
 *   - Keyboard open hone par content upar shift ho jaata hai
 *   - iOS par 'padding', Android par 'height' behavior better kaam karta hai
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

const LoginScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // Form field states
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');

  // Error message states
  const [mobileError, setMobileError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Success message from Register screen (agar aaya ho to)
  const successMessage = route.params?.successMessage || '';

  // Login button press handler
  const handleLogin = () => {
    let valid = true;

    // Pehle saare errors reset karo
    setMobileError('');
    setPasswordError('');

    // Mobile number validation
    if (mobile.trim() === '') {
      setMobileError('Mobile number is required');
      valid = false;
    }

    // Password validation
    if (password.trim() === '') {
      setPasswordError('Password is required');
      valid = false;
    }

    // Agar dono valid hain to Home par navigate karo
    if (valid) {
      navigation.navigate('Home');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardView}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar backgroundColor="#ffffff" barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>

          {/* ===== App Logo / Name ===== */}
          <View style={styles.logoArea}>
            <Text style={styles.appName}>DoctorApp</Text>
            <Text style={styles.tagline}>Your health, simplified</Text>
          </View>

          {/* ===== Success Message (Register ke baad) ===== */}
          {successMessage !== '' && (
            <View style={styles.successBox}>
              <Text style={styles.successText}>✓  {successMessage}</Text>
            </View>
          )}

          {/* ===== Form ===== */}
          <View style={styles.form}>

            {/* Mobile Number */}
            <Text style={styles.label}>Mobile Number</Text>
            <TextInput
              style={[
                styles.input,
                mobileError !== '' ? styles.inputError : null,
              ]}
              placeholder="Enter 10-digit mobile number"
              placeholderTextColor="#aab4c0"
              keyboardType="numeric"
              value={mobile}
              onChangeText={(text) => {
                setMobile(text);
                // User type karne lage to error hatao
                if (text.trim() !== '') setMobileError('');
              }}
              maxLength={10}
            />
            {/* Mobile Error Message */}
            {mobileError !== '' && (
              <Text style={styles.errorText}>{mobileError}</Text>
            )}

            {/* Password */}
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={[
                styles.input,
                passwordError !== '' ? styles.inputError : null,
              ]}
              placeholder="Enter your password"
              placeholderTextColor="#aab4c0"
              secureTextEntry={true}
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (text.trim() !== '') setPasswordError('');
              }}
            />
            {/* Password Error Message */}
            {passwordError !== '' && (
              <Text style={styles.errorText}>{passwordError}</Text>
            )}

            {/* Login Button */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              activeOpacity={0.85}
            >
              <Text style={styles.loginButtonText}>Login</Text>
            </TouchableOpacity>

          </View>

          {/* ===== Register Link ===== */}
          <TouchableOpacity
            onPress={() => navigation.navigate('Register')}
            activeOpacity={0.7}
          >
            <Text style={styles.registerLink}>
              Don't have an account?{' '}
              <Text style={styles.registerLinkBold}>Register</Text>
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingTop: 64,
    paddingBottom: 32,
  },

  // Logo
  logoArea: {
    alignItems: 'center',
    marginBottom: 40,
  },
  appName: {
    color: '#1a4a7a',
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  tagline: {
    color: '#6b8cad',
    fontSize: 14,
    marginTop: 6,
  },

  // Success box
  successBox: {
    backgroundColor: '#e8f5e9',
    borderRadius: 10,
    padding: 14,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#2e7d32',
  },
  successText: {
    color: '#1b5e20',
    fontSize: 14,
    fontWeight: '600',
  },

  // Form
  form: {
    marginBottom: 28,
  },
  label: {
    fontSize: 14,
    color: '#2d3a45',
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#d0dce8',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 15,
    color: '#1a2530',
    backgroundColor: '#f5f8fc',
  },
  inputError: {
    borderColor: '#d32f2f',
    backgroundColor: '#fff5f5',
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 12,
    marginTop: 5,
    marginLeft: 4,
  },

  // Button
  loginButton: {
    backgroundColor: '#2c6fad',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 28,
    shadowColor: '#2c6fad',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.8,
  },

  // Register link
  registerLink: {
    textAlign: 'center',
    color: '#5a6a7a',
    fontSize: 14,
  },
  registerLinkBold: {
    color: '#2c6fad',
    fontWeight: '700',
  },
});

export default LoginScreen;
