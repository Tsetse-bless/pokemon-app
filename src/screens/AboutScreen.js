import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { APP_CONFIG } from '../constants/appConfig';

export default function AboutScreen() {
  const stackItems = ['React Native 0.81', 'Expo SDK 54', 'React Navigation', 'PokéAPI REST'];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Simple Developer Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{APP_CONFIG.developer.initials}</Text>
          </View>
          <Text style={styles.name}>{APP_CONFIG.developer.name}</Text>
          <Text style={styles.major}>{APP_CONFIG.developer.major}</Text>

          <View style={styles.tagRow}>
            <Text style={styles.tag}>{APP_CONFIG.developer.university}</Text>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.tagHighlight}>{APP_CONFIG.developer.course}</Text>
          </View>
        </View>

        {/* Project Info Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ABOUT PROJECT</Text>
          <Text style={styles.sectionText}>{APP_CONFIG.project.description}</Text>
        </View>

        {/* Tech Stack Chips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>TECH STACK</Text>
          <View style={styles.chipGrid}>
            {stackItems.map((item, index) => (
              <View key={index} style={styles.chip}>
                <Ionicons name="checkmark-circle" size={14} color="#4F46E5" />
                <Text style={styles.chipText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Primary Action Button */}
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => Linking.openURL(APP_CONFIG.project.apiDocUrl)}
          activeOpacity={0.85}
        >
          <Text style={styles.actionBtnText}>PokéAPI Documentation</Text>
          <Ionicons name="open-outline" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E0E7FF',
    elevation: 2,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  name: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
  },
  major: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
    textAlign: 'center',
    fontWeight: '500',
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  tag: {
    fontSize: 12,
    color: '#4338CA',
    fontWeight: '600',
  },
  dot: {
    fontSize: 12,
    color: '#818CF8',
  },
  tagHighlight: {
    fontSize: 12,
    color: '#4F46E5',
    fontWeight: '800',
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#4F46E5',
    letterSpacing: 1,
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 13,
    lineHeight: 21,
    color: '#334155',
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    gap: 6,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4F46E5',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
    marginTop: 6,
    elevation: 3,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});
