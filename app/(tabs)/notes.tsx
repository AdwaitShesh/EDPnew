import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ImageBackground,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';

const CATEGORIES = ['All', 'DSA', 'DBMS', 'DM', 'Python', 'Networking'];

const NOTES = [
  {
    id: '1',
    chapter: 'CHAPTER 1',
    title: 'Singly LL',
    description: 'a linear, dynamic data structure consisting of nodes where each node contains data',
    time: 'Yesterday',
    accent: '#8B5CF6',
  },
  {
    id: '2',
    chapter: 'CHAPTER 2',
    title: 'Doubly LL',
    description: 'data structure where each node contains a data field and two pointers (next and prev)',
    time: 'Oct 12',
    accent: '#F97316',
  },
];

export default function NotesScreen() {
  const [selectedCategory, setSelectedCategory] = useState('DSA');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Notes</Text>
          <TouchableOpacity style={styles.settingsButton}>
            <Ionicons name="settings-outline" size={24} color="#334155" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Feather name="search" size={20} color="#94A3B8" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search notes or subjects..."
              placeholderTextColor="#94A3B8"
            />
          </View>
        </View>

        {/* Category Chips */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.categoriesRow}
        >
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipSelected,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextSelected,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Note Card */}
        <TouchableOpacity activeOpacity={0.9}>
          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2132&auto=format&fit=crop' }}
            style={styles.featuredCard}
            imageStyle={{ borderRadius: 24 }}
          >
            <View style={styles.featuredOverlay}>
              <View style={styles.featuredHeader}>
                <View style={styles.featuredBadge}>
                  <Text style={styles.featuredBadgeText}>CS 101</Text>
                </View>
                <Text style={styles.featuredTime}>• 2h ago</Text>
              </View>
              <View>
                <Text style={styles.featuredTitle}>Ch. 4 Linked List</Text>
                <Text style={styles.featuredSubtitle}>Types of Linked List</Text>
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>

        {/* Notes List */}
        {NOTES.map((note) => (
          <View key={note.id} style={styles.noteCard}>
            <View style={[styles.noteAccent, { backgroundColor: note.accent }]} />
            <View style={styles.noteContent}>
              <View style={styles.noteHeader}>
                <Text style={[styles.chapterLabel, { color: note.accent }]}>{note.chapter}</Text>
                <TouchableOpacity>
                  <Ionicons name="ellipsis-horizontal" size={20} color="#CBD5E1" />
                </TouchableOpacity>
              </View>
              <Text style={styles.noteTitle}>{note.title}</Text>
              <Text style={styles.noteDescription}>{note.description}</Text>
              <View style={styles.noteFooter}>
                <Feather name="clock" size={14} color="#94A3B8" />
                <Text style={styles.noteTime}>{note.time}</Text>
              </View>
            </View>
          </View>
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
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
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
  },
  settingsButton: {
    padding: 4,
  },
  searchContainer: {
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#0F172A',
  },
  categoriesRow: {
    marginBottom: 24,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    minWidth: 70,
    alignItems: 'center',
  },
  categoryChipSelected: {
    backgroundColor: '#1E293B',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  categoryTextSelected: {
    color: '#FFFFFF',
  },
  featuredCard: {
    height: 200,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
  },
  featuredOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 24,
    padding: 20,
    justifyContent: 'space-between',
  },
  featuredHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featuredBadge: {
    backgroundColor: '#4A9EFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  featuredBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  featuredTime: {
    color: '#FFFFFF',
    fontSize: 12,
    marginLeft: 10,
    opacity: 0.9,
    fontWeight: '600',
  },
  featuredTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  featuredSubtitle: {
    color: '#FFFFFF',
    fontSize: 14,
    opacity: 0.9,
  },
  noteCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  noteAccent: {
    width: 6,
  },
  noteContent: {
    flex: 1,
    padding: 18,
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  chapterLabel: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  noteDescription: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
    marginBottom: 16,
  },
  noteFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F8FAFC',
    paddingTop: 12,
  },
  noteTime: {
    fontSize: 12,
    color: '#94A3B8',
    marginLeft: 6,
    fontWeight: '500',
  },
});
