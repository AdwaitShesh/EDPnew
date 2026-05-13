import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';

const DATES = [
  { day: 'Tue', date: '24', active: true },
  { day: 'Wed', date: '25', active: false },
  { day: 'Thu', date: '26', active: false },
  { day: 'Fri', date: '27', active: false },
  { day: 'Sat', date: '28', active: false },
];

const TODAY_ASSIGNMENTS = [
  {
    id: '1',
    priority: 'URGENT',
    priorityColor: '#EF4444',
    priorityBg: '#FEF2F2',
    subject: 'Computer Networks',
    title: 'Lab Report: Networking',
    due: 'Due Today, 11:59 PM',
    isDueToday: true,
    icon: 'flask-outline',
    iconBg: '#FCE7F3',
    iconColor: '#DB2777',
  },
  {
    id: '2',
    priority: 'MEDIUM',
    priorityColor: '#F59E0B',
    priorityBg: '#FFFBEB',
    subject: 'CN',
    title: 'Read Chapter 4-5',
    due: 'Due Tomorrow, 9:00 AM',
    isDueToday: false,
    icon: 'book-outline',
    iconBg: '#FEF3C7',
    iconColor: '#D97706',
  },
];

const UPCOMING_ASSIGNMENTS = [
  {
    id: '3',
    priority: 'LOW',
    priorityColor: '#10B981',
    priorityBg: '#ECFDF5',
    subject: 'DSA',
    title: 'Linked List Implementation',
    due: 'Due Oct 25',
    icon: 'sigma',
    iconBg: '#DCFCE7',
    iconColor: '#059669',
  },
  {
    id: '4',
    priority: 'LOW',
    priorityColor: '#10B981',
    priorityBg: '#ECFDF5',
    subject: 'DBMS',
    title: 'Joins in SQL',
    due: 'Due Oct 28',
    icon: 'file-document-edit-outline',
    iconBg: '#DCFCE7',
    iconColor: '#059669',
  },
];

export default function AssignmentsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Assignments</Text>
          <TouchableOpacity style={styles.filterButton}>
            <MaterialCommunityIcons name="tune-variant" size={24} color="#334155" />
          </TouchableOpacity>
        </View>

        {/* Date Selector */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.dateSelector}
        >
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
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Today Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>TODAY</Text>
          {TODAY_ASSIGNMENTS.map((item) => (
            <AssignmentCard key={item.id} item={item} />
          ))}
        </View>

        {/* Upcoming Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>UPCOMING</Text>
          {UPCOMING_ASSIGNMENTS.map((item) => (
            <AssignmentCard key={item.id} item={item} />
          ))}
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function AssignmentCard({ item }: { item: any }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.badgeContainer}>
          <View style={[styles.priorityBadge, { backgroundColor: item.priorityBg }]}>
            <Text style={[styles.priorityText, { color: item.priorityColor }]}>{item.priority}</Text>
          </View>
          <Text style={styles.subjectText}>{item.subject}</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={20} color="#CBD5E1" />
        </TouchableOpacity>
      </View>

      <View style={styles.cardBody}>
        <View style={[styles.iconBox, { backgroundColor: item.iconBg }]}>
          {item.icon.includes('-') ? (
             <MaterialCommunityIcons name={item.icon as any} size={24} color={item.iconColor} />
          ) : (
            <MaterialCommunityIcons name={item.icon as any} size={24} color={item.iconColor} />
          )}
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.assignmentTitle}>{item.title}</Text>
          <View style={styles.dueContainer}>
            <Ionicons 
              name={item.isDueToday ? "time-outline" : "calendar-outline"} 
              size={14} 
              color={item.isDueToday ? "#EF4444" : "#94A3B8"} 
            />
            <Text style={[styles.dueText, item.isDueToday && styles.dueTextRed]}>
              {item.due}
            </Text>
          </View>
        </View>
        <TouchableOpacity style={styles.checkbox}>
          <View style={styles.checkboxCircle} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 10,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateSelector: {
    paddingRight: 20,
    marginBottom: 32,
    gap: 12,
  },
  dateCard: {
    width: 64,
    height: 80,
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
    shadowRadius: 8,
    elevation: 4,
  },
  dayText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    marginBottom: 4,
  },
  dayTextActive: {
    color: '#DBEAFE',
  },
  dateText: {
    fontSize: 18,
    color: '#0F172A',
    fontWeight: '800',
  },
  dateTextActive: {
    color: '#FFFFFF',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: '800',
  },
  subjectText: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '600',
  },
  cardBody: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  infoContainer: {
    flex: 1,
  },
  assignmentTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  dueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dueText: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '600',
  },
  dueTextRed: {
    color: '#EF4444',
  },
  checkbox: {
    padding: 4,
  },
  checkboxCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
});
