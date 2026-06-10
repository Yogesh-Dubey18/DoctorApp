/**
 * src/screens/home/DoctorProfileScreen.js
 * Day 4 — FULL VERSION
 *
 * Naya kya hai Day 3 se:
 * 1. Tabs — About | Reviews (useState se switch hota hai)
 * 2. Reviews tab — dummyReviews list with stars
 * 3. Book Appointment button ab SlotPickerScreen pe navigate karta hai
 *
 * Tab logic:
 *   activeTab = 'about' ya 'reviews'
 *   Button press pe setActiveTab() call hota hai
 *   Neeche conditional rendering: activeTab === 'about' ? <AboutContent> : <ReviewsContent>
 *
 * Stars rendering:
 *   rating = 4 matlab 4 filled stars (★) + 1 empty star (☆)
 *   Array(5) se 5 items banate hain, index < rating check se filled/empty decide hota hai
 */

import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar, SafeAreaView,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { dummyReviews } from '../../data/dummyData';

// Initials helper
const getInitials = (name) => {
  const parts = name.replace('Dr. ', '').split(' ');
  if (parts.length >= 2) return parts[0][0] + parts[1][0];
  return parts[0][0];
};

// Stars renderer — rating ke hisaab se ★ aur ☆ dikhata hai
const StarRating = ({ rating }) => {
  return (
    <View style={{ flexDirection: 'row' }}>
      {Array(5).fill(0).map((_, i) => (
        <Text key={i} style={{ color: i < rating ? '#f4b400' : '#ddd', fontSize: 16 }}>
          {i < rating ? '★' : '☆'}
        </Text>
      ))}
    </View>
  );
};

const DoctorProfileScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { doctor } = route.params;

  // Tab state — 'about' ya 'reviews'
  const [activeTab, setActiveTab] = useState('about');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#1a4a7a" barStyle="light-content" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* ===== Hero Section ===== */}
        <View style={styles.heroSection}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarLargeText}>{getInitials(doctor.name)}</Text>
          </View>
          <Text style={styles.doctorName}>{doctor.name}</Text>
          <View style={styles.specialityBadge}>
            <Text style={styles.specialityBadgeText}>{doctor.speciality}</Text>
          </View>
          <Text style={styles.hospitalText}>📍 {doctor.hospital}</Text>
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

        {/* ===== Fee Card ===== */}
        <View style={styles.feeCard}>
          <View>
            <Text style={styles.feeLabel}>Consultation Fee</Text>
            <Text style={styles.feeSubLabel}>Per visit</Text>
          </View>
          <Text style={styles.feeAmount}>₹{doctor.fee}</Text>
        </View>

        {/* ===== TAB BAR ===== */}
        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'about' ? styles.tabActive : null]}
            onPress={() => setActiveTab('about')}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabText, activeTab === 'about' ? styles.tabTextActive : null]}>
              About
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'reviews' ? styles.tabActive : null]}
            onPress={() => setActiveTab('reviews')}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabText, activeTab === 'reviews' ? styles.tabTextActive : null]}>
              Reviews ({dummyReviews.length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* ===== TAB CONTENT ===== */}
        <View style={styles.tabContent}>

          {/* ABOUT TAB */}
          {activeTab === 'about' && (
            <View>
              <Text style={styles.sectionTitle}>About Doctor</Text>
              <Text style={styles.aboutText}>{doctor.about}</Text>

              {/* Details */}
              <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Details</Text>
              {[
                { label: 'Speciality', value: doctor.speciality },
                { label: 'Hospital', value: doctor.hospital },
                { label: 'Experience', value: `${doctor.experience} years` },
                { label: 'Total Patients', value: `${doctor.totalPatients}+` },
              ].map(({ label, value }, index) => (
                <View key={label}>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>{label}</Text>
                    <Text style={styles.infoValue}>{value}</Text>
                  </View>
                  {index < 3 && <View style={styles.infoDivider} />}
                </View>
              ))}
            </View>
          )}

          {/* REVIEWS TAB */}
          {activeTab === 'reviews' && (
            <View>
              <Text style={styles.sectionTitle}>Patient Reviews</Text>
              {dummyReviews.map((review, index) => (
                <View key={review.id}>
                  <View style={styles.reviewCard}>
                    {/* Top row: name + date */}
                    <View style={styles.reviewHeader}>
                      <Text style={styles.reviewPatientName}>{review.patientName}</Text>
                      <Text style={styles.reviewDate}>{review.date}</Text>
                    </View>
                    {/* Stars */}
                    <StarRating rating={review.rating} />
                    {/* Comment */}
                    <Text style={styles.reviewComment}>{review.comment}</Text>
                  </View>
                  {/* Separator — last item ke baad nahi */}
                  {index < dummyReviews.length - 1 && (
                    <View style={styles.reviewSeparator} />
                  )}
                </View>
              ))}
            </View>
          )}

        </View>

        {/* Bottom padding for fixed button */}
        <View style={{ height: 100 }} />

      </ScrollView>

      {/* ===== Book Appointment Button — Fixed at bottom ===== */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomFeeInfo}>
          <Text style={styles.bottomFeeLabel}>Fee</Text>
          <Text style={styles.bottomFeeAmount}>₹{doctor.fee}</Text>
        </View>
        <TouchableOpacity
          style={styles.bookButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('SlotPicker', { doctor })}
        >
          <Text style={styles.bookButtonText}>Book Appointment</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f0f4f8' },
  scrollContent: { paddingBottom: 16 },

  // Hero
  heroSection: {
    backgroundColor: '#1a4a7a', alignItems: 'center',
    paddingTop: 32, paddingBottom: 32, paddingHorizontal: 24,
  },
  avatarLarge: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 3, borderColor: 'rgba(255,255,255,0.4)',
    justifyContent: 'center', alignItems: 'center', marginBottom: 16,
  },
  avatarLargeText: { fontSize: 32, fontWeight: 'bold', color: '#ffffff' },
  doctorName: { fontSize: 24, fontWeight: 'bold', color: '#ffffff', textAlign: 'center', marginBottom: 8 },
  specialityBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, marginBottom: 10,
  },
  specialityBadgeText: { color: '#aac4e0', fontSize: 14, fontWeight: '600' },
  hospitalText: { color: '#aac4e0', fontSize: 13, marginBottom: 12, textAlign: 'center' },
  availableBadge: { backgroundColor: '#e8f5e9', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  availableText: { color: '#2e7d32', fontSize: 13, fontWeight: '600' },

  // Stats
  statsCard: {
    flexDirection: 'row', backgroundColor: '#ffffff',
    marginHorizontal: 16, marginTop: -1, borderRadius: 16,
    paddingVertical: 20, elevation: 4,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 8,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statNumber: { fontSize: 18, fontWeight: 'bold', color: '#1a2530' },
  statLabel: { fontSize: 12, color: '#888', marginTop: 4 },
  statDivider: { width: 1, backgroundColor: '#f0f4f8' },

  // Fee card
  feeCard: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#ffffff', marginHorizontal: 16, marginTop: 12,
    borderRadius: 16, padding: 16, elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4,
  },
  feeLabel: { fontSize: 15, fontWeight: '600', color: '#1a2530' },
  feeSubLabel: { fontSize: 12, color: '#888', marginTop: 2 },
  feeAmount: { fontSize: 22, fontWeight: 'bold', color: '#2c6fad' },

  // Tab bar
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    marginHorizontal: 16, marginTop: 12,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4,
  },
  tab: {
    flex: 1, paddingVertical: 14, alignItems: 'center',
    borderBottomWidth: 3, borderBottomColor: 'transparent',
  },
  tabActive: { borderBottomColor: '#2c6fad' },
  tabText: { fontSize: 15, fontWeight: '600', color: '#888' },
  tabTextActive: { color: '#2c6fad' },

  // Tab content
  tabContent: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16, marginTop: 12,
    borderRadius: 16, padding: 16,
    elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4,
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#1a2530', marginBottom: 10 },
  aboutText: { fontSize: 14, color: '#5a6a7a', lineHeight: 22 },

  // Info rows
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  infoLabel: { fontSize: 14, color: '#888' },
  infoValue: { fontSize: 14, fontWeight: '600', color: '#1a2530', maxWidth: '60%', textAlign: 'right' },
  infoDivider: { height: 1, backgroundColor: '#f0f4f8' },

  // Reviews
  reviewCard: { paddingVertical: 14 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  reviewPatientName: { fontSize: 14, fontWeight: '600', color: '#1a2530' },
  reviewDate: { fontSize: 12, color: '#888' },
  reviewComment: { fontSize: 13, color: '#5a6a7a', lineHeight: 20, marginTop: 6 },
  reviewSeparator: { height: 1, backgroundColor: '#f0f4f8' },

  // Bottom bar
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: '#ffffff',
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12, paddingBottom: 20,
    elevation: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1, shadowRadius: 8,
  },
  bottomFeeInfo: { marginRight: 16 },
  bottomFeeLabel: { fontSize: 12, color: '#888' },
  bottomFeeAmount: { fontSize: 18, fontWeight: 'bold', color: '#1a2530' },
  bookButton: {
    flex: 1, backgroundColor: '#2c6fad',
    borderRadius: 12, paddingVertical: 14,
    alignItems: 'center', elevation: 4,
  },
  bookButtonText: { color: '#ffffff', fontSize: 16, fontWeight: 'bold', letterSpacing: 0.5 },
});

export default DoctorProfileScreen;
