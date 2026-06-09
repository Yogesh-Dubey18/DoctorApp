import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, StatusBar, ScrollView,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const RegisterScreen = () => {
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [nameError, setNameError] = useState('');
  const [mobileError, setMobileError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  const handleRegister = () => {
    let valid = true;
    setNameError(''); setMobileError(''); setEmailError(''); setPasswordError(''); setConfirmPasswordError('');
    if (name.trim() === '') { setNameError('Full name is required'); valid = false; }
    if (mobile.trim() === '') { setMobileError('Mobile number is required'); valid = false; }
    if (email.trim() === '') { setEmailError('Email is required'); valid = false; }
    if (password.trim() === '') { setPasswordError('Password is required'); valid = false; }
    if (confirmPassword.trim() === '') { setConfirmPasswordError('Please confirm your password'); valid = false; }
    else if (password !== confirmPassword) { setConfirmPasswordError('Passwords do not match'); valid = false; }
    if (valid) navigation.navigate('Login', { successMessage: 'Registration Successful! Please login.' });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: '#fff' }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar backgroundColor="#ffffff" barStyle="dark-content" />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
          <Text style={styles.heading}>Create Account</Text>
          <Text style={styles.subheading}>Fill in the details below to get started</Text>
          {[
            { label: 'Full Name', value: name, setter: setName, errorSetter: setNameError, error: nameError, props: { autoCapitalize: 'words' } },
            { label: 'Mobile Number', value: mobile, setter: setMobile, errorSetter: setMobileError, error: mobileError, props: { keyboardType: 'numeric', maxLength: 10 } },
            { label: 'Email', value: email, setter: setEmail, errorSetter: setEmailError, error: emailError, props: { keyboardType: 'email-address', autoCapitalize: 'none' } },
            { label: 'Password', value: password, setter: setPassword, errorSetter: setPasswordError, error: passwordError, props: { secureTextEntry: true } },
            { label: 'Confirm Password', value: confirmPassword, setter: setConfirmPassword, errorSetter: setConfirmPasswordError, error: confirmPasswordError, props: { secureTextEntry: true } },
          ].map(({ label, value, setter, errorSetter, error, props }) => (
            <View key={label}>
              <Text style={styles.label}>{label}</Text>
              <TextInput
                style={[styles.input, error !== '' ? styles.inputError : null]}
                placeholder={`Enter ${label.toLowerCase()}`}
                placeholderTextColor="#aab4c0"
                value={value}
                onChangeText={(t) => { setter(t); if (t.trim() !== '') errorSetter(''); }}
                {...props}
              />
              {error !== '' && <Text style={styles.errorText}>{error}</Text>}
            </View>
          ))}
          <TouchableOpacity style={styles.button} onPress={handleRegister} activeOpacity={0.85}>
            <Text style={styles.buttonText}>Create Account</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginLink}>Already have an account? <Text style={styles.loginLinkBold}>Login</Text></Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff', paddingHorizontal: 24, paddingTop: 24, paddingBottom: 48 },
  heading: { fontSize: 26, fontWeight: 'bold', color: '#1a4a7a', marginBottom: 6 },
  subheading: { fontSize: 14, color: '#6b8cad', marginBottom: 12 },
  label: { fontSize: 14, color: '#2d3a45', fontWeight: '600', marginBottom: 8, marginTop: 16 },
  input: { borderWidth: 1.5, borderColor: '#d0dce8', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 13, fontSize: 15, color: '#1a2530', backgroundColor: '#f5f8fc' },
  inputError: { borderColor: '#d32f2f', backgroundColor: '#fff5f5' },
  errorText: { color: '#d32f2f', fontSize: 12, marginTop: 5, marginLeft: 4 },
  button: { backgroundColor: '#2c6fad', borderRadius: 12, paddingVertical: 15, alignItems: 'center', marginTop: 32, marginBottom: 22, elevation: 4 },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: 'bold', letterSpacing: 0.8 },
  loginLink: { textAlign: 'center', color: '#5a6a7a', fontSize: 14 },
  loginLinkBold: { color: '#2c6fad', fontWeight: '700' },
});

export default RegisterScreen;
