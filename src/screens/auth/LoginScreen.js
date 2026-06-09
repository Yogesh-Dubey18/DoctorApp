import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, StatusBar, KeyboardAvoidingView,
  Platform, ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

const LoginScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [mobileError, setMobileError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const successMessage = route.params?.successMessage || '';

  const handleLogin = () => {
    let valid = true;
    setMobileError('');
    setPasswordError('');
    if (mobile.trim() === '') { setMobileError('Mobile number is required'); valid = false; }
    if (password.trim() === '') { setPasswordError('Password is required'); valid = false; }
    if (valid) navigation.navigate('Home');
  };

  return (
    <KeyboardAvoidingView style={styles.keyboardView} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar backgroundColor="#ffffff" barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
          <View style={styles.logoArea}>
            <Text style={styles.appName}>DoctorApp</Text>
            <Text style={styles.tagline}>Your health, simplified</Text>
          </View>
          {successMessage !== '' && (
            <View style={styles.successBox}>
              <Text style={styles.successText}>✓  {successMessage}</Text>
            </View>
          )}
          <View style={styles.form}>
            <Text style={styles.label}>Mobile Number</Text>
            <TextInput
              style={[styles.input, mobileError !== '' ? styles.inputError : null]}
              placeholder="Enter 10-digit mobile number"
              placeholderTextColor="#aab4c0"
              keyboardType="numeric"
              value={mobile}
              onChangeText={(t) => { setMobile(t); if (t.trim() !== '') setMobileError(''); }}
              maxLength={10}
            />
            {mobileError !== '' && <Text style={styles.errorText}>{mobileError}</Text>}
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={[styles.input, passwordError !== '' ? styles.inputError : null]}
              placeholder="Enter your password"
              placeholderTextColor="#aab4c0"
              secureTextEntry
              value={password}
              onChangeText={(t) => { setPassword(t); if (t.trim() !== '') setPasswordError(''); }}
            />
            {passwordError !== '' && <Text style={styles.errorText}>{passwordError}</Text>}
            <TouchableOpacity style={styles.loginButton} onPress={handleLogin} activeOpacity={0.85}>
              <Text style={styles.loginButtonText}>Login</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.registerLink}>Don't have an account? <Text style={styles.registerLinkBold}>Register</Text></Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  keyboardView: { flex: 1, backgroundColor: '#ffffff' },
  scrollContent: { flexGrow: 1 },
  container: { flex: 1, backgroundColor: '#ffffff', paddingHorizontal: 24, paddingTop: 64, paddingBottom: 32 },
  logoArea: { alignItems: 'center', marginBottom: 40 },
  appName: { color: '#1a4a7a', fontSize: 32, fontWeight: 'bold', letterSpacing: 1 },
  tagline: { color: '#6b8cad', fontSize: 14, marginTop: 6 },
  successBox: { backgroundColor: '#e8f5e9', borderRadius: 10, padding: 14, marginBottom: 20, borderLeftWidth: 4, borderLeftColor: '#2e7d32' },
  successText: { color: '#1b5e20', fontSize: 14, fontWeight: '600' },
  form: { marginBottom: 28 },
  label: { fontSize: 14, color: '#2d3a45', fontWeight: '600', marginBottom: 8, marginTop: 16 },
  input: { borderWidth: 1.5, borderColor: '#d0dce8', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 13, fontSize: 15, color: '#1a2530', backgroundColor: '#f5f8fc' },
  inputError: { borderColor: '#d32f2f', backgroundColor: '#fff5f5' },
  errorText: { color: '#d32f2f', fontSize: 12, marginTop: 5, marginLeft: 4 },
  loginButton: { backgroundColor: '#2c6fad', borderRadius: 12, paddingVertical: 15, alignItems: 'center', marginTop: 28, elevation: 4 },
  loginButtonText: { color: '#ffffff', fontSize: 16, fontWeight: 'bold', letterSpacing: 0.8 },
  registerLink: { textAlign: 'center', color: '#5a6a7a', fontSize: 14 },
  registerLinkBold: { color: '#2c6fad', fontWeight: '700' },
});

export default LoginScreen;
