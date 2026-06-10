/**
 * src/screens/booking/BookingConfirmationScreen.js
 *
 * Booking success screen.
 *
 * Route params se aata hai:
 *   bookingId, doctor, selectedDate, selectedSlot, totalFee
 *
 * 2 buttons:
 *   1. Go to Home — navigation.reset() se stack clear hota hai
 *      Matlab: back press karne pe booking flow nahi aata
 *   2. View My Appointments — Alert (Day 5+ mein implement hoga)
 *
 * navigation.reset() kya karta hai:
 *   Stack ko bilkul naya start karta hai
 *   History erase ho jaati hai
 *   User booking screens pe wapas nahi ja sakta back press se
 */

import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  StatusBar, SafeAreaView, Alert,
} from 'react-native';
import { useRoute, useNavigation, CommonActions } from '@react-navigation/native';

const BookingConfirmationScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { bookingId, doctor, selectedDate, selectedSlot, totalFee } = route.params;

  const handleGoHome = () => {
    // Stack reset karo — Home pe jaao, history clear
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      })
    );
  };

  const handleViewAppointments = () => {
    Alert.alert(
      'Coming Soon',
      'My Appointments feature will be available in the next update!',
      [{ text: 'OK', style: 'default' }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#f0f8f0" barStyle="dark-content" />

      <View style={styles.container}>

        {/* ===== Success Icon ===== */}
        <View style={styles.successIconContainer}>
          <View style={styles.successCircle}>
            <Text style={styles.successCheck}>✓</Text>
          </View>
        </View>

        {/* ===== Heading ===== */}
        <Text style={styles.heading}>Booking Confirmed!</Text>
        <Text style={styles.subheading}>
          Your appointment has been successfully booked
        </Text>

        {/* ===== Booking Details Card ===== */}
        <View style={styles.detailsCard}>

          {/* Booking ID */}
          <View style={styles.bookingIdRow}>
            <Text style={styles.bookingIdLabel}>Booking ID</Text>
            <Text style={styles.bookingIdValue}>{bookingId}</Text>
          </View>

          <View style={styles.divider} />

          {/* Doctor */}
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Doctor</Text>
            <Text style={styles.infoValue}>{doctor.name}</Text>
          </View>

          <View style={styles.divider} />

          {/* Speciality */}
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Speciality</Text>
            <Text style={styles.infoValue}>{doctor.speciality}</Text>
          </View>

          <View style={styles.divider} />

          {/* Date */}
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Date</Text>
            <Text style={styles.infoValue}>{selectedDate}</Text>
          </View>

          <View style={styles.divider} />

          {/* Time */}
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Time</Text>
            <Text style={styles.infoValue}>{selectedSlot}</Text>
          </View>

          <View style={styles.divider} />

          {/* Amount Paid */}
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Amount Paid</Text>
            <Text style={styles.amountValue}>₹{totalFee}</Text>
          </View>
        </View>

        {/* ===== Info Note ===== */}
        <View style={styles.noteBox}>
          <Text style={styles.noteText}>
            📋  A confirmation will be sent to your registered mobile number.
          </Text>
        </View>

        {/* ===== Buttons ===== */}
        <View style={styles.buttonsContainer}>

          {/* View Appointments */}
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleViewAppointments}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryButtonText}>View My Appointments</Text>
          </TouchableOpacity>

          {/* Go to Home */}
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleGoHome}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Go to Home</Text>
          </TouchableOpacity>

        </View>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f5fbf5' },
  container: {
    flex: 1, paddingHorizontal: 24,
    paddingTop: 32, paddingBottom: 24,
    alignItems: 'center',
  },

  // Success icon
  successIconContainer: { marginBottom: 20 },
  successCircle: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: '#2e7d32',
    justifyContent: 'center', alignItems: 'center',
    elevation: 8,
    shadowColor: '#2e7d32',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4, shadowRadius: 12,
  },
  successCheck: { fontSize: 50, color: '#ffffff', fontWeight: 'bold' },

  // Heading
  heading: {
    fontSize: 26, fontWeight: 'bold',
    color: '#1a2530', textAlign: 'center', marginBottom: 8,
  },
  subheading: {
    fontSize: 14, color: '#6b8cad',
    textAlign: 'center', marginBottom: 28, lineHeight: 20,
  },

  // Details card
  detailsCard: {
    width: '100%', backgroundColor: '#ffffff',
    borderRadius: 20, padding: 20, marginBottom: 16,
    elevation: 4,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 12,
  },
  bookingIdRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingVertical: 8,
  },
  bookingIdLabel: { fontSize: 14, color: '#888' },
  bookingIdValue: {
    fontSize: 16, fontWeight: 'bold', color: '#2c6fad',
    letterSpacing: 1,
  },
  divider: { height: 1, backgroundColor: '#f0f4f8' },
  infoRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingVertical: 10,
  },
  infoLabel: { fontSize: 14, color: '#888' },
  infoValue: { fontSize: 14, fontWeight: '600', color: '#1a2530', maxWidth: '60%', textAlign: 'right' },
  amountValue: { fontSize: 16, fontWeight: 'bold', color: '#2e7d32' },

  // Note
  noteBox: {
    width: '100%', backgroundColor: '#e8f5e9',
    borderRadius: 12, padding: 14, marginBottom: 24,
    borderLeftWidth: 4, borderLeftColor: '#2e7d32',
  },
  noteText: { fontSize: 13, color: '#2e7d32', lineHeight: 18 },

  // Buttons
  buttonsContainer: { width: '100%', gap: 12 },
  secondaryButton: {
    borderWidth: 2, borderColor: '#2c6fad',
    borderRadius: 14, paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryButtonText: { color: '#2c6fad', fontSize: 15, fontWeight: 'bold' },
  primaryButton: {
    backgroundColor: '#2c6fad',
    borderRadius: 14, paddingVertical: 14,
    alignItems: 'center', elevation: 4,
  },
  primaryButtonText: { color: '#ffffff', fontSize: 15, fontWeight: 'bold', letterSpacing: 0.5 },
});

export default BookingConfirmationScreen;
