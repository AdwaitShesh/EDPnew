import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const STATS = [
  { label: 'GPA', value: '9.0' },
  { label: 'Credits', value: '85' },
  { label: 'Term', value: 'Spr 24' },
];

const PROGRESS = [
  { label: 'Year 1', value: 100 },
  { label: 'Year 2', value: 100 },
  { label: 'Year 3', value: 80 },
  { label: 'Year 4', value: 10 },
];

const SETTINGS = [
  { label: 'Personal Information', icon: 'person-outline', color: '#3B82F6', bg: '#EFF6FF' },
  { label: 'Transcript Request', icon: 'description', color: '#8B5CF6', bg: '#F5F3FF', isMaterial: true },
  { label: 'Financial Aid', icon: 'account-balance-wallet', color: '#10B981', bg: '#ECFDF5', isMaterial: true },
  { label: 'Notifications', icon: 'notifications-none', color: '#F59E0B', bg: '#FFFBEB', isMaterial: true },
  { label: 'Sign Out', icon: 'logout', color: '#EF4444', bg: '#FEF2F2', isMaterial: true, isRed: true },
];

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <TouchableOpacity 
            style={{ position: 'absolute', top: 0, left: 0, zIndex: 10 }}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={26} color="#0F172A" />
          </TouchableOpacity>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={60} color="#64748B" />
              <View style={styles.onlineDot} />
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Ionicons name="pencil" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>Apurva Pawar</Text>
          <View style={styles.idBadge}>
            <Text style={styles.idText}>ID: 2023-84921</Text>
          </View>
          <Text style={styles.majorText}>Computer Science Major • Class of 2025</Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {STATS.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
            </View>
          ))}
        </View>

        {/* Academic Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <View>
              <Text style={styles.progressTitle}>Academic Progress</Text>
              <Text style={styles.progressSubtitle}>Overall degree completion</Text>
            </View>
            <Text style={styles.progressPercentage}>78%</Text>
          </View>

          {PROGRESS.map((item, index) => (
            <View key={index} style={styles.progressRow}>
              <Text style={styles.yearLabel}>{item.label}</Text>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${item.value}%` }]} />
              </View>
            </View>
          ))}
        </View>

        {/* Account & Settings Section */}
        <Text style={styles.sectionTitle}>Account & Settings</Text>
        <View style={styles.settingsContainer}>
          {SETTINGS.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={[
                styles.settingsItem, 
                index === SETTINGS.length - 1 && styles.lastSettingsItem
              ]}
              onPress={() => {
                if (item.label === 'Sign Out') {
                  router.replace('/login');
                }
              }}
            >
              <View style={[styles.settingsIconBox, { backgroundColor: item.bg }]}>
                {item.isMaterial ? (
                  <MaterialIcons name={item.icon as any} size={22} color={item.color} />
                ) : (
                  <Ionicons name={item.icon as any} size={22} color={item.color} />
                )}
              </View>
              <Text style={[styles.settingsLabel, item.isRed && styles.redText]}>
                {item.label}
              </Text>
              <Ionicons name="chevron-forward" size={18} color="#CBD5E1" />
            </TouchableOpacity>
          ))}
        </View>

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
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 20,
    paddingBottom: 20,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E2E8F0',
    borderWidth: 4,
    borderColor: '#4A9EFF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  onlineDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#22C55E',
    borderWidth: 3,
    borderColor: '#F8FAFC',
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#F8FAFC',
  },
  userName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  idBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  idText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748B',
  },
  majorText: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  progressCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  progressTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4,
  },
  progressSubtitle: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  progressPercentage: {
    fontSize: 32,
    fontWeight: '800',
    color: '#3B82F6',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  yearLabel: {
    width: 60,
    fontSize: 14,
    fontWeight: '700',
    color: '#64748B',
  },
  progressBarBg: {
    flex: 1,
    height: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 16,
  },
  settingsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  lastSettingsItem: {
    borderBottomWidth: 0,
  },
  settingsIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  settingsLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#334155',
  },
  redText: {
    color: '#EF4444',
  },
});
