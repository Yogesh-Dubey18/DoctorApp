/**
 * src/components/DoctorCard.js
 *
 * YE EK REUSABLE COMPONENT HAI.
 * Matlab isko HomeScreen mein, SearchResults mein,
 * kahin bhi use kar sakte hain — code repeat nahi karna padega.
 *
 * Props:
 *   doctor  = dummyData ka ek doctor object
 *   onPress = card tap hone pe kya karna hai (function)
 *
 * Kya dikhata hai:
 *   - Avatar (grey circle with initials — no real image)
 *   - Doctor name (bold)
 *   - Speciality (grey)
 *   - Rating | Experience | Fee row
 *   - "Available Today" green badge (sirf tab jab availableToday = true)
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// Helper function: Doctor ke naam ke initials nikalta hai
// Example: "Dr. Priya Sharma" → "PS"
const getInitials = (name) => {
  const parts = name.replace('Dr. ', '').split(' ');
  if (parts.length >= 2) {
    return parts[0][0] + parts[1][0];
  }
  return parts[0][0];
};

const DoctorCard = ({ doctor, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
    >
      {/* Top Row: Avatar + Info */}
      <View style={styles.topRow}>

        {/* Avatar Circle with Initials */}
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{getInitials(doctor.name)}</Text>
        </View>

        {/* Doctor Info */}
        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={styles.doctorName} numberOfLines={1}>
              {doctor.name}
            </Text>
            {/* Available Today Badge — sirf tab dikhao jab true ho */}
            {doctor.availableToday && (
              <View style={styles.availableBadge}>
                <Text style={styles.availableText}>Available</Text>
              </View>
            )}
          </View>

          <Text style={styles.speciality}>{doctor.speciality}</Text>
          <Text style={styles.hospital} numberOfLines={1}>
            {doctor.hospital}
          </Text>
        </View>
      </View>

      {/* Divider line */}
      <View style={styles.divider} />

      {/* Bottom Row: Rating | Experience | Fee */}
      <View style={styles.statsRow}>

        <View style={styles.statItem}>
          <Text style={styles.statValue}>⭐ {doctor.rating}</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Text style={styles.statValue}>{doctor.experience} yrs</Text>
          <Text style={styles.statLabel}>Experience</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Text style={styles.statValue}>₹{doctor.fee}</Text>
          <Text style={styles.statLabel}>Fee</Text>
        </View>

      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    // Shadow for Android
    elevation: 3,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#dce8f7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a4a7a',
  },
  info: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  doctorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a2530',
    flex: 1,
    marginRight: 8,
  },
  availableBadge: {
    backgroundColor: '#e8f5e9',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: '#a5d6a7',
  },
  availableText: {
    color: '#2e7d32',
    fontSize: 11,
    fontWeight: '600',
  },
  speciality: {
    fontSize: 13,
    color: '#2c6fad',
    fontWeight: '600',
    marginTop: 3,
  },
  hospital: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f4f8',
    marginVertical: 12,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1a2530',
  },
  statLabel: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#f0f4f8',
  },
});

export default DoctorCard;
