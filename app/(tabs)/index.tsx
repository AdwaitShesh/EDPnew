import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Animated,
  Dimensions,
} from 'react-native';
import { Ionicons, MaterialIcons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

// --- Greeting Helper ---
function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

function getFormattedDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  });
}

// --- Data ---
const STATS = [
  { label: 'GPA', value: '3.82', icon: 'school-outline', color: '#4A9EFF', bg: '#EBF4FF' },
  { label: 'Credits', value: '68', icon: 'book-outline', color: '#10B981', bg: '#ECFDF5' },
  { label: 'Courses', value: '5', icon: 'layers-outline', color: '#F59E0B', bg: '#FFFBEB' },
  { label: 'Rank', value: '#12', icon: 'trophy-outline', color: '#8B5CF6', bg: '#F3EEFF' },
];

const UPCOMING_CLASSES = [
  {
    id: '1',
    subject: 'Data Structures',
    time: '09:00 – 10:30 AM',
    room: 'Room 301',
    professor: 'Dr. Smith',
    color: '#4A9EFF',
    icon: 'code-slash-outline',
  },
  {
    id: '2',
    subject: 'Linear Algebra',
    time: '11:00 – 12:30 PM',
    room: 'Room 205',
    professor: 'Prof. Chen',
    color: '#8B5CF6',
    icon: 'calculator-outline',
  },
  {
    id: '3',
    subject: 'Physics II',
    time: '02:00 – 03:30 PM',
    room: 'Lab 102',
    professor: 'Dr. Patel',
    color: '#10B981',
    icon: 'flask-outline',
  },
];

const RECENT_GRADES = [
  { subject: 'Operating Systems', grade: 'A', score: 92, color: '#10B981' },
  { subject: 'Calculus III', grade: 'A-', score: 88, color: '#4A9EFF' },
  { subject: 'English Comp', grade: 'B+', score: 85, color: '#F59E0B' },
];

const ASSIGNMENTS = [
  { title: 'DS Assignment 4', due: 'Tomorrow', status: 'pending', color: '#EF4444' },
  { title: 'Physics Lab Report', due: 'In 3 days', status: 'in-progress', color: '#F59E0B' },
  { title: 'Math Problem Set', due: 'In 5 days', status: 'not-started', color: '#6B7280' },
];

const QUICK_ACTIONS = [
  { label: 'Schedule', icon: 'calendar-outline', color: '#4A9EFF', bg: '#EBF4FF' },
  { label: 'Library', icon: 'library-outline', color: '#8B5CF6', bg: '#F3EEFF' },
  { label: 'Grades', icon: 'stats-chart-outline', color: '#10B981', bg: '#ECFDF5' },
  { label: 'Messages', icon: 'chatbubble-ellipses-outline', color: '#F59E0B', bg: '#FFFBEB' },
];

// --- Animated Stat Card ---
function StatCard({ item, index }: { item: typeof STATS[0]; index: number }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay: index * 100,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        delay: index * 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.statCard,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
      ]}
    >
      <View style={[styles.statIconBox, { backgroundColor: item.bg }]}>
        <Ionicons name={item.icon as any} size={20} color={item.color} />
      </View>
      <Text style={styles.statValue}>{item.value}</Text>
      <Text style={styles.statLabel}>{item.label}</Text>
    </Animated.View>
  );
}

