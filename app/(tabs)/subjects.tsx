import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const STATS = [
  {
    label: 'GPA',
    value: '3.8',
    icon: 'school-outline',
    color: '#4A9EFF',
    bg: '#EBF4FF',
  },
  {
    label: 'Credits',
    value: '18',
    icon: 'clipboard-outline',
    color: '#A855F7',
    bg: '#F3E8FF',
  },
  {
    label: 'Completed',
    value: '5',
    icon: 'checkmark-circle-outline',
    color: '#10B981',
    bg: '#ECFDF5',
  },
];

const COURSES = [
  {
    id: '1',
    title: 'Data Structures',
    code: 'CS-101',
    progress: 45,
    icon: 'code-braces',
    iconColor: '#4A9EFF',
    iconBg: '#EBF4FF',
    progressColor: '#4A9EFF',
  },
  {
    id: '2',
    title: 'Computer Networks',
    code: 'CN-202',
    progress: 70,
    icon: 'calculator-variant',
    iconColor: '#0EA5E9',
    iconBg: '#E0F2FE',
    progressColor: '#0EA5E9',
  },
];

export default function SubjectsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>My Subjects</Text>
            <Text style={styles.headerSubtitle}>Spring Semester</Text>
            <Text style={styles.headerYear}>2024</Text>
          </View>
          <TouchableOpacity 
            style={styles.profileContainer}
            onPress={() => router.push('/profile')}
          >
            <View style={styles.profileCircle}>
              <Ionicons name="person" size={24} color="#64748B" />
            </View>
            <View style={styles.onlineDot} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Feather name="search" size={20} color="#94A3B8" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search subject or code..."
              placeholderTextColor="#94A3B8"
            />
            <TouchableOpacity>
              <MaterialCommunityIcons name="tune-variant" size={20} color="#94A3B8" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Row */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.statsRow}
        >
          {STATS.map((stat, index) => (
            <View key={index} style={[styles.statCard, { backgroundColor: stat.bg }]}>
              <View style={styles.statIconContainer}>
                <Ionicons name={stat.icon as any} size={20} color={stat.color} />
              </View>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <View style={styles.titleDot} />
            <Text style={styles.sectionTitle}>Engineering</Text>
          </View>
          <View style={styles.courseCountBadge}>
            <Text style={styles.courseCountText}>3 Courses</Text>
          </View>
        </View>

        {/* Course Cards */}
        {COURSES.map((course) => (
          <View key={course.id} style={styles.courseCard}>
            <View style={styles.courseHeader}>
              <View style={[styles.courseIconBox, { backgroundColor: course.iconBg }]}>
                <MaterialCommunityIcons name={course.icon as any} size={24} color={course.iconColor} />
              </View>
              <TouchableOpacity>
                <Ionicons name="ellipsis-vertical" size={20} color="#CBD5E1" />
              </TouchableOpacity>
            </View>

            <Text style={styles.courseTitle}>{course.title}</Text>
            <Text style={styles.courseCode}>{course.code}</Text>

            <View style={styles.progressSection}>
              <View style={styles.progressLabels}>
                <Text style={styles.progressText}>Progress</Text>
                <Text style={[styles.progressPercentage, { color: course.progressColor }]}>
                  {course.progress}%
                </Text>
              </View>
              <View style={styles.progressBarBg}>
                <View 
                  style={[
                    styles.progressBarFill, 
                    { width: `${course.progress}%`, backgroundColor: course.progressColor }
                  ]} 
                />
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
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
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1E293B',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 2,
  },
  headerYear: {
    fontSize: 16,
    color: '#64748B',
  },
  profileContainer: {
    position: 'relative',
  },
  profileCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E2E8F0',
    borderWidth: 3,
    borderColor: '#4A9EFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  onlineDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: '#F8FAFC',
  },
  searchContainer: {
    marginBottom: 24,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 54,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    color: '#1E293B',
  },
  statsRow: {
    paddingRight: 20,
    marginBottom: 28,
    gap: 12,
  },
  statCard: {
    width: 130,
    height: 150,
    borderRadius: 20,
    padding: 16,
    justifyContent: 'space-between',
  },
  statIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statLabel: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
    marginTop: 'auto',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E293B',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4A9EFF',
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
  },
  courseCountBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  courseCountText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
  },
  courseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  courseIconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  courseCode: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 20,
    fontWeight: '500',
  },
  progressSection: {
    marginTop: 10,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '600',
  },
  progressPercentage: {
    fontSize: 13,
    fontWeight: '700',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#F1F5F9',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
});
