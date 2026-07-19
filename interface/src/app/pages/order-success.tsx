/**
 * PAGE SUCCÈS DE COMMANDE - HOVEYII
 * Design minimaliste moderne avec animation centrée sur 100% de sa zone.
 */

import { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Home, CheckCircle2 } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { HOVEYII_COLORS } from '@/constants/hoveyii-colors';

const COLORS = HOVEYII_COLORS;

export default function OrderSuccessScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  const total = params.total ? String(params.total) : '0';
  const orderId = params.orderId ? String(params.orderId) : Math.random().toString(36).substr(2, 9).toUpperCase();

  // Animations natives fidèles
  const cardSlideAnim = useRef(new Animated.Value(0)).current;
  const postSlideAnim = useRef(new Animated.Value(0)).current;
  const dollarFadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      startAnimation();
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const startAnimation = () => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(cardSlideAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(postSlideAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(dollarFadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const cardTranslateY = cardSlideAnim.interpolate({
    inputRange: [0, 0.5, 0.6, 1],
    outputRange: [0, -70, -70, -8],
  });

  const cardRotate = cardSlideAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['0deg', '90deg', '90deg'],
  });

  const postTranslateY = postSlideAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, -70],
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
        
        <View style={styles.content}>
          
          {/* Section Statut & Icone de Validation */}
          <View style={styles.statusHeader}>
            {/* <View style={[styles.iconBadge, { backgroundColor: '#F0FDF4' }]}>
              <CheckCircle2 size={40} color={COLORS.secondary || '#10B981'} strokeWidth={2} />
            </View> */}
            <Text style={[styles.mainTitle, { color: COLORS.primary }]}>Paiement validé  <CheckCircle2 size={25} color={COLORS.secondary || '#10B981'} strokeWidth={1} /></Text>
            <Text style={styles.mainSubtitle}>Votre paiement a été effectué avec succès.Vous recevrez un message de confirmation dans un instant.</Text>
          </View>

          {/* Zone d'animation épurée sur 100% de la largeur du bloc */}
          <View style={styles.animationWrapper}>
            <View style={styles.animationContainer}>
              {/* Le module d'animation occupe désormais tout l'espace de manière centrée */}
              <View style={styles.centerStage}>
                
                {/* .card */}
                <Animated.View
                  style={[
                    styles.card,
                    {
                      transform: [
                        { translateY: cardTranslateY },
                        { rotate: cardRotate },
                      ],
                    },
                  ]}
                >
                  <View style={styles.cardLine} />
                  <View style={styles.buttonsContainer}>
                    <View style={styles.cardButtonElement} />
                    <View style={styles.cardButtonElement} />
                    <View style={styles.cardButtonElement} />
                  </View>
                </Animated.View>

                {/* .post */}
                <Animated.View
                  style={[
                    styles.post,
                    {
                      transform: [{ translateY: postTranslateY }],
                    },
                  ]}
                >
                  <View style={styles.postLineBefore} />
                  <View style={styles.postLine} />
                  
                  <View style={styles.screen}>
                    <Animated.Text
                      style={[
                        styles.dollar,
                        {
                          opacity: dollarFadeAnim,
                          transform: [
                            {
                              translateY: dollarFadeAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [-5, 0],
                              }),
                            },
                          ],
                        },
                      ]}
                    >
                      $
                    </Animated.Text>
                  </View>

                  <View style={styles.numbersGrid}>
                    <View style={styles.numbersColumn}>
                      <View style={styles.numberDot} />
                      <View style={styles.numberDot} />
                      <View style={styles.numberDot} />
                    </View>
                    <View style={styles.numbersColumn}>
                      <View style={[styles.numberDot, { backgroundColor: '#aaa9ab' }]} />
                      <View style={[styles.numberDot, { backgroundColor: '#aaa9ab' }]} />
                      <View style={[styles.numberDot, { backgroundColor: '#aaa9ab' }]} />
                    </View>
                  </View>
                </Animated.View>

              </View>
            </View>
          </View>

          {/* Fiche récapitative type reçu haut de gamme */}
          <View style={[styles.receiptCard, { backgroundColor: COLORS.quinary || '#FAFAFA' }]}>
            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Référence</Text>
              <Text style={[styles.receiptValue, { color: COLORS.primary }]}>#{orderId}</Text>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Méthode de règlement</Text>
              <Text style={[styles.receiptValue, { color: COLORS.primary }]}>Mobile Money</Text>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Montant débité</Text>
              <Text style={[styles.receiptPrice, { color: COLORS.secondary || '#10B981' }]}>
                {parseInt(total).toLocaleString()} F CFA
              </Text>
            </View>
          </View>

        </View>

        {/* Bouton de pied de page fixe */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: COLORS.primary }]}
            onPress={() => router.push('/pages/wholesale-orders')}
            activeOpacity={0.9}
          >
            <Text style={styles.actionButtonText}>Retourner à la boutique</Text>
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
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 40,
  },
  statusHeader: {
    alignItems: 'center',
    textAlign: 'center',
    gap: 12,
  },
  iconBadge: {
    padding: 16,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  mainSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 16,
    fontWeight: '500',
  },
  
  // SECTION ANIMATION AJUSTÉE 100% LARGEUR ZONALE
  animationWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  animationContainer: {
    width: 140, 
    height: 120,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerStage: {
    backgroundColor: COLORS.background,
    width: 130,
    height: 120,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  card: {
    width: 70,
    height: 46,
    backgroundColor: '#c7ffbc',
    borderRadius: 6,
    position: 'absolute',
    zIndex: 10,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(77, 200, 143, 0.72)',
        shadowOffset: { width: 9, height: 9 },
        shadowOpacity: 1,
        shadowRadius: 9,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  cardLine: {
    width: 65,
    height: 13,
    backgroundColor: '#80ea69',
    borderRadius: 2,
    marginTop: 7,
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 2,
    marginTop: 6,
    marginLeft: -24,
    transform: [{ rotate: '90deg' }],
  },
  cardButtonElement: {
    width: 8,
    height: 8,
    backgroundColor: '#379e1f',
    borderRadius: 4,
  },
  post: {
    width: 63,
    height: 75,
    backgroundColor: '#dddde0',
    position: 'absolute',
    zIndex: 11,
    top: 120,
    borderRadius: 6,
    overflow: 'hidden',
  },
  postLineBefore: {
    width: 47,
    height: 9,
    backgroundColor: '#757375',
    alignSelf: 'center',
  },
  postLine: {
    width: 47,
    height: 9,
    backgroundColor: '#545354',
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    alignSelf: 'center',
  },
  screen: {
    width: 47,
    height: 23,
    backgroundColor: '#ffffff',
    position: 'absolute',
    top: 22,
    right: 8,
    borderRadius: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dollar: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4b953b',
    textAlign: 'center',
  },
  numbersGrid: {
    position: 'absolute',
    left: 25,
    top: 52,
    gap: 4,
  },
  numbersColumn: {
    flexDirection: 'row',
    gap: 6,
  },
  numberDot: {
    width: 12,
    height: 4,
    backgroundColor: '#838183',
    borderRadius: 1,
  },
  
  // FICHE DE DÉTAILS MODERNE STYLE REÇU PREMIUM
  receiptCard: {
    width: '100%',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  receiptLabel: {
    fontSize: 13,
    color: '#9CA3AF',
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  receiptValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  receiptPrice: {
    fontSize: 18,
    fontWeight: '800',
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 16,
  },
  
  // FIXATION DU PIED DE PAGE
  footer: {
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === 'ios' ? 20 : 15,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 50,
    width: '100%',
  },
  actionButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFF',
  },
});