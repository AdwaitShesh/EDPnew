import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  StatusBar,
  Dimensions,
} from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const DATES = [
  { day: 'Mon', date: '12', active: false },
  { day: 'Tue', date: '13', active: true, hasDot: true },
  { day: 'Wed', date: '14', active: false },
  { day: 'Thu', date: '15', active: false, hasDot: true },
  { day: 'Fri', date: '16', active: false },
  { day: 'Sat', date: '17', active: false },
];

const TIME_SLOTS = [
  '8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM'
];

export default function PlannerScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="menu-outline" size={28} color="#0F172A" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.monthSelector}>
          <Text style={styles.monthText}>October 2023</Text>
          <Ionicons name="chevron-down" size={16} color="#0F172A" style={{ marginLeft: 4 }} />
        </TouchableOpacity>
        <View style={{ width: 28 }} />
      </View>

      {/* Date Picker */}
      <View style={styles.datePickerContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.datePicker}>
          {DATES.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.dateCard,
                item.active && styles.dateCardActive,
              ]}
            >
              <Text style={[styles.dayText, item.active && styles.dayTextActive]}>{item.day}</Text>
              <Text style={[styles.dateText, item.active && styles.dateTextActive]}>{item.date}</Text>
              {item.hasDot && !item.active && <View style={styles.dot} />}
              {item.active && <View style={[styles.dot, { backgroundColor: '#FFFFFF' }]} />}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Timetable Grid */}
      <ScrollView style={styles.gridContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {/* Time Labels & Grid Lines */}
          {TIME_SLOTS.map((time, index) => (
            <View key={index} style={styles.timeRow}>
              <Text style={styles.timeLabel}>{time}</Text>
              <View style={styles.gridLine} />
            </View>
          ))}

          {/* Current Time Indicator */}
          <View style={[styles.nowIndicator, { top: 90 }]}>
            <Text style={styles.nowTime}>9:15</Text>
            <View style={styles.nowLine} />
            <View style={styles.nowDot} />
          </View>

          {/* Events */}
          {/* Advanced Calculus */}
          <View style={[styles.eventCard, styles.blueEvent, { top: 75, height: 130 }]}>
            <View style={styles.eventHeader}>
              <Text style={styles.eventTitle}>Advanced Calculus</Text>
              <MaterialCommunityIcons name="dots-grid" size={20} color="#CBD5E1" />
            </View>
            <View style={styles.eventTimeRow}>
              <Ionicons name="time-outline" size={14} color="#64748B" />
              <Text style={styles.eventTime}>9:00 - 10:30</Text>
            </View>
            <View style={styles.badgeRow}>
              <View style={styles.eventBadge}>
                <Text style={styles.eventBadgeText}>MATH 301</Text>
              </View>
              <View style={styles.locationBadge}>
                <Ionicons name="location-outline" size={12} color="#64748B" />
                <Text style={styles.locationBadgeText}>Library 3F</Text>
              </View>
            </View>
          </View>

          {/* History Essay Prep */}
          <View style={[styles.eventCard, styles.purpleEvent, { top: 215, height: 70 }]}>
             <View style={styles.eventHeader}>
              <Text style={styles.eventTitle}>History Essay Prep</Text>
              <MaterialCommunityIcons name="dots-grid" size={20} color="#CBD5E1" />
            </View>
            <Text style={styles.eventTime}>11:00 - 12:00 • Dorm</Text>
          </View>

          {/* Lunch Break */}
          <View style={[styles.lunchBadge, { top: 300 }]}>
            <Text style={styles.lunchText}>Lunch Break</Text>
          </View>

          {/* Physics Lab Report */}
          <View style={[styles.eventCard, styles.orangeEvent, { top: 375, height: 110 }]}>
            <View style={styles.eventHeader}>
              <Text style={styles.eventTitle}>Physics Lab Report</Text>
              <MaterialCommunityIcons name="dots-grid" size={20} color="#CBD5E1" />
            </View>
            <Text style={styles.eventTime}>1:30 - 3:30 • Science Hall</Text>
            <View style={[styles.eventBadge, { backgroundColor: '#FFF7ED', marginTop: 12, width: 110 }]}>
                <Text style={[styles.eventBadgeText, { color: '#F97316' }]}>Due Tomorrow</Text>
            </View>
          </View>

          {/* Free Slot */}
          <View style={[styles.freeSlot, { top: 520, height: 60 }]}>
            <Text style={styles.freeSlotText}>Free Slot</Text>
          </View>
        </View>
        
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab} activeOpacity={0.9}>
        <Ionicons name="add" size={24} color="#FFFFFF" />
        <Text style={styles.fabText}>Add Study Session</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  monthText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  datePickerContainer: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  datePicker: {
    paddingHorizontal: 20,
    gap: 12,
  },
  dateCard: {
    width: 60,
    height: 85,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  dateCardActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  dayText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
    marginBottom: 6,
  },
  dayTextActive: {
    color: '#DBEAFE',
  },
  dateText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  dateTextActive: {
    color: '#FFFFFF',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#3B82F6',
    marginTop: 6,
  },
  gridContainer: {
    flex: 1,
  },
  grid: {
    paddingTop: 20,
    paddingHorizontal: 20,
    position: 'relative',
  },
  timeRow: {
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeLabel: {
    width: 50,
    fontSize: 12,
    fontWeight: '700',
    color: '#94A3B8',
  },
  gridLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  nowIndicator: {
    position: 'absolute',
    left: 20,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  nowTime: {
    width: 50,
    fontSize: 12,
    fontWeight: '800',
    color: '#EF4444',
  },
  nowLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#EF4444',
  },
  nowDot: {
    position: 'absolute',
    left: 45,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  eventCard: {
    position: 'absolute',
    left: 80,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  blueEvent: {
    borderLeftColor: '#3B82F6',
  },
  purpleEvent: {
    borderLeftColor: '#8B5CF6',
  },
  orangeEvent: {
    borderLeftColor: '#F97316',
    backgroundColor: '#FFF7ED',
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  eventTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 12,
  },
  eventTime: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  eventBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
  },
  eventBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#3B82F6',
  },
  locationBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
  },
  lunchBadge: {
    position: 'absolute',
    left: 90,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  lunchText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94A3B8',
  },
  freeSlot: {
    position: 'absolute',
    left: 80,
    right: 0,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  freeSlotText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#94A3B8',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    height: 60,
    backgroundColor: '#3B82F6',
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  fabText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
