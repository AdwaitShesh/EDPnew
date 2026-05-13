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
  LinearGradient,
} from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const UPCOMING_EXAMS = [
  {
    id: '1',
    month: 'OCT',
    date: '12',
    title: 'Data Structures & Algorith...',
    time: '10:00 AM - 1:00 PM',
    room: 'Room 304',
    isFinal: true,
    accent: '#3B82F6',
  },
  {
    id: '2',
    month: 'OCT',
    date: '14',
    title: 'Database Management Sy...',
    time: '02:00 PM - 05:00 PM',
    room: 'Room 101',
    isFinal: false,
    accent: 'transparent',
  },
  {
    id: '3',
    month: 'OCT',
    date: '16',
    title: 'Software Engineering',
    time: '10:00 AM - 1:00 PM',
    room: 'Room 205',
    isFinal: false,
    accent: 'transparent',
  },
  {
    id: '4',
    month: 'OCT',
    date: '20',
    title: 'Computer Networks',
    time: '09:00 AM - 12:00 PM',
    room: 'Lab A',
    isFinal: false,
    accent: 'transparent',
  },
];

export default function ScheduleScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Internal Exams</Text>
        <TouchableOpacity>
          <Text style={styles.historyText}>History</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Next Up Section */}
        <View style={styles.sectionHeader}>
          <View style={styles.nextUpDot} />
          <Text style={styles.sectionTitle}>NEXT UP</Text>
        </View>

        {/* Countdown Card */}
        <View style={styles.countdownCard}>
          <View style={styles.cardHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.examTitle}>Data Structures & Algorithms</Text>
              <Text style={styles.professorText}>Room 304 • Prof. A. Williams</Text>
            </View>
            <View style={styles.codeIconBox}>
              <Ionicons name="code-slash" size={20} color="#FFFFFF" />
            </View>
          </View>

          <View style={styles.timerRow}>
            <View style={styles.timerBox}>
              <Text style={styles.timerValue}>02</Text>
              <Text style={styles.timerLabel}>DAYS</Text>
            </View>
            <View style={styles.timerBox}>
              <Text style={styles.timerValue}>14</Text>
              <Text style={styles.timerLabel}>HRS</Text>
            </View>
            <View style={styles.timerBox}>
              <Text style={styles.timerValue}>30</Text>
              <Text style={styles.timerLabel}>MINS</Text>
            </View>
            <View style={styles.timerBox}>
              <Text style={styles.timerValue}>45</Text>
              <Text style={styles.timerLabel}>SECS</Text>
            </View>
          </View>
        </View>

        {/* Upcoming Schedule Section */}
        <View style={styles.upcomingHeaderRow}>
          <Text style={styles.upcomingTitle}>Upcoming Schedule</Text>
          <View style={styles.examCountBadge}>
            <Text style={styles.examCountText}>4 Exams</Text>
          </View>
        </View>

        {/* Exam Cards */}
        {UPCOMING_EXAMS.map((exam) => (
          <View key={exam.id} style={[styles.examCard, exam.isFinal && styles.examCardActive]}>
            {exam.isFinal && <View style={styles.examAccent} />}
            <View style={styles.dateSection}>
              <Text style={styles.monthText}>{exam.month}</Text>
              <Text style={styles.dateText}>{exam.date}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoSection}>
              <Text style={styles.examName} numberOfLines={1}>{exam.title}</Text>
              <View style={styles.metaRow}>
                <Ionicons name="time-outline" size={16} color="#64748B" />
                <Text style={styles.metaText}>{exam.time}</Text>
              </View>
              <View style={styles.bottomRow}>
                <View style={styles.roomBadge}>
                   <MaterialCommunityIcons name="office-building-marker-outline" size={14} color="#64748B" />
                  <Text style={styles.roomText}>{exam.room}</Text>
                </View>
                {exam.isFinal && (
                  <View style={styles.finalBadge}>
                    <Text style={styles.finalBadgeText}>! Final</Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        ))}

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  historyText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#3B82F6',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  nextUpDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EF4444',
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 1,
  },
  countdownCard: {
    backgroundColor: '#3B82F6',
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 30,
  },
  examTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  professorText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '600',
  },
  codeIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timerBox: {
    width: (width - 120) / 4,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  timerValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  timerLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.7)',
  },
  upcomingHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  upcomingTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E293B',
  },
  examCountBadge: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  examCountText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3B82F6',
  },
  examCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 2,
    overflow: 'hidden',
  },
  examCardActive: {
    borderColor: '#DBEAFE',
  },
  examAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: '#3B82F6',
  },
  dateSection: {
    width: 60,
    alignItems: 'center',
  },
  monthText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#EF4444',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: '#F1F5F9',
    marginHorizontal: 16,
  },
  infoSection: {
    flex: 1,
  },
  examName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  metaText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  roomBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  roomText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  finalBadge: {
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  finalBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#EF4444',
  },
});
