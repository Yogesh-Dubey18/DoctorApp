/**
 * src/screens/booking/BookingSummaryScreen.js
 *
 * Kya karta hai:
 * Route params se data leta hai:
 *   - doctor object
 *   - selectedDate (string)
 *   - selectedSlot (string)
 *
 * Dikhata hai:
 *   - Doctor info (DoctorCard reuse kiya)
 *   - Appointment details: date + time
 *   - Fee breakdown: consultation + platform fee + total
 *   - Patient details (hardcoded for now)
 *   - Reason for visit input (optional)
 *   - Confirm & Pay button
 *
 * Booking ID generation:
 *   'BK' + Math.floor(Math.random() * 900000 + 100000)
 *   Example: BK482910
 *   Confirm press par generate hota hai — har baar alag
 */

import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  TextInput, StyleSheet, StatusBar, SafeAreaView,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import DoctorCard from '../../components/DoctorCard';

const PLATFORM_FEE = 50;

const BookingSummaryScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { doctor, selectedDate, selectedSlot } = route.params;

  const [reason, setReason] = useState('');

  const consultationFee = doctor.fee;
  const totalFee = consultationFee + PLATFORM_FEE;

  const handleConfirmPay = () => {
    // Booking ID dynamically generate karo
    const bookingId = 'BK' + Math.floor(Math.random() * 900000 + 100000);

    navigation.navigate('BookingConfirmation', {
      bookingId,
      doctor,
      selectedDate,
      selectedSlot,
      totalFee,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#ffffff" barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* ===== Section: Doctor Info ===== */}
        <Text style={styles.sectionTitle}>Doctor</Text>
        {/* DoctorCard reuse kiya — onPress nahi diya, sirf display */}
        <DoctorCard doctor={doctor} onPress={null} />

        {/* ===== Section: Appointment Details ===== */}
        <Text style={styles.sectionTitle}>Appointment Details</Text>
        <View style={styles.card}>
          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>📅</Text>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>{selectedDate}</Text>
            </View>
          </View>
          <View style={styles.rowDivider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>🕐</Text>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Time</Text>
              <Text style={styles.detailValue}>{selectedSlot}</Text>
            </View>
          </View>
          <View style={styles.rowDivider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>🏥</Text>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Location</Text>
              <Text style={styles.detailValue}>{doctor.hospital}</Text>
            </View>
          </View>
        </View>

        {/* ===== Section: Patient Details ===== */}
        <Text style={styles.sectionTitle}>Patient Details</Text>
        <View style={styles.card}>
          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>👤</Text>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Name</Text>
              <Text style={styles.detailValue}>Yogesh Dubey</Text>
            </View>
          </View>
          <View style={styles.rowDivider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>📱</Text>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Mobile</Text>
              <Text style={styles.detailValue}>+91 98765 43210</Text>
            </View>
          </View>
        </View>

        {/* ===== Section: Reason for Visit (Optional) ===== */}
        <Text style={styles.sectionTitle}>Reason for Visit <Text style={styles.optional}>(Optional)</Text></Text>
        <View style={styles.card}>
          <TextInput
            style={styles.reasonInput}
            placeholder="Describe your symptoms or reason for visit..."
            placeholderTextColor="#aab4c0"
            value={reason}
            onChangeText={setReason}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        {/* ===== Section: Fee Breakdown ===== */}
        <Text style={styles.sectionTitle}>Fee Breakdown</Text>
        <View style={styles.card}>
          <View style={styles.feeRow}>
            <Text style={styles.feeName}>Consultation Fee</Text>
            <Text style={styles.feeValue}>₹{consultationFee}</Text>
          </View>
          <View style={styles.rowDivider} />
          <View style={styles.feeRow}>
            <Text style={styles.feeName}>Platform Fee</Text>
            <Text style={styles.feeValue}>₹{PLATFORM_FEE}</Text>
          </View>
          <View style={styles.totalDivider} />
          <View style={styles.feeRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>₹{totalFee}</Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ===== Confirm & Pay Button ===== */}
      <View style={styles.bottomBar}>
        <View style={styles.totalSummary}>
          <Text style={styles.totalSummaryLabel}>Total</Text>
          <Text style={styles.totalSummaryAmount}>₹{totalFee}</Text>
        </View>
        <TouchableOpacity
          style={styles.confirmButton}
          onPress={handleConfirmPay}
          activeOpacity={0.85}
        >
          <Text style={styles.confirmButtonText}>Confirm & Pay</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f0f4f8' },
  scrollContent: { paddingBottom: 16 },

  sectionTitle: {
    fontSize: 15, fontWeight: 'bold', color: '#1a2530',
    marginHorizontal: 16, marginTop: 20, marginBottom: 8,
  },
  optional: { fontSize: 13, fontWeight: '400', color: '#888' },

  card: {
    backgroundColor: '#ffffff', marginHorizontal: 16,
    borderRadius: 16, padding: 16, elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4,
  },

  // Detail rows
  detailRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  detailIcon: { fontSize: 20, marginRight: 14 },
  detailInfo: { flex: 1 },
  detailLabel: { fontSize: 12, color: '#888' },
  detailValue: { fontSize: 14, fontWeight: '600', color: '#1a2530', marginTop: 2 },
  rowDivider: { height: 1, backgroundColor: '#f0f4f8' },

  // Fee rows
  feeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  feeName: { fontSize: 14, color: '#5a6a7a' },
  feeValue: { fontSize: 14, fontWeight: '600', color: '#1a2530' },
  totalDivider: { height: 1.5, backgroundColor: '#2c6fad', marginVertical: 4 },
  totalLabel: { fontSize: 15, fontWeight: 'bold', color: '#1a2530' },
  totalValue: { fontSize: 18, fontWeight: 'bold', color: '#2c6fad' },

  // Reason input
  reasonInput: {
    fontSize: 14, color: '#1a2530',
    minHeight: 80, padding: 0,
  },

  // Bottom bar
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: '#ffffff',
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12, paddingBottom: 24,
    elevation: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1, shadowRadius: 8,
  },
  totalSummary: { marginRight: 16 },
  totalSummaryLabel: { fontSize: 12, color: '#888' },
  totalSummaryAmount: { fontSize: 18, fontWeight: 'bold', color: '#1a2530' },
  confirmButton: {
    flex: 1, backgroundColor: '#2c6fad',
    borderRadius: 12, paddingVertical: 14,
    alignItems: 'center', elevation: 4,
  },
  confirmButtonText: { color: '#ffffff', fontSize: 16, fontWeight: 'bold', letterSpacing: 0.5 },
});

export default BookingSummaryScreen;
