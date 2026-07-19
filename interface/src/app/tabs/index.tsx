/**
 * PAGE INDEX - TABLEAU DE BORD VENDEUR
 * Avec système de changement de mode via le bouton "Changer"
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
  StatusBar,
  Modal,
} from 'react-native';
import {
  BookOpen,
  Wallet,
  DollarSign,
  ShoppingBag,
  Plus,
  Camera,
  Bell,
  Settings,
  ReceiptText,
  Utensils,
  X,
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { HOVEYII_COLORS } from '@/constants/hoveyii-colors';
import { LoadingScreen } from '@/components';

const COLORS = HOVEYII_COLORS;

export default function HomeScreen() {
  const router = useRouter();
  const [sellerMode, setSellerMode] = useState<'ebook' | 'food'>('ebook');
  const [showModeModal, setShowModeModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simuler le chargement initial
    setTimeout(() => setLoading(false), 1500);
  }, []);

  if (loading) {
    return <LoadingScreen message="Chargement de votre espace..." />;
  }

  const handleModeChange = (mode: 'ebook' | 'food') => {
    setSellerMode(mode);
    setShowModeModal(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Espace Vendeur</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Camera color={COLORS.primary} size={24} strokeWidth={2} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Bell color={COLORS.primary} size={24} strokeWidth={2} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => router.push('/pages/profile')}
          >  
            <Settings color={COLORS.primary} size={24} strokeWidth={2} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Section Aperçu */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Aperçu</Text>
          
          <View style={styles.statsGrid}>
            <View style={[styles.statCard, { backgroundColor: '#B4C9D6' }]}>
              <View style={styles.statIconCircle}>
                {sellerMode === 'ebook' ? (
                  <BookOpen color={COLORS.textLight} size={32} strokeWidth={2} />
                ) : (
                  <Utensils color={COLORS.textLight} size={32} strokeWidth={2} />
                )}
              </View>
              <Text style={styles.statLabel}>
                {sellerMode === 'ebook' ? 'Produits\ndigitaux' : 'Produits\nalimentaires'}
              </Text>
              <Text style={styles.statValue}>0</Text>
            </View>

            <View style={[styles.statCard, { backgroundColor: '#D4A855' }]}>
              <View style={styles.statIconCircle}>
                <Wallet color={COLORS.textLight} size={32} strokeWidth={2} />
              </View>
              <Text style={styles.statLabel}>Solde</Text>
              <Text style={styles.statValue}>0 FCFA</Text>
            </View>

            <View style={[styles.statCard, { backgroundColor: '#8B7DC3' }]}>
              <View style={styles.statIconCircle}>
                <DollarSign color={COLORS.textLight} size={32} strokeWidth={2} />
              </View>
              <Text style={styles.statLabel}>Revenus</Text>
              <Text style={styles.statValue}>0 FCFA</Text>
            </View>

            <View style={[styles.statCard, { backgroundColor: '#478E8C' }]}>
              <View style={styles.statIconCircle}>
                <ShoppingBag color={COLORS.textLight} size={32} strokeWidth={2} />
              </View>
              <Text style={styles.statLabel}>
                {sellerMode === 'ebook' ? 'Ventes eBook' : 'Ventes totales'}
              </Text>
              <Text style={styles.statValue}>0</Text>
            </View>
          </View>
        </View>

        {/* Bouton Ajouter eBook ou Marketplace selon le mode */}
        {sellerMode === 'ebook' ? (
          <TouchableOpacity style={styles.addEbookButton} activeOpacity={0.8}>
            <View style={styles.addIconCircle}>
              <Plus color={COLORS.textLight} size={24} strokeWidth={2.5} />
            </View>
            <Text style={styles.addEbookText}>Ajouter un eBook agricole</Text>
          </TouchableOpacity>
        ) :
           
           (
                    <TouchableOpacity 
            style={styles.addEbookButton}
            onPress={() => router.push('/pages/wholesale-orders')}
            activeOpacity={0.9}>
            <View style={styles.addIconCircle}>
              <Plus color={COLORS.textLight} size={24} strokeWidth={2.5} />
            </View>
            <Text style={styles.addEbookText}>Approvisionnez-vous chez nous</Text>
                    </TouchableOpacity>  
        )}

        {/* Section Accès rapide */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Accès rapide</Text>
          
          <View style={styles.quickAccessGrid}>
            {/* Retirer des fonds */}
            <View style={styles.quickAccessCard}>
              <View style={styles.quickAccessIconCircle}>
                <DollarSign color={COLORS.primary} size={28} strokeWidth={2} />
              </View>
              <Text style={styles.quickAccessLabel}>Retirer des fonds</Text>
              <TouchableOpacity style={styles.quickAccessButton}>
                <Text style={styles.quickAccessButtonText}>Ouvrir</Text>
              </TouchableOpacity>
            </View>

            {/* Les transactions */}
            <View style={styles.quickAccessCard}>
              <View style={styles.quickAccessIconCircle}>
                <ReceiptText color={COLORS.primary} size={28} strokeWidth={2} />
              </View>
              <Text style={styles.quickAccessLabel}>Les transactions</Text>
              <TouchableOpacity style={styles.quickAccessButton}>
                <Text style={styles.quickAccessButtonText}>Ouvrir</Text>
              </TouchableOpacity>
            </View>

            {/* Mes produits - Adapté selon le mode */}
            <View style={styles.quickAccessCard}>
              <View style={styles.quickAccessIconCircle}>
                {sellerMode === 'ebook' ? (
                  <BookOpen color={COLORS.primary} size={28} strokeWidth={2} />
                ) : (
                  <Utensils color={COLORS.primary} size={28} strokeWidth={2} />
                )}
              </View>
              <Text style={styles.quickAccessLabel}>
                {sellerMode === 'ebook' ? 'Mes produits digitaux' : 'Mes produits alimentaires'}
              </Text>
              <TouchableOpacity style={styles.quickAccessButton}>
                <Text style={styles.quickAccessButtonText}>Ouvrir</Text>
              </TouchableOpacity>
            </View>

            {/* Carte dynamique selon le mode - avec bouton Changer */}
            <View style={[styles.quickAccessCard, styles.quickAccessCardPrimary]}>
              <View style={[styles.quickAccessIconCircle, { backgroundColor: COLORS.textLight }]}>
                {sellerMode === 'ebook' ? (
                  <BookOpen color={COLORS.primary} size={28} strokeWidth={2} />
                ) : (
                  <Utensils color={COLORS.primary} size={28} strokeWidth={2} />
                )}
              </View>
              <Text style={[styles.quickAccessLabel, { color: COLORS.textLight }]}>
                {sellerMode === 'ebook' ? 'Vendre des eBooks' : 'Vendre de la nourriture'}
              </Text>
              <TouchableOpacity 
                style={styles.quickAccessButtonPrimary}
                onPress={() => setShowModeModal(true)}
              >
                <Text style={styles.quickAccessButtonPrimaryText}>Changer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Section Mes produits - Adapté selon le mode */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {sellerMode === 'ebook' ? 'Mes produits digitaux' : 'Mes produits alimentaires'}
            </Text>
            <TouchableOpacity>
              <Text style={styles.seeAllLink}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>
              {sellerMode === 'ebook' 
                ? 'Aucun produit digital ajouté pour le moment.'
                : 'Aucun produit alimentaire ajouté pour le moment.'}
            </Text>
          </View>
        </View>

        {/* Section Ventes - Adapté selon le mode */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {sellerMode === 'ebook' ? 'Ventes de produits digitaux' : 'Ventes de produits alimentaires'}
          </Text>
          
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>
              {sellerMode === 'ebook'
                ? 'Aucune vente d\'eBook pour le moment.'
                : 'Aucune vente de produit alimentaire pour le moment.'}
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Image
            source={require('@/assets/images/icon.png')}
            style={styles.footerLogo}
            resizeMode="contain"
          />
          <Text style={styles.footerText}>Powered by HoveYii</Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Modale de changement de mode */}
      <Modal
        visible={showModeModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowModeModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Type de ventes</Text>
              <TouchableOpacity onPress={() => setShowModeModal(false)}>
                <X size={24} color={COLORS.textPrimary} strokeWidth={2} />
              </TouchableOpacity>
            </View>  

            <Text style={styles.modalQuestion}>Que voulez-vous vendre sur Hoveyii ?</Text>

            <TouchableOpacity
              style={[
                styles.modeOption,
                sellerMode === 'food' && styles.modeOptionActive
              ]}
              onPress={() => handleModeChange('food')}
            >
              <View style={styles.modeOptionIcon}>
                <Utensils size={28} color={COLORS.primary} strokeWidth={2} />
              </View>
              <View style={styles.modeOptionText}>
                <Text style={styles.modeOptionTitle}>Nourriture</Text>
                <Text style={styles.modeOptionDesc}>
                  Repas, produits alimentaires, restaurant, épicerie
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.modeOption,
                sellerMode === 'ebook' && styles.modeOptionActive
              ]}
              onPress={() => handleModeChange('ebook')}
            >
              <View style={styles.modeOptionIcon}>
                <BookOpen size={28} color={COLORS.primary} strokeWidth={2} />
              </View>
              <View style={styles.modeOptionText}>
                <Text style={styles.modeOptionTitle}>Produit digital</Text>
                <Text style={styles.modeOptionDesc}>
                  eBooks, guides agricoles, formations nutrition
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop:35,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.quinary,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 16,
  },
  iconButton: {
    padding: 4,
  },

  scrollView: {
    flex: 1,
  },

  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  seeAllLink: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  statCard: {
    width: '48%',
    borderRadius: 20,
    padding: 20,
    minHeight: 160,
    justifyContent: 'space-between',
  },
  statIconCircle: {
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    color: COLORS.textLight,
    fontWeight: '500',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textLight,
  },

  addEbookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: COLORS.background,
    borderWidth: 2,
    borderColor: COLORS.quaternary,
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  addIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addEbookText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  marketplaceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 20,
    gap: 16,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  marketplaceIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  marketplaceText: {
    flex: 1,
  },
  marketplaceTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textLight,
    marginBottom: 4,
  },
  marketplaceSubtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textLight,
    opacity: 0.9,
  },

  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickAccessCard: {
    width: '48%',
    backgroundColor: COLORS.quinary,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  quickAccessCardPrimary: {
    backgroundColor: COLORS.primary,
  },
  quickAccessIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickAccessLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
    minHeight: 36,
  },
  quickAccessButton: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
  },
  quickAccessButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  quickAccessButtonPrimary: {
    backgroundColor: COLORS.textLight,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
  },
  quickAccessButtonPrimaryText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },

  emptyCard: {
    backgroundColor: COLORS.quinary,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },

  footer: {
    alignItems: 'center',
    paddingVertical: 32,
    marginTop: 24,
  },
  footerLogo: {
    width: 100,
    height: 50,
    marginBottom: 8,
  },
  footerText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  modalQuestion: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
  modeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 20,
    borderRadius: 16,
    backgroundColor: COLORS.quinary,
    marginBottom: 12,
  },
  modeOptionActive: {
    backgroundColor: COLORS.primary,
  },
  modeOptionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modeOptionText: {
    flex: 1,
  },
  modeOptionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  modeOptionDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
});