// --- Main Component ---
export default function DashboardScreen() {
  const router = useRouter();
  const headerFade = useRef(new Animated.Value(0)).current;
  const headerSlide = useRef(new Animated.Value(-20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerFade, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(headerSlide, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F0F4F8" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <Animated.View
          style={[
            styles.header,
            { opacity: headerFade, transform: [{ translateY: headerSlide }] },
          ]}
        >
          <View style={{ flex: 1, paddingRight: 16 }}>
            <Text style={styles.greeting}>{getFormattedDate()}</Text>
            <Text style={styles.userName} numberOfLines={1}>{getGreeting()}, Apurva</Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity 
              style={styles.avatarButton}
              onPress={() => router.push('/profile')}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>AP</Text>
              </View>
              <View style={styles.statusDot} />
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* ── Search Bar ── */}
        <TouchableOpacity style={styles.searchBar} activeOpacity={0.7}>
          <Feather name="search" size={18} color="#9CA3AF" />
          <Text style={styles.searchPlaceholder}>Search courses, assignments…</Text>
        </TouchableOpacity>

        {/* ── Stats Row ── */}
        <View style={styles.statsRow}>
          {STATS.map((item, i) => (
            <StatCard key={item.label} item={item} index={i} />
          ))}
        </View>

        {/* ── Quick Actions ── */}
        <View style={styles.quickActionsRow}>
          {QUICK_ACTIONS.map((action) => (
            <TouchableOpacity key={action.label} style={styles.quickAction} activeOpacity={0.7}>
              <View style={[styles.quickActionIcon, { backgroundColor: action.bg }]}>
                <Ionicons name={action.icon as any} size={22} color={action.color} />
              </View>
              <Text style={styles.quickActionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Today's Classes ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Classes</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {UPCOMING_CLASSES.map((cls) => (
          <TouchableOpacity key={cls.id} style={styles.classCard} activeOpacity={0.8}>
            <View style={[styles.classAccent, { backgroundColor: cls.color }]} />
            <View style={[styles.classIconBox, { backgroundColor: cls.color + '18' }]}>
              <Ionicons name={cls.icon as any} size={22} color={cls.color} />
            </View>
            <View style={styles.classInfo}>
              <Text style={styles.classSubject}>{cls.subject}</Text>
              <Text style={styles.classMeta}>
                {cls.professor}  •  {cls.room}
              </Text>
            </View>
            <View style={styles.classTimeBox}>
              <Ionicons name="time-outline" size={14} color="#6B7280" />
              <Text style={styles.classTime}>{cls.time}</Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* ── Recent Grades ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Grades</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.gradesRow}>
          {RECENT_GRADES.map((g) => (
            <View key={g.subject} style={styles.gradeCard}>
              <View style={[styles.gradeBadge, { backgroundColor: g.color + '18' }]}>
                <Text style={[styles.gradeText, { color: g.color }]}>{g.grade}</Text>
              </View>
              <Text style={styles.gradeSubject} numberOfLines={1}>
                {g.subject}
              </Text>
              <Text style={styles.gradeScore}>{g.score}%</Text>
            </View>
          ))}
        </View>

        {/* ── Upcoming Assignments ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Assignments Due</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {ASSIGNMENTS.map((a, i) => (
          <TouchableOpacity key={i} style={styles.assignmentCard} activeOpacity={0.8}>
            <View
              style={[
                styles.assignmentDot,
                { backgroundColor: a.color },
              ]}
            />
            <View style={styles.assignmentInfo}>
              <Text style={styles.assignmentTitle}>{a.title}</Text>
              <Text style={styles.assignmentDue}>{a.due}</Text>
            </View>
            <View
              style={[
                styles.statusChip,
                {
                  backgroundColor:
                    a.status === 'pending'
                      ? '#FEF2F2'
                      : a.status === 'in-progress'
                      ? '#FFFBEB'
                      : '#F3F4F6',
                },
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  {
                    color:
                      a.status === 'pending'
                        ? '#EF4444'
                        : a.status === 'in-progress'
                        ? '#F59E0B'
                        : '#6B7280',
                  },
                ]}
              >
                {a.status === 'pending'
                  ? 'Pending'
                  : a.status === 'in-progress'
                  ? 'In Progress'
                  : 'Not Started'}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Bottom spacing */}
        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

// ───────── Styles ─────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 44,
    paddingBottom: 20,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  notifBadge: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    zIndex: 1,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  avatarButton: {
    position: 'relative',
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#7A9D82',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#008EEB',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  statusDot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#00D084',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  /* Search */
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 22,
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  searchPlaceholder: {
    fontSize: 14,
    color: '#9CA3AF',
  },

  /* Stats */
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  statLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
    fontWeight: '500',
  },

  /* Quick Actions */
  quickActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
    gap: 10,
  },
  quickAction: {
    flex: 1,
    alignItems: 'center',
  },
  quickActionIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  quickActionLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#374151',
  },

  /* Section */
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  seeAll: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A9EFF',
  },

  /* Class Cards */
  classCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  classAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
  },
  classIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  classInfo: {
    flex: 1,
  },
  classSubject: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 3,
  },
  classMeta: {
    fontSize: 12,
    color: '#6B7280',
  },
  classTimeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  classTime: {
    fontSize: 10,
    fontWeight: '600',
    color: '#6B7280',
  },

  /* Grades */
  gradesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 28,
  },
  gradeCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  gradeBadge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  gradeText: {
    fontSize: 18,
    fontWeight: '800',
  },
  gradeSubject: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
    marginBottom: 2,
  },
  gradeScore: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },

  /* Assignments */
  assignmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  assignmentDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 12,
  },
  assignmentInfo: {
    flex: 1,
  },
  assignmentTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  assignmentDue: {
    fontSize: 12,
    color: '#6B7280',
  },
  statusChip: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
});
