import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { APP_CONFIG } from '../constants/appConfig';

export default function CustomDrawerContent(props) {
  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out of Pokédex?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Logged Out', 'Session ended successfully.');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerScroll}>
        {/* Sleek Profile Header Card */}
        <View style={styles.headerCard}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>{APP_CONFIG.developer.initials}</Text>
            </View>
            <View style={styles.statusDot} />
          </View>

          <Text style={styles.developerName} numberOfLines={1}>
            {APP_CONFIG.developer.name}
          </Text>

          <Text style={styles.developerMajor} numberOfLines={1}>
            {APP_CONFIG.developer.shortMajor}
          </Text>

          <View style={styles.badgeRow}>
            <View style={styles.pillBadge}>
              <Ionicons name="school-outline" size={12} color="#38BDF8" style={{ marginRight: 4 }} />
              <Text style={styles.pillBadgeText}>{APP_CONFIG.developer.university}</Text>
            </View>
            <View style={styles.courseBadge}>
              <Text style={styles.courseBadgeText}>{APP_CONFIG.developer.course}</Text>
            </View>
          </View>
        </View>

        {/* Section Label */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>NAVIGATION</Text>
        </View>

        {/* Navigation Items */}
        <View style={styles.itemsContainer}>
          <DrawerItemList {...props} />
        </View>
      </DrawerContentScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerAppInfo}>
          <Ionicons name="layers-outline" size={16} color="#64748B" />
          <Text style={styles.footerAppName}>{APP_CONFIG.appName}</Text>
          <Text style={styles.footerVersion}>v{APP_CONFIG.version}</Text>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.85}>
          <Ionicons name="log-out-outline" size={18} color="#E11D48" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  drawerScroll: {
    paddingTop: 0,
  },
  headerCard: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 20,
    paddingTop: 54,
    paddingBottom: 20,
    borderBottomRightRadius: 24,
  },
  avatarWrapper: {
    position: 'relative',
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#1E6091',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#38BDF8',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    position: 'absolute',
    bottom: 2,
    right: 2,
    borderWidth: 2,
    borderColor: '#0F172A',
  },
  developerName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#F8FAFC',
    letterSpacing: 0.2,
  },
  developerMajor: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 3,
    fontWeight: '500',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
    flexWrap: 'wrap',
  },
  pillBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  pillBadgeText: {
    fontSize: 11,
    color: '#E2E8F0',
    fontWeight: '600',
  },
  courseBadge: {
    backgroundColor: '#38BDF8',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  courseBadgeText: {
    fontSize: 11,
    color: '#0F172A',
    fontWeight: '800',
  },
  sectionHeader: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 6,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 1.2,
  },
  itemsContainer: {
    paddingHorizontal: 10,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    backgroundColor: '#FAFAFA',
    gap: 12,
  },
  footerAppInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 4,
  },
  footerAppName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
  },
  footerVersion: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '600',
    marginLeft: 'auto',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#FFF1F2',
    borderWidth: 1,
    borderColor: '#FFE4E6',
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#E11D48',
  },
});
