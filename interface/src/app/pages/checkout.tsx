/**
 * PAGE DE PAIEMENT HOVEYII (FeexPay Workflow - Native Animated)
 * Design ultra-pro avec animations natives, sans dépendance externe.
 */

import { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Alert,
  StatusBar,
  Animated,
  Image,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  CreditCard,
  Smartphone,
  MapPin,
  User,
  Phone,
  Lock,
  Package,
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { HOVEYII_COLORS } from '@/constants/hoveyii-colors';
import { useCart } from '@/contexts/CartContext';
import { HoveyiiInput } from '@/components';

const COLORS = HOVEYII_COLORS;

type PaymentProvider = 'mtn' | 'moov' | 'celtiis' | 'wave' | 'orange' | 'card';

export default function CheckoutScreen() {
  const router = useRouter();
  const { cart, cartTotal, totalItems, clearCart } = useCart();

  // États du formulaire
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [selectedProvider, setSelectedProvider] = useState<PaymentProvider>('mtn');
  const [accountNumber, setAccountNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Animations natives
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(15)).current;
  const providerPanelHeight = useRef(new Animated.Value(0)).current;
  const providerPanelOpacity = useRef(new Animated.Value(0)).current;

  const deliveryFee = 2500; 
  const totalWithDelivery = cartTotal + deliveryFee;

  // Animation d'entrée globale
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Animation dynamique pour le champ de saisie du numéro (MTN/Moov/Celtiis/Wave/Orange)
  useEffect(() => {
    const isMobileMoney = selectedProvider !== 'card';
    Animated.parallel([
      Animated.timing(providerPanelHeight, {
        toValue: isMobileMoney ? 100 : 0,
        duration: 250,
        useNativeDriver: false, // Requis pour height
      }),
      Animated.timing(providerPanelOpacity, {
        toValue: isMobileMoney ? 1 : 0,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start();
  }, [selectedProvider]);

  const handlePayment = () => {
    if (!fullName || !phone || !city || !address) {
      Alert.alert('Champs requis', 'Veuillez remplir toutes les informations de livraison.');
      return;
    }

    if (selectedProvider !== 'card' && !accountNumber) {
      Alert.alert('Numéro manquant', 'Veuillez entrer votre numéro de facturation.');
      return;
    }

    // Activer le loading
    setIsProcessing(true);

    // Simuler un délai de traitement (1.5 secondes)
    setTimeout(() => {
      clearCart();
      router.push({
        pathname: '/pages/order-success',
        params: {
          total: totalWithDelivery,
          orderId: Date.now().toString(36).toUpperCase(),
        },
      });
    }, 1500);
  };

  // Liste complète des passerelles FeexPay avec codes couleurs exacts
  const providers = [
    { 
      id: 'mtn', 
      name: 'MTN MoMo', 
      textColor: '#000000', 
      label: 'Bénin / Région',
      logoUrl: 'https://i.pinimg.com/1200x/02/cb/c3/02cbc305b506ea1ffcd73028d59df80b.jpg' // Mets ton URL d'image MTN ici
    },
    { 
      id: 'moov', 
      name: 'Moov Money',  
      textColor: '#FFFFFF', 
      label: 'Bénin / Région',
      logoUrl: 'https://i.pinimg.com/736x/6c/2f/70/6c2f705b024c7468eb6b369020735d65.jpg' // Mets ton URL d'image Moov ici
    },
    { 
      id: 'celtiis', 
      name: 'Celtiis', 
      textColor: '#FFFFFF', 
      label: 'Bénin (SBIN)',
      logoUrl: 'https://i.pinimg.com/1200x/9a/c4/cf/9ac4cf14b6fe7edef6327e4e102ca056.jpg' // Mets ton URL d'image Celtiis ici
    },
    { 
      id: 'wave', 
      name: 'Wave', 
      textColor: '#FFFFFF', 
      label: 'Sénégal / CI',
      logoUrl: 'https://i.pinimg.com/736x/c7/6b/a7/c76ba778473ee3601f42a6ffe67df37c.jpg' // Mets ton URL d'image Wave ici
    },
    { 
      id: 'orange', 
      name: 'Orange Money', 
      textColor: '#FFFFFF', 
      label: 'Région',
      logoUrl: 'https://i.pinimg.com/736x/4d/d3/80/4dd3802f22d65fb052f3b97e5d8e4e3f.jpg' // Mets ton URL d'image Orange Money ici
    },
    { 
      id: 'card', 
      name: 'Visa / Mastercard', 
      textColor: '#FFFFFF', 
      label: 'International',
      logoUrl: 'https://i.pinimg.com/1200x/ff/4f/a8/ff4fa896413bc75118d520f44a3f0d70.jpg' // Mets ton URL d'image Visa/Mastercard ici
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        
        {/* Header Épuré */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
            <ArrowLeft size={20} color={COLORS.primary} strokeWidth={2.5} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: COLORS.primary }]}>Finalisation</Text>
          <View style={{ width: 40 }} />
        </View>

        <Animated.ScrollView 
          style={[styles.scrollView, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]} 
          showsVerticalScrollIndicator={false} 
          contentContainerStyle={styles.scrollContent}
        >
          
          {/* Récapitulatif Commande */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Package size={16} color={COLORS.secondary} strokeWidth={2.5} />
              <Text style={[styles.sectionTitle, { color: COLORS.primary }]}>
                Votre commande ({totalItems} article{totalItems > 1 ? 's' : ''})
              </Text>
            </View>

            <View style={[styles.summaryCard, { backgroundColor: COLORS.quinary }]}>
              {cart.slice(0, 3).map((item) => (
                <View key={item.product.id} style={styles.summaryItem}>
                  <Text style={styles.summaryItemName} numberOfLines={1}>
                    <Text style={{ fontWeight: '700', color: COLORS.primary }}>{item.quantity}x</Text> {item.product.name}
                  </Text>
                  <Text style={[styles.summaryItemPrice, { color: COLORS.primary }]}>
                    {(item.quantity * (item.quantity >= item.product.bulkMin ? item.product.bulkPrice : item.product.price)).toLocaleString()} F
                  </Text>
                </View>
              ))}
              {cart.length > 3 && (
                <Text style={styles.moreItems}>+ {cart.length - 3} autre(s) produit(s)</Text>
              )}
            </View>
          </View>

          {/* Informations de livraison */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <MapPin size={16} color={COLORS.secondary} strokeWidth={2.5} />
              <Text style={[styles.sectionTitle, { color: COLORS.primary }]}>Adresse de livraison</Text>
            </View>

            <View style={styles.formCard}>
              <HoveyiiInput
                label="Nom complet"
                value={fullName}
                onChangeText={setFullName}
                // icon={<User size={18} color={COLORS.secondary} strokeWidth={2} />}
              />
              
              <HoveyiiInput
                label="Numéro de téléphone WhatsApp"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                // icon={<Phone size={18} color={COLORS.secondary} strokeWidth={2} />}
              />
              
              <HoveyiiInput
                label="Ville"
                value={city}
                onChangeText={setCity}
                // icon={<MapPin size={18} color={COLORS.secondary} strokeWidth={2} />}
              />
              
              <HoveyiiInput
                label="Adresse complète"
                value={address}
                onChangeText={setAddress}
                multiline
                // icon={<MapPin size={18} color={COLORS.secondary} strokeWidth={2} />}
              />
            </View>
          </View>

          {/* Sélection Passerelle FeexPay */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Smartphone size={16} color={COLORS.secondary} strokeWidth={2.5} />
              <Text style={[styles.sectionTitle, { color: COLORS.primary }]}>Moyen de paiement (via FeexPay)</Text>
            </View>

            <View style={styles.providerGrid}>
              {providers.map((prov) => {
                const isSelected = selectedProvider === prov.id;
                return (
                  <TouchableOpacity
                    key={prov.id}
                    style={[
                      styles.providerCard,
                      isSelected && [styles.providerCardActive, { borderColor: COLORS.secondary }]
                    ]}
                    onPress={() => setSelectedProvider(prov.id as PaymentProvider)}
                    activeOpacity={0.8}
                  >
                    <View style={[styles.brandLogo, { backgroundColor: '' }]}>
                      {prov.logoUrl ? (
                        <Image 
                          source={{ uri: prov.logoUrl }} 
                          style={styles.brandLogoImage}
                          resizeMode="contain"
                        />
                      ) : prov.id === 'card' ? (
                        <CreditCard size={14} color="#FFF" />
                      ) : (
                        <Text style={[styles.brandLogoText, { color: prov.textColor }]}>
                          {prov.name.substring(0, 2).toUpperCase()}
                        </Text>
                      )}
                    </View>
                    <View style={styles.providerInfo}>
                      <Text style={styles.providerName}>{prov.name}</Text>
                      <Text style={styles.providerLabel}>{prov.label}</Text>
                    </View>
                    <View style={[styles.radioOuter, isSelected && { borderColor: COLORS.secondary }]}>
                      {isSelected && <View style={[styles.radioInner, { backgroundColor: COLORS.secondary }]} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Zone de saisie dynamique animée pour Mobile Money */}
            <Animated.View style={[styles.animatedInputContainer, { height: providerPanelHeight, opacity: providerPanelOpacity }]}>
              <HoveyiiInput
                label={`Numéro ${providers.find(p => p.id === selectedProvider)?.name || ''}`}
                value={accountNumber}
                onChangeText={setAccountNumber}
                keyboardType="phone-pad"
                // icon={<Phone size={18} color={COLORS.secondary} strokeWidth={2} />}
              />
            </Animated.View>
          </View>

          {/* Secure Banner */}
          <View style={[styles.securityBanner, { backgroundColor: '#F0FDF4' }]}>
            <Lock size={14} color={COLORS.secondary || '#10B981'} strokeWidth={2.5} />
            <Text style={[styles.securityText, { color: COLORS.secondary || '#10B981' }]}>
              Paiement sécurisé opéré par FeexPay
            </Text>
          </View>

        </Animated.ScrollView>

        {/* Footer Fixe de Facturation */}
        <View style={styles.footer}>
          <View style={styles.totalBreakdown}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Sous-total</Text>
              <Text style={styles.totalValue}>{cartTotal.toLocaleString()} F</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Frais de livraison</Text>
              <Text style={styles.totalValue}>{deliveryFee.toLocaleString()} F</Text>
            </View>
            <View style={styles.totalRowFinal}>
              <Text style={[styles.totalLabelFinal, { color: COLORS.primary }]}>Montant global</Text>
              <Text style={[styles.totalValueFinal, { color: COLORS.primary }]}>
                {totalWithDelivery.toLocaleString()} F
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.payButton, 
              { backgroundColor: COLORS.primary },
              isProcessing && { opacity: 0.7 }
            ]}
            onPress={handlePayment}
            activeOpacity={0.9}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <ActivityIndicator size="small" color="#FFF" />
                <Text style={styles.payButtonText}>Traitement en cours...</Text>
              </>
            ) : (
              <>
                <Lock size={16} color="#FFF" strokeWidth={2.5} />
                <Text style={styles.payButtonText}>Procéder au paiement</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  section: {
    marginTop: 22,
    paddingHorizontal: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  summaryCard: {
    borderRadius: 50,
    padding: 16,
    gap: 8,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryItemName: {
    fontSize: 13,
    color: '#4B5563',
    flex: 1,
    marginRight: 12,
  },
  summaryItemPrice: {
    fontSize: 13,
    fontWeight: '700',
  },
  moreItems: {
    fontSize: 12,
    color: '#9CA3AF',
    fontStyle: 'italic',
    marginTop: 2,
  },
  formCard: {
    gap: 10,
  },
  providerGrid: {
    gap: 10,
  },
  providerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 50,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  providerCardActive: {
    borderWidth: 1.5,
    backgroundColor: '#FAFAFA',
  },
  brandLogo: {
    width: 36,
    height: 36,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  brandLogoImage: {
    width: '80%',
    height: '80%',
  },
  brandLogoText: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  providerInfo: {
    flex: 1,
  },
  providerName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
  },
  providerLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 1,
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  animatedInputContainer: {
    overflow: 'hidden',
    marginTop: 12,
    justifyContent: 'center',
  },
  securityBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginHorizontal: 24,
    marginTop: 24,
    padding: 12,
    borderRadius: 50,
  },
  securityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: Platform.OS === 'ios' ? 30 : 20,
  },
  totalBreakdown: {
    gap: 6,
    marginBottom: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalRowFinal: {
    marginTop: 6,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  totalValue: {
    fontSize: 13,
    color: '#111827',
    fontWeight: '600',
  },
  totalLabelFinal: {
    fontSize: 15,
    fontWeight: '700',
  },
  totalValueFinal: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  payButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 50,
  },
  payButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFF',
  },
});