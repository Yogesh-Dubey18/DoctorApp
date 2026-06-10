/**
 * src/screens/home/HomeScreen.js — Day 3 (unchanged in Day 4)
 */
import React, { useState, useMemo } from 'react';
import {
  View, Text, TextInput, FlatList, ScrollView,
  TouchableOpacity, StyleSheet, StatusBar, SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { dummyDoctors } from '../../data/dummyData';
import DoctorCard from '../../components/DoctorCard';

const SPECIALITIES = [
  'General Physician', 'Cardiologist', 'Dermatologist',
  'Neurologist', 'Orthopedic', 'Pediatrician',
  'ENT Specialist', 'Psychiatrist', 'Gynecologist', 'Dentist',
];

const HomeScreen = () => {
  const navigation = useNavigation();
  const [searchText, setSearchText] = useState('');
  const [selectedChip, setSelectedChip] = useState(null);

  const handleChipPress = (speciality) => {
    setSelectedChip(selectedChip === speciality ? null : speciality);
  };

  const filteredDoctors = useMemo(() => {
    let result = dummyDoctors;
    if (searchText.trim() !== '') {
      const query = searchText.toLowerCase();
      result = result.filter(
        (doc) =>
          doc.name.toLowerCase().includes(query) ||
          doc.speciality.toLowerCase().includes(query)
      );
    }
    if (selectedChip !== null) {
      result = result.filter((doc) => doc.speciality === selectedChip);
    }
    return result;
  }, [searchText, selectedChip]);

  const ListHeader = () => (
    <View>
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
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search doctors, specialities..."
          placeholderTextColor="#aab4c0"
          value={searchText}
          onChangeText={setSearchText}
        />
        {searchText !== '' && (
          <TouchableOpacity onPress={() => setSearchText('')}>
            <Text style={styles.clearButton}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.sectionTitle}>Specialities</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsContainer}>
        {SPECIALITIES.map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.chip, selectedChip === item ? styles.chipSelected : styles.chipUnselected]}
            onPress={() => handleChipPress(item)}
            activeOpacity={0.8}
          >
            <Text style={[styles.chipText, selectedChip === item ? styles.chipTextSelected : styles.chipTextUnselected]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <View style={styles.doctorsHeader}>
        <Text style={styles.sectionTitle}>{selectedChip ? selectedChip : 'All Doctors'}</Text>
        <Text style={styles.doctorCount}>{filteredDoctors.length} found</Text>
      </View>
    </View>
  );

  const EmptyList = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🔍</Text>
      <Text style={styles.emptyTitle}>No doctors found</Text>
      <Text style={styles.emptySubtitle}>Try a different name or speciality</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#f0f4f8" barStyle="dark-content" />
      <FlatList
        data={filteredDoctors}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <DoctorCard
            doctor={item}
            onPress={() => navigation.navigate('DoctorProfile', { doctor: item })}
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
  safeArea: { flex: 1, backgroundColor: '#f0f4f8' },
  listContent: { paddingBottom: 24 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    paddingHorizontal: 16, paddingTop: 20, paddingBottom: 16, backgroundColor: '#ffffff',
  },
  greetingSmall: { fontSize: 14, color: '#6b8cad' },
  greetingName: { fontSize: 22, fontWeight: 'bold', color: '#1a2530', marginTop: 2 },
  locationRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0f4f8', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  locationPin: { fontSize: 12 },
  locationText: { fontSize: 13, color: '#1a4a7a', fontWeight: '600', marginLeft: 4 },
  searchContainer: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff',
    marginHorizontal: 16, marginTop: 12, marginBottom: 4,
    borderRadius: 14, paddingHorizontal: 14, paddingVertical: 4,
    borderWidth: 1.5, borderColor: '#d0dce8', elevation: 2,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, color: '#1a2530', paddingVertical: 10 },
  clearButton: { fontSize: 14, color: '#aab4c0', paddingHorizontal: 4 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#1a2530', marginTop: 20, marginBottom: 10, marginHorizontal: 16 },
  chipsContainer: { paddingHorizontal: 16, paddingBottom: 4 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8, borderWidth: 1.5 },
  chipSelected: { backgroundColor: '#2c6fad', borderColor: '#2c6fad' },
  chipUnselected: { backgroundColor: '#ffffff', borderColor: '#d0dce8' },
  chipText: { fontSize: 13, fontWeight: '600' },
  chipTextSelected: { color: '#ffffff' },
  chipTextUnselected: { color: '#5a6a7a' },
  doctorsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  doctorCount: { fontSize: 13, color: '#6b8cad', marginRight: 16, marginTop: 20 },
  emptyContainer: { alignItems: 'center', paddingTop: 60, paddingHorizontal: 32 },
  emptyIcon: { fontSize: 48, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: 'bold', color: '#1a2530', marginBottom: 8 },
  emptySubtitle: { fontSize: 14, color: '#6b8cad', textAlign: 'center' },
});

export default HomeScreen;
