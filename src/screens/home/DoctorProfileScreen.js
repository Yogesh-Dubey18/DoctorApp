/**
 * src/screens/home/DoctorProfileScreen.js
 *
 * Doctor ka poora profile dikhata hai.
 *
 * Data kahan se aata hai?
 *   HomeScreen mein jab DoctorCard tap karte hain:
 *   navigation.navigate('DoctorProfile', { doctor: item })
 *
 *   Yahan receive karte hain:
 *   const { doctor } = route.params;
 *
 * Matlab: jo data HomeScreen ne bheja, wahi yahan dikhate hain.
 * Koi hardcoded value nahi.
 *
 * Kya dikhata hai:
 *   - Large avatar circle with initials
 *   - Doctor name, speciality, hospital
 *   - Stats: Experience | Total Patients | Rating
 *   - About section (doctor.about)
 *   - Book Appointment button (abhi sirf UI — Day 4 mein functional hoga)
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { useRoute } from '@react-navigation/native';

// Naam ke initials nikalna
const getInitials = (name) => {
  const parts = name.replace('Dr. ', '').split(' ');
  if (parts.length >= 2) {
    return parts[0][0] + parts[1][0];
  }
  return parts[0][0];
};

const DoctorProfileScreen = () => {
  // route.params se doctor object lo — HomeScreen ne bheja tha
  const route = useRoute();
  const { doctor } = route.params;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#1a4a7a" barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* ===== Top Hero Section ===== */}
        <View style={styles.heroSection}>

          {/* Large Avatar */}
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarLargeText}>
              {getInitials(doctor.name)}
            </Text>
          </View>

          {/* Name */}
          <Text style={styles.doctorName}>{doctor.name}</Text>

          {/* Speciality */}
          <View style={styles.specialityBadge}>
            <Text style={styles.specialityBadgeText}>{doctor.speciality}</Text>
          </View>

          {/* Hospital */}
          <Text style={styles.hospitalText}>📍 {doctor.hospital}</Text>

          {/* Available Today badge */}
          {doctor.availableToday && (
            <View style={styles.availableBadge}>
              <Text style={styles.availableText}>✓  Available Today</Text>
            </View>
          )}
        </View>

        {/* ===== Stats Row ===== */}
        <View style={styles.statsCard}>

          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{doctor.experience}+</Text>
            <Text style={styles.statLabel}>Years Exp.</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {doctor.totalPatients >= 1000
                ? (doctor.totalPatients / 1000).toFixed(1) + 'k'
                : doctor.totalPatients}
            </Text>
            <Text style={styles.statLabel}>Patients</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Text style={styles.statNumber}>⭐ {doctor.rating}</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>

        </View>

        {/* ===== Consultation Fee ===== */}
        <View style={styles.feeCard}>
          <View>
            <Text style={styles.feeLabel}>Consultation Fee</Text>
            <Text style={styles.feeSubLabel}>Per visit</Text>
          </View>
          <Text style={styles.feeAmount}>₹{doctor.fee}</Text>
        </View>

        {/* ===== About Section ===== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Doctor</Text>
          <Text style={styles.aboutText}>{doctor.about}</Text>
        </View>

        {/* ===== Info Section ===== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Details</Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Speciality</Text>
            <Text style={styles.infoValue}>{doctor.speciality}</Text>
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Hospital</Text>
            <Text style={styles.infoValue}>{doctor.hospital}</Text>
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Experience</Text>
            <Text style={styles.infoValue}>{doctor.experience} years</Text>
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Total Patients</Text>
            <Text style={styles.infoValue}>{doctor.totalPatients}+</Text>
          </View>
        </View>

        {/* Bottom padding for button */}
        <View style={{ height: 100 }} />

      </ScrollView>

      {/* ===== Book Appointment Button (fixed at bottom) ===== */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomFeeInfo}>
          <Text style={styles.bottomFeeLabel}>Fee</Text>
          <Text style={styles.bottomFeeAmount}>₹{doctor.fee}</Text>
        </View>
        <TouchableOpacity
          style={styles.bookButton}
          activeOpacity={0.85}
          onPress={() => {
            // Day 4 mein yahan booking logic aayega
            alert('Booking feature coming in Day 4!');
          }}
        >
          <Text style={styles.bookButtonText}>Book Appointment</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  scrollContent: {
    paddingBottom: 16,
  },

  // Hero section
  heroSection: {
    backgroundColor: '#1a4a7a',
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 32,
    paddingHorizontal: 24,
  },
  avatarLarge: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarLargeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  doctorName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
  },
  specialityBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 10,
  },
  specialityBadgeText: {
    color: '#aac4e0',
    fontSize: 14,
    fontWeight: '600',
  },
  hospitalText: {
    color: '#aac4e0',
    fontSize: 13,
    marginBottom: 12,
    textAlign: 'center',
  },
  availableBadge: {
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  availableText: {
    color: '#2e7d32',
    fontSize: 13,
    fontWeight: '600',
  },

  // Stats card
  statsCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: -1,
    borderRadius: 16,
    paddingVertical: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a2530',
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#f0f4f8',
  },

  // Fee card
  feeCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  feeLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a2530',
  },
  feeSubLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  feeAmount: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c6fad',
  },

  // About section
  section: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a2530',
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 14,
    color: '#5a6a7a',
    lineHeight: 22,
  },

  // Info rows
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  infoLabel: {
    fontSize: 14,
    color: '#888',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a2530',
    maxWidth: '60%',
    textAlign: 'right',
  },
  infoDivider: {
    height: 1,
    backgroundColor: '#f0f4f8',
  },

  // Bottom bar
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 20,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  bottomFeeInfo: {
    marginRight: 16,
  },
  bottomFeeLabel: {
    fontSize: 12,
    color: '#888',
  },
  bottomFeeAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a2530',
  },
  bookButton: {
    flex: 1,
    backgroundColor: '#2c6fad',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    elevation: 4,
  },
  bookButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default DoctorProfileScreen;
