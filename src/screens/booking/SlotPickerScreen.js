/**
 * src/screens/booking/SlotPickerScreen.js
 *
 * Kya karta hai:
 * 1. Doctor object route.params se leta hai
 * 2. Agle 7 din dynamically generate karta hai JS Date se
 * 3. Date chips horizontal scroll — selected = blue
 * 4. Time slots grid — 3 states: available/booked/selected
 * 5. Confirm button — slot select hone par enable hota hai
 *
 * Date generation logic:
 *   new Date() = aaj
 *   Loop 7 baar — har baar date + 1 karo
 *   Day name: ['Sun','Mon'...] array se index se lo
 *   Date number: getDate() se
 *
 * Slot states:
 *   booked: true  → grey, press nahi hota
 *   booked: false + selected → blue
 *   booked: false + not selected → white with border
 */

import React, { useState, useMemo } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar, SafeAreaView, FlatList,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { dummySlots } from '../../data/dummyData';

// Agle 7 din generate karo
const generateNext7Days = () => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    dates.push({
      id: i.toString(),
      dayName: i === 0 ? 'Today' : days[d.getDay()],
      dateNum: d.getDate(),
      month: months[d.getMonth()],
      fullDate: d.toDateString(), // full string for passing to next screen
    });
  }
  return dates;
};

const SlotPickerScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { doctor } = route.params;

  // 7 din ki list — useMemo taaki baar baar recalculate na ho
  const dateList = useMemo(() => generateNext7Days(), []);

  // Selected date — default aaj (index 0)
  const [selectedDateId, setSelectedDateId] = useState('0');

  // Selected slot
  const [selectedSlotId, setSelectedSlotId] = useState(null);

  // Confirm button handler
  const handleConfirm = () => {
    const selectedDate = dateList.find(d => d.id === selectedDateId);
    const selectedSlot = dummySlots.find(s => s.id === selectedSlotId);

    navigation.navigate('BookingSummary', {
      doctor,
      selectedDate: `${selectedDate.dayName}, ${selectedDate.dateNum} ${selectedDate.month}`,
      selectedSlot: selectedSlot.time,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#ffffff" barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ===== Doctor Mini Info ===== */}
        <View style={styles.doctorMini}>
          <View style={styles.miniAvatar}>
            <Text style={styles.miniAvatarText}>
              {doctor.name.replace('Dr. ', '').split(' ').map(p => p[0]).join('').slice(0, 2)}
            </Text>
          </View>
          <View>
            <Text style={styles.miniName}>{doctor.name}</Text>
            <Text style={styles.miniSpeciality}>{doctor.speciality}</Text>
          </View>
        </View>

        {/* ===== Date Selector ===== */}
        <Text style={styles.sectionTitle}>Select Date</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.dateContainer}
        >
          {dateList.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.dateChip,
                selectedDateId === item.id ? styles.dateChipSelected : null,
              ]}
              onPress={() => {
                setSelectedDateId(item.id);
                setSelectedSlotId(null); // date change pe slot reset karo
              }}
              activeOpacity={0.8}
            >
              <Text style={[
                styles.dateDayText,
                selectedDateId === item.id ? styles.dateTextSelected : null,
              ]}>
                {item.dayName}
              </Text>
              <Text style={[
                styles.dateNumText,
                selectedDateId === item.id ? styles.dateTextSelected : null,
              ]}>
                {item.dateNum}
              </Text>
              <Text style={[
                styles.dateMonthText,
                selectedDateId === item.id ? styles.dateTextSelected : null,
              ]}>
                {item.month}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ===== Time Slots ===== */}
        <Text style={styles.sectionTitle}>Select Time</Text>
        <Text style={styles.slotLegend}>
          <Text style={styles.legendAvailable}>■ </Text>Available  {'  '}
          <Text style={styles.legendBooked}>■ </Text>Booked  {'  '}
          <Text style={styles.legendSelected}>■ </Text>Selected
        </Text>

        {/* Slots Grid — 3 columns */}
        <View style={styles.slotsGrid}>
          {dummySlots.map((slot) => {
            const isBooked = slot.booked;
            const isSelected = selectedSlotId === slot.id;

            return (
              <TouchableOpacity
                key={slot.id}
                style={[
                  styles.slotChip,
                  isBooked ? styles.slotBooked : null,
                  isSelected ? styles.slotSelected : null,
                ]}
                onPress={() => {
                  if (!isBooked) setSelectedSlotId(slot.id);
                }}
                activeOpacity={isBooked ? 1 : 0.8}
                disabled={isBooked}
              >
                <Text style={[
                  styles.slotText,
                  isBooked ? styles.slotTextBooked : null,
                  isSelected ? styles.slotTextSelected : null,
                ]}>
                  {slot.time}
                </Text>
                {isBooked && <Text style={styles.bookedLabel}>Booked</Text>}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ===== Confirm Button — Fixed Bottom ===== */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[
            styles.confirmButton,
            selectedSlotId === null ? styles.confirmButtonDisabled : null,
          ]}
          onPress={handleConfirm}
          disabled={selectedSlotId === null}
          activeOpacity={0.85}
        >
          <Text style={styles.confirmButtonText}>
            {selectedSlotId === null ? 'Select a time slot' : 'Confirm Slot →'}
          </Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f0f4f8' },

  // Doctor mini info
  doctorMini: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#ffffff', margin: 16,
    borderRadius: 14, padding: 14,
    elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4,
  },
  miniAvatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#dce8f7',
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  miniAvatarText: { fontSize: 14, fontWeight: 'bold', color: '#1a4a7a' },
  miniName: { fontSize: 15, fontWeight: 'bold', color: '#1a2530' },
  miniSpeciality: { fontSize: 13, color: '#2c6fad', marginTop: 2 },

  // Section titles
  sectionTitle: {
    fontSize: 16, fontWeight: 'bold', color: '#1a2530',
    marginHorizontal: 16, marginTop: 8, marginBottom: 12,
  },

  // Date chips
  dateContainer: { paddingHorizontal: 16, paddingBottom: 8 },
  dateChip: {
    alignItems: 'center', justifyContent: 'center',
    width: 64, paddingVertical: 12,
    borderRadius: 14, marginRight: 10,
    backgroundColor: '#ffffff',
    borderWidth: 1.5, borderColor: '#d0dce8',
    elevation: 1,
  },
  dateChipSelected: { backgroundColor: '#2c6fad', borderColor: '#2c6fad' },
  dateDayText: { fontSize: 11, color: '#888', fontWeight: '600' },
  dateNumText: { fontSize: 20, fontWeight: 'bold', color: '#1a2530', marginVertical: 2 },
  dateMonthText: { fontSize: 11, color: '#888' },
  dateTextSelected: { color: '#ffffff' },

  // Slot legend
  slotLegend: {
    fontSize: 12, color: '#888',
    marginHorizontal: 16, marginBottom: 12,
  },
  legendAvailable: { color: '#2c6fad' },
  legendBooked: { color: '#ccc' },
  legendSelected: { color: '#2c6fad' },

  // Slots grid
  slotsGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: 16, gap: 10,
  },
  slotChip: {
    width: '30%', alignItems: 'center',
    paddingVertical: 12, borderRadius: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1.5, borderColor: '#d0dce8',
    elevation: 1,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04, shadowRadius: 2,
  },
  slotBooked: { backgroundColor: '#f5f5f5', borderColor: '#e0e0e0' },
  slotSelected: { backgroundColor: '#2c6fad', borderColor: '#2c6fad' },
  slotText: { fontSize: 13, fontWeight: '600', color: '#1a2530' },
  slotTextBooked: { color: '#bbb' },
  slotTextSelected: { color: '#ffffff' },
  bookedLabel: { fontSize: 10, color: '#bbb', marginTop: 2 },

  // Bottom bar
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: '#ffffff',
    padding: 16, paddingBottom: 24,
    elevation: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1, shadowRadius: 8,
  },
  confirmButton: {
    backgroundColor: '#2c6fad', borderRadius: 14,
    paddingVertical: 15, alignItems: 'center', elevation: 4,
  },
  confirmButtonDisabled: { backgroundColor: '#b0c4d8' },
  confirmButtonText: { color: '#ffffff', fontSize: 16, fontWeight: 'bold', letterSpacing: 0.5 },
});

export default SlotPickerScreen;
