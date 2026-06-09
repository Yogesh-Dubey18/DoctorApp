/**
 * src/screens/home/HomeScreen.js
 *
 * YE POORA HOME SCREEN HAI.
 *
 * Kya hai isme:
 * 1. Header — Greeting + Location
 * 2. Search bar — type karo, doctor filter hote hain real time mein
 * 3. Speciality chips — horizontal scroll, tap karo filter lagao
 * 4. FlatList — DoctorCard components list
 *
 * Logic samjho:
 *
 * dummyDoctors = poora data (10 doctors)
 * searchText   = user ne search bar mein kya likha
 * selectedChip = konsi speciality chip select hai (null = sab dikhao)
 *
 * filteredDoctors = dummyDoctors pe 2 filters laga ke:
 *   Filter 1: searchText ke against name/speciality match karo
 *   Filter 2: selectedChip ke against speciality match karo
 *   Dono filters saath kaam karte hain
 *
 * useMemo:
 *   filteredDoctors ko useMemo mein wrap kiya hai
 *   Matlab: sirf tab recalculate hoga jab searchText ya selectedChip change ho
 *   Warna har render pe recalculate hota — performance kharab hoti
 */

import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { dummyDoctors } from '../../data/dummyData';
import DoctorCard from '../../components/DoctorCard';

// Speciality chips ki list
const SPECIALITIES = [
  'General Physician',
  'Cardiologist',
  'Dermatologist',
  'Neurologist',
  'Orthopedic',
  'Pediatrician',
  'ENT Specialist',
  'Psychiatrist',
  'Gynecologist',
  'Dentist',
];

const HomeScreen = () => {
  const navigation = useNavigation();

  // Search bar ki value
  const [searchText, setSearchText] = useState('');

  // Konsi chip select hai — null matlab sab dikhao
  const [selectedChip, setSelectedChip] = useState(null);

  // Chip tap handler
  // Agar same chip dobara tap karo → deselect (null)
  // Agar naya chip tap karo → select karo
  const handleChipPress = (speciality) => {
    if (selectedChip === speciality) {
      setSelectedChip(null); // deselect
    } else {
      setSelectedChip(speciality); // select
    }
  };

  // Filtered doctors — search + chip dono filters saath
  const filteredDoctors = useMemo(() => {
    let result = dummyDoctors;

    // Search filter: name ya speciality mein searchText dhundho
    if (searchText.trim() !== '') {
      const query = searchText.toLowerCase();
      result = result.filter(
        (doc) =>
          doc.name.toLowerCase().includes(query) ||
          doc.speciality.toLowerCase().includes(query)
      );
    }

    // Chip filter: selected speciality se match karo
    if (selectedChip !== null) {
      result = result.filter((doc) => doc.speciality === selectedChip);
    }

    return result;
  }, [searchText, selectedChip]);

  // FlatList header — search bar + chips yahan hain
  // ListHeaderComponent isliye use kiya taaki sab kuch saath scroll ho
  const ListHeader = () => (
    <View>
      {/* ===== Header: Greeting + Location ===== */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greetingSmall}>Good morning,</Text>
          <Text style={styles.greetingName}>Yogesh 👋</Text>
        </View>
        <View style={styles.locationRow}>
          <Text style={styles.locationPin}>📍</Text>
          <Text style={styles.locationText}>Ayodhya, UP</Text>
        </View>
      </View>

      {/* ===== Search Bar ===== */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search doctors, specialities..."
          placeholderTextColor="#aab4c0"
          value={searchText}
          onChangeText={setSearchText}
          returnKeyType="search"
        />
        {/* Clear button — sirf tab dikhao jab kuch likha ho */}
        {searchText !== '' && (
          <TouchableOpacity onPress={() => setSearchText('')}>
            <Text style={styles.clearButton}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* ===== Speciality Chips ===== */}
      <Text style={styles.sectionTitle}>Specialities</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsContainer}
      >
        {SPECIALITIES.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.chip,
              selectedChip === item ? styles.chipSelected : styles.chipUnselected,
            ]}
            onPress={() => handleChipPress(item)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.chipText,
                selectedChip === item
                  ? styles.chipTextSelected
                  : styles.chipTextUnselected,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* ===== Section Title with count ===== */}
      <View style={styles.doctorsHeader}>
        <Text style={styles.sectionTitle}>
          {selectedChip ? selectedChip : 'All Doctors'}
        </Text>
        <Text style={styles.doctorCount}>{filteredDoctors.length} found</Text>
      </View>
    </View>
  );

  // Jab koi doctor nahi mile search/filter ke baad
  const EmptyList = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🔍</Text>
      <Text style={styles.emptyTitle}>No doctors found</Text>
      <Text style={styles.emptySubtitle}>
        Try a different name or speciality
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#f0f4f8" barStyle="dark-content" />

      <FlatList
        data={filteredDoctors}
        keyExtractor={(item) => item.id}  // doctor.id use karo — index nahi
        renderItem={({ item }) => (
          <DoctorCard
            doctor={item}
            onPress={() =>
              navigation.navigate('DoctorProfile', { doctor: item })
            }
          />
        )}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={EmptyList}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  listContent: {
    paddingBottom: 24,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: '#ffffff',
  },
  greetingSmall: {
    fontSize: 14,
    color: '#6b8cad',
  },
  greetingName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a2530',
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f4f8',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  locationPin: {
    fontSize: 12,
  },
  locationText: {
    fontSize: 13,
    color: '#1a4a7a',
    fontWeight: '600',
    marginLeft: 4,
  },

  // Search bar
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderWidth: 1.5,
    borderColor: '#d0dce8',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1a2530',
    paddingVertical: 10,
  },
  clearButton: {
    fontSize: 14,
    color: '#aab4c0',
    paddingHorizontal: 4,
  },

  // Section titles
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a2530',
    marginTop: 20,
    marginBottom: 10,
    marginHorizontal: 16,
  },

  // Chips
  chipsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 4,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1.5,
  },
  chipSelected: {
    backgroundColor: '#2c6fad',
    borderColor: '#2c6fad',
  },
  chipUnselected: {
    backgroundColor: '#ffffff',
    borderColor: '#d0dce8',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  chipTextSelected: {
    color: '#ffffff',
  },
  chipTextUnselected: {
    color: '#5a6a7a',
  },

  // Doctors header row
  doctorsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 0,
  },
  doctorCount: {
    fontSize: 13,
    color: '#6b8cad',
    marginRight: 16,
    marginTop: 20,
  },

  // Empty state
  emptyContainer: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a2530',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6b8cad',
    textAlign: 'center',
  },
});

export default HomeScreen;
