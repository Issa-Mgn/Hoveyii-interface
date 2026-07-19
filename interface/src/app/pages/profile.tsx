/**
 * PAGE PROFIL - INFORMATIONS DU VENDEUR
 * Permet au vendeur de gérer son compte
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {
  ChevronLeft,
  User,
  Settings,
  Lock,
  Shield,
  Phone,
  RefreshCw,
  LogOut,
  Flag,
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { HOVEYII_COLORS } from '@/constants/hoveyii-colors';

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* En-tête */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft color={HOVEYII_COLORS.textPrimary} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profil</Text>
        <TouchableOpacity style={styles.languageButton}>
          <Flag color={HOVEYII_COLORS.textPrimary} size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Carte utilisateur */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>IM</Text>
            </View>
          </View>
          <Text style={styles.userName}>Issa MIGAN</Text>
          <Text style={styles.userRole}>Session Fournisseur</Text>

          {/* Options de profil */}
          <View style={styles.menuContainer}>
            <TouchableOpacity style={styles.menuItem}>
              <User color={HOVEYII_COLORS.textPrimary} size={20} />
              <Text style={styles.menuItemText}>Informations personnelles</Text>
              <ChevronLeft color={HOVEYII_COLORS.textSecondary} size={20} style={styles.chevronRight} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Settings color={HOVEYII_COLORS.textPrimary} size={20} />
              <Text style={styles.menuItemText}>Paramètres</Text>
              <ChevronLeft color={HOVEYII_COLORS.textSecondary} size={20} style={styles.chevronRight} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Lock color={HOVEYII_COLORS.textPrimary} size={20} />
              <Text style={styles.menuItemText}>Confidentialité</Text>
              <ChevronLeft color={HOVEYII_COLORS.textSecondary} size={20} style={styles.chevronRight} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Shield color={HOVEYII_COLORS.textPrimary} size={20} />
              <Text style={styles.menuItemText}>Termes et conditions</Text>
              <ChevronLeft color={HOVEYII_COLORS.textSecondary} size={20} style={styles.chevronRight} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Phone color={HOVEYII_COLORS.textPrimary} size={20} />
              <Text style={styles.menuItemText}>Contacter le support</Text>
              <ChevronLeft color={HOVEYII_COLORS.textSecondary} size={20} style={styles.chevronRight} />
            </TouchableOpacity>
          </View>

          {/* Boutons d'action */}
          <TouchableOpacity style={styles.changeProfileButton}>
            <RefreshCw color={HOVEYII_COLORS.textLight} size={20} />
            <Text style={styles.changeProfileText}>Changer de profil</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.logoutButton}>
            <LogOut color={HOVEYII_COLORS.textLight} size={20} />
            <Text style={styles.logoutText}>Déconnexion</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: HOVEYII_COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: HOVEYII_COLORS.quinary,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: HOVEYII_COLORS.textPrimary,
  },
  languageButton: {
    padding: 8,
  },
  scrollContent: {
    flex: 1,
  },
  userCard: {
    backgroundColor: HOVEYII_COLORS.quaternary,
    margin: 20,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: HOVEYII_COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: HOVEYII_COLORS.primary,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '700',
    color: HOVEYII_COLORS.primary,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: HOVEYII_COLORS.textPrimary,
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    color: HOVEYII_COLORS.textSecondary,
    marginBottom: 32,
  },
  menuContainer: {
    width: '100%',
    gap: 8,
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: HOVEYII_COLORS.background,
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  menuItemText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: HOVEYII_COLORS.textPrimary,
  },
  chevronRight: {
    transform: [{ rotate: '180deg' }],
  },
  changeProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: HOVEYII_COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginBottom: 12,
    width: '100%',
    gap: 8,
  },
  changeProfileText: {
    fontSize: 16,
    fontWeight: '700',
    color: HOVEYII_COLORS.textLight,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E63946',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    width: '100%',
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '700',
    color: HOVEYII_COLORS.textLight,
  },
});
