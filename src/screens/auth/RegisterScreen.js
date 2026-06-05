/**
 * RegisterScreen.js
 *
 * Kya karta hai:
 * - 5 fields: Full Name, Mobile, Email, Password, Confirm Password
 * - Validation: har field required hai
 * - Password aur Confirm Password match karne chahiye
 * - Submit par Login screen par jaata hai success message ke saath
 * - "Login" link: Login screen par wapas jaata hai
 *
 * ScrollView: Form ko scrollable banata hai — chhote phones par
 *   keyboard ke wajah se form cut nahi hota
 *
 * Har field ke liye alag useState:
 *   - State = current value of the input
 *   - Error State = error message (empty string = no error)
 *
 * navigation.navigate('Login', { successMessage: '...' }):
 *   - Login screen par jaata hai
 *   - Saath mein successMessage pass karta hai as route params
 *   - LoginScreen isko route.params.successMessage se read karta hai
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const RegisterScreen = () => {
  const navigation = useNavigation();

  // ===== Form Field States =====
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // ===== Error States =====
  const [nameError, setNameError] = useState('');
  const [mobileError, setMobileError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  // ===== Register Button Handler =====
  const handleRegister = () => {
    let valid = true;

    // Pehle saare errors reset karo
    setNameError('');
    setMobileError('');
    setEmailError('');
    setPasswordError('');
    setConfirmPasswordError('');

    // Full Name validation
    if (name.trim() === '') {
      setNameError('Full name is required');
      valid = false;
    }

    // Mobile validation
    if (mobile.trim() === '') {
      setMobileError('Mobile number is required');
      valid = false;
    }

    // Email validation
    if (email.trim() === '') {
      setEmailError('Email is required');
      valid = false;
    } 
    else if (!isValidEmail(email)) {
      setEmailError('Please enter a valid email address');
      valid = false;
    }

    // Password validation
    if (password.trim() === '') {
      setPasswordError('Password is required');
      valid = false;
    }

    // Confirm Password validation
    if (confirmPassword.trim() === '') {
      setConfirmPasswordError('Please confirm your password');
      valid = false;
    } else if (password !== confirmPassword) {
      // Passwords match nahi karte
      setConfirmPasswordError('Passwords do not match');
      valid = false;
    }

    // Agar sab valid hai to Login par navigate karo
    if (valid) {
      navigation.navigate('Login', {
        successMessage: 'Registration Successful! Please login.',
      });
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

          {/* ===== Header ===== */}
          <Text style={styles.heading}>Create Account</Text>
          <Text style={styles.subheading}>
            Fill in the details below to get started
          </Text>

          {/* ===== Full Name ===== */}
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={[styles.input, nameError !== '' ? styles.inputError : null]}
            placeholder="Enter your full name"
            placeholderTextColor="#aab4c0"
            value={name}
            onChangeText={(text) => {
              setName(text);
              if (text.trim() !== '') setNameError('');
            }}
            autoCapitalize="words"
          />
          {nameError !== '' && (
            <Text style={styles.errorText}>{nameError}</Text>
          )}

          {/* ===== Mobile Number ===== */}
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
              if (text.trim() !== '') setMobileError('');
            }}
            maxLength={10}
          />
          {mobileError !== '' && (
            <Text style={styles.errorText}>{mobileError}</Text>
          )}

          {/* ===== Email ===== */}
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[
              styles.input,
              emailError !== '' ? styles.inputError : null,
            ]}
            placeholder="Enter your email address"
            placeholderTextColor="#aab4c0"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (text.trim() !== '') setEmailError('');
            }}
          />
          {emailError !== '' && (
            <Text style={styles.errorText}>{emailError}</Text>
          )}

          {/* ===== Password ===== */}
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={[
              styles.input,
              passwordError !== '' ? styles.inputError : null,
            ]}
            placeholder="Create a strong password"
            placeholderTextColor="#aab4c0"
            secureTextEntry={true}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (text.trim() !== '') setPasswordError('');
            }}
          />
          {passwordError !== '' && (
            <Text style={styles.errorText}>{passwordError}</Text>
          )}

          {/* ===== Confirm Password ===== */}
          <Text style={styles.label}>Confirm Password</Text>
          <TextInput
            style={[
              styles.input,
              confirmPasswordError !== '' ? styles.inputError : null,
            ]}
            placeholder="Re-enter your password"
            placeholderTextColor="#aab4c0"
            secureTextEntry={true}
            value={confirmPassword}
            onChangeText={(text) => {
              setConfirmPassword(text);
              if (text.trim() !== '') setConfirmPasswordError('');
            }}
          />
          {confirmPasswordError !== '' && (
            <Text style={styles.errorText}>{confirmPasswordError}</Text>
          )}

          {/* ===== Submit Button ===== */}
          <TouchableOpacity
            style={styles.registerButton}
            onPress={handleRegister}
            activeOpacity={0.85}
          >
            <Text style={styles.registerButtonText}>Create Account</Text>
          </TouchableOpacity>

          {/* ===== Login Link ===== */}
          <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
            activeOpacity={0.7}
          >
            <Text style={styles.loginLink}>
              Already have an account?{' '}
              <Text style={styles.loginLinkBold}>Login</Text>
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
    paddingTop: 24,
    paddingBottom: 48,
  },

  // Header
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1a4a7a',
    marginBottom: 6,
  },
  subheading: {
    fontSize: 14,
    color: '#6b8cad',
    marginBottom: 12,
    lineHeight: 20,
  },

  // Labels and Inputs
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
  registerButton: {
    backgroundColor: '#2c6fad',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 22,
    shadowColor: '#2c6fad',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  registerButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.8,
  },

  // Login Link
  loginLink: {
    textAlign: 'center',
    color: '#5a6a7a',
    fontSize: 14,
  },
  loginLinkBold: {
    color: '#2c6fad',
    fontWeight: '700',
  },
});

export default RegisterScreen;
