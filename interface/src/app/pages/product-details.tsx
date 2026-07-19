/**
 * PAGE DÉTAILS PRODUIT (Premium UX & Hoveyii Brand Colors)
 * Image immersive avec effet parallaxe, carte prix épurée,
 * sélecteur de quantité moderne et structure micro-animations.
 */

import { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  Dimensions,
  Animated,
  Pressable,
  Platform,
  Modal,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Plus,
  Minus,
  ShoppingCart,
  TrendingDown,
  Package,
  Truck,
  Shield,
  Info,
  ImageOff,
  AlertTriangle,
  X,
  Check,
} from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { HOVEYII_COLORS } from '@/constants/hoveyii-colors';
import { useCart } from '@/contexts/CartContext';

const COLORS = HOVEYII_COLORS;
const { width } = Dimensions.get('window');
const HERO_IMAGE_HEIGHT = width * 0.95; 

function safeNumber(value: unknown, fallback = 0): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

type Tab = 'infos' | 'description';

export default function ProductDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const product = {
    id: params.id as string,
    name: (params.name as string) || 'Produit',
    category: (params.category as string) || '—',
    price: safeNumber(params.price),
    bulkPrice: safeNumber(params.bulkPrice),
    bulkMin: safeNumber(params.bulkMin, 1),
    unit: (params.unit as string) || 'unité',
    image: (params.image as string) || '',
    stock: safeNumber(params.stock),
  };

  const [quantity, setQuantity] = useState(1);
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [tab, setTab] = useState<Tab>('infos');
  const [showCart, setShowCart] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const { cart, addToCart: addToCartContext, updateQuantity: updateQty, getItemQuantity, cartTotal, totalItems } = useCart();

  const scrollY = useRef(new Animated.Value(0)).current;
  const addButtonScale = useRef(new Animated.Value(1)).current;

  const hasBulk = quantity >= product.bulkMin;
  const currentPrice = hasBulk ? product.bulkPrice : product.price;
  const totalPrice = currentPrice * quantity;
  const discountPct =
    product.price > 0 ? Math.round((1 - product.bulkPrice / product.price) * 100) : 0;
  const savedAmount = hasBulk ? (product.price - product.bulkPrice) * quantity : 0;

  const stockStatus = product.stock <= 0 ? 'out' : product.stock < 5 ? 'low' : 'ok';
  const stockConfig = {
    ok: { bg: '#E6F4EA', text: '#009331ff', label: 'En stock' },
    low: { bg: '#FEF7E0', text: '#B06000', label: 'Stock faible' },
    out: { bg: '#FCE8E6', text: '#C5221F', label: 'Rupture' },
  }[stockStatus];

  // Animation Parallaxe de l'image
  const imageScale = scrollY.interpolate({
    inputRange: [-HERO_IMAGE_HEIGHT, 0],
    outputRange: [2, 1],
    extrapolateLeft: 'extend',
    extrapolateRight: 'clamp',
  });

  const imageTranslateY = scrollY.interpolate({
    inputRange: [-HERO_IMAGE_HEIGHT, 0, HERO_IMAGE_HEIGHT],
    outputRange: [-HERO_IMAGE_HEIGHT / 2, 0, HERO_IMAGE_HEIGHT * 0.3],
    extrapolate: 'clamp',
  });

  // Animation Opacité Header au scroll
  const headerBgOpacity = scrollY.interpolate({
    inputRange: [0, HERO_IMAGE_HEIGHT - 100],
    outputRange: ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 1)'],
    extrapolate: 'clamp',
  });

  const headerIconBg = scrollY.interpolate({
    inputRange: [0, HERO_IMAGE_HEIGHT - 100],
    outputRange: ['rgba(0,0,0,0.3)', '#F3F4F6'],
    extrapolate: 'clamp',
  });

  const pressIn = () => {
    Animated.spring(addButtonScale, { toValue: 0.97, useNativeDriver: true, speed: 50 }).start();
  };
  const pressOut = () => {
    Animated.spring(addButtonScale, { toValue: 1, useNativeDriver: true, speed: 50 }).start();
  };

  const incrementQty = () => {
    if (quantity < product.stock) setQuantity(quantity + 1);
  };
  const decrementQty = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const addToCart = () => {
    setIsAddingToCart(true);
    
    setTimeout(() => {
      addToCartContext(product, quantity);
      setIsAddingToCart(false);
      router.back();
    }, 800);
  };

  const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      {/* Header Premium Flottant Dynamique */}
      <Animated.View style={[styles.headerOverlay, { backgroundColor: headerBgOpacity }]}>
        <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
          <AnimatedTouchableOpacity
            onPress={() => router.back()}
            style={[styles.headerButton, { backgroundColor: headerIconBg }]}
            activeOpacity={0.8}  
          >
            <ArrowLeft color={COLORS.primary} size={20} strokeWidth={2.5} />
          </AnimatedTouchableOpacity>
          <AnimatedTouchableOpacity
            style={[styles.headerButton, { backgroundColor: headerIconBg }]}
            activeOpacity={0.8}
            onPress={() => setShowCart(true)}
          >
            <ShoppingCart color={COLORS.primary} size={20} strokeWidth={2.5} />
            {totalItems > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{totalItems}</Text>
              </View>
            )}
          </AnimatedTouchableOpacity>
        </SafeAreaView>
      </Animated.View>

      <Animated.ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
      >
        {/* Container Image avec Parallaxe */}
        <Animated.View style={[styles.imageContainer, { transform: [{ translateY: imageTranslateY }, { scale: imageScale }] }]}>
          {product.image && !imageError ? (
            <>
              <Image
                source={{ uri: product.image }}
                style={styles.heroImage}
                resizeMode="cover"
                onLoadEnd={() => setImageLoading(false)}
                onError={() => {
                  setImageLoading(false);
                  setImageError(true);
                }}
              />
              {imageLoading && (
                <View style={styles.imageSkeleton}>
                  <Package color="#D1D5DB" size={40} strokeWidth={1.5} />
                </View>
              )}
            </>
          ) : (
            <View style={styles.imageSkeleton}>
              <ImageOff color="#9CA3AF" size={40} strokeWidth={1.5} />
              <Text style={styles.imageFallbackText}>Image indisponible</Text>
            </View>
          )}

          {hasBulk && (
            <View style={[styles.savingBadge, { backgroundColor: COLORS.secondary || '#10B981' }]}>
              <TrendingDown size={14} color="#FFF" strokeWidth={3} />
              <Text style={styles.savingText}>
                -{savedAmount.toLocaleString()} F économisés
              </Text>
            </View>
          )}
        </Animated.View>

        {/* Corps de la page */}
        <View style={styles.content}>
          <View style={styles.indicator} />
          
          {/* En-tête produit */}
          <View style={styles.productHeader}>
            <View style={styles.badgeRow}>
              <View style={[styles.categoryBadge, { backgroundColor: COLORS.quinary || '#F3F4F6' }]}>
                <Text style={[styles.categoryText, { color: COLORS.secondary || '#4B5563' }]}>{product.category}</Text>
              </View>
              <View style={[styles.stockBadge, { backgroundColor: stockConfig.bg }]}>
                {stockStatus !== 'ok' && (
                  <AlertTriangle size={12} color={stockConfig.text} strokeWidth={2.5} />
                )}
                <Text style={[styles.stockBadgeText, { color: stockConfig.text }]}>
                  {stockConfig.label}
                </Text>
              </View>
            </View>
            <Text style={[styles.productName, { color: COLORS.textPrimary }]}>{product.name}</Text>
          </View>  

          {/* Architecture Pricing Card */}
          <View style={[styles.mainPriceSection, { backgroundColor: COLORS.quinary || '#FAFAFA' }]}>
            <View>
              <Text style={styles.priceCardLabel}>Prix {hasBulk ? 'Grossiste' : 'Unitaire'}</Text>
              <View style={styles.priceRow}>
                <Text style={[styles.currentPrice, { color: COLORS.primary || '#111827' }]}>{currentPrice.toLocaleString()} F</Text>
                <Text style={styles.unit}>/{product.unit}</Text>
              </View>
              {hasBulk && (
                <Text style={styles.oldPrice}>{product.price.toLocaleString()} F au tarif normal</Text>
              )}
            </View>
            {!hasBulk && discountPct > 0 && (
              <View style={[styles.discountTag, { backgroundColor: COLORS.primary || '#111827' }]}>
                <Text style={styles.discountTagValue}>-{discountPct}%</Text>
                <Text style={styles.discountTagLabel}>dès {product.bulkMin} {product.unit}s</Text>
              </View>
            )}
          </View>

          {/* Alerte Achat en gros aux couleurs Hoveyii */}
          {!hasBulk && discountPct > 0 && (
            <View style={[styles.bulkInfoSection, { backgroundColor: COLORS.quinary || '#EFF6FF', borderColor: COLORS.secondary + '20' }]}>
              <Info color={COLORS.secondary || '#059669'} size={18} strokeWidth={2.5} />
              <Text style={[styles.bulkInfoTitle, { color: '#ff0000ff' }]}>
                Passez à <Text style={{ fontWeight: '700' }}>{product.bulkMin} unités</Text> pour débloquer le prix de gros à <Text style={{ fontWeight: '700' }}>{product.bulkPrice.toLocaleString()} F</Text>.
              </Text>
            </View>
          )}

          {/* Onglets */}
          <View style={styles.tabBar}>
            <TouchableOpacity
              style={[styles.tabButton, tab === 'infos' && [styles.tabButtonActive, { borderBottomColor: COLORS.primary || '#111827' }]]}
              onPress={() => setTab('infos')}
              activeOpacity={0.9}
            >
              <Text style={[styles.tabButtonText, tab === 'infos' && [styles.tabButtonTextActive, { color: COLORS.primary || '#111827' }]]}>
                Spécifications
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tabButton, tab === 'description' && [styles.tabButtonActive, { borderBottomColor: COLORS.primary || '#111827' }]]}
              onPress={() => setTab('description')}
              activeOpacity={0.9}
            >
              <Text style={[styles.tabButtonText, tab === 'description' && [styles.tabButtonTextActive, { color: COLORS.primary || '#111827' }]]}>
                Description
              </Text>
            </TouchableOpacity>
          </View>

          {tab === 'infos' ? (
            <View style={styles.infoGrid}>
              <View style={styles.infoCard}>
                <View style={[styles.infoIconWrapper, { backgroundColor: COLORS.quinary || '#F9FAFB' }]}>
                  <Package color={COLORS.secondary || COLORS.primary} size={18} strokeWidth={2} />
                </View>
                <Text style={styles.infoLabel}>Disponibilité</Text>
                <Text style={[styles.infoValue, { color: COLORS.primary || '#111827' }]}>{product.stock} {product.unit}(s)</Text>
              </View>

              <View style={styles.infoCard}>
                <View style={[styles.infoIconWrapper, { backgroundColor: COLORS.quinary || '#F9FAFB' }]}>
                  <TrendingDown color={COLORS.secondary || COLORS.primary} size={18} strokeWidth={2} />
                </View>
                <Text style={styles.infoLabel}>Seuil de gros</Text>
                <Text style={[styles.infoValue, { color: COLORS.primary || '#111827' }]}>A partir de {product.bulkMin}</Text>
              </View>

              <View style={styles.infoCard}>
                <View style={[styles.infoIconWrapper, { backgroundColor: COLORS.quinary || '#F9FAFB' }]}>
                  <Truck color={COLORS.secondary || COLORS.primary} size={18} strokeWidth={2} />
                </View>
                <Text style={styles.infoLabel}>Expédition</Text>
                <Text style={[styles.infoValue, { color: COLORS.primary || '#111827' }]}>Rapide (24h/48h)</Text>
              </View>

              <View style={styles.infoCard}>
                <View style={[styles.infoIconWrapper, { backgroundColor: COLORS.quinary || '#F9FAFB' }]}>
                  <Shield color={COLORS.secondary || COLORS.primary} size={18} strokeWidth={2} />
                </View>
                <Text style={styles.infoLabel}>Sécurité</Text>
                <Text style={[styles.infoValue, { color: COLORS.primary || '#111827' }]}>Qualité Certifiée</Text>
              </View>
            </View>
          ) : (
            <View style={styles.descriptionSection}>
              <Text style={styles.descriptionText}>
                {product.name} sélectionné selon les standards les plus stricts de notre charte Hoveyii. 
                Une traçabilité totale et un conditionnement optimal pour garantir une fraîcheur irréprochable. 
                Idéal pour les exigences des professionnels de la distribution et de la restauration.
              </Text>
            </View>
          )}

          <View style={{ height: 160 }} />
        </View>
      </Animated.ScrollView>

      {/* Footer Fixe - Action Sheet */}
      <View style={styles.footer}>
        <View style={styles.footerTopRow}>
          <View>
            <Text style={styles.totalLabel}>Total estimé</Text>
            <Text style={[styles.totalPrice, { color: COLORS.primary || '#111827' }]}>{totalPrice.toLocaleString()} F</Text>
          </View>

          {/* Sélecteur compact moderne "pilule" */}
          <View style={styles.quantityContainer}>
            <Pressable
              onPress={decrementQty}
              disabled={quantity === 1}
              style={[styles.qtyAction, quantity === 1 && styles.qtyDisabled]}
            >
              <Minus size={16} color={quantity === 1 ? '#9CA3AF' : COLORS.primary || '#111827'} strokeWidth={2.5} />
            </Pressable>
            <Text style={[styles.quantityValue, { color: COLORS.primary || '#111827' }]}>{quantity}</Text>
            <Pressable
              onPress={incrementQty}
              disabled={quantity === product.stock}
              style={[styles.qtyAction, quantity === product.stock && styles.qtyDisabled]}
            >
              <Plus size={16} color={quantity === product.stock ? '#9CA3AF' : COLORS.primary || '#111827'} strokeWidth={2.5} />
            </Pressable>
          </View>
        </View>

        <Animated.View style={{ transform: [{ scale: addButtonScale }] }}>
          <Pressable
            style={[
              styles.addButton, 
              { backgroundColor: COLORS.primary || '#111827' }, 
              stockStatus === 'out' && styles.addButtonDisabled,
              isAddingToCart && { opacity: 0.7 }
            ]}
            onPress={addToCart}
            onPressIn={pressIn}
            onPressOut={pressOut}
            disabled={stockStatus === 'out' || isAddingToCart}
          >
            {isAddingToCart ? (
              <>
                <ActivityIndicator size="small" color="#FFF" />
                <Text style={styles.addButtonText}>Ajout en cours...</Text>
              </>
            ) : (
              <>
                <ShoppingCart size={18} color="#FFF" strokeWidth={2.5} />
                <Text style={styles.addButtonText}>
                  {stockStatus === 'out' ? 'Rupture définitive' : 'Ajouter au panier'}
                </Text>
              </>
            )}
          </Pressable>
        </Animated.View>
      </View>

      {/* Cart Modal */}
      <Modal visible={showCart} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.cartModal}>
            <View style={styles.cartHeader}>
              <Text style={styles.cartTitle}>Mon panier ({totalItems})</Text>
              <TouchableOpacity onPress={() => setShowCart(false)}>
                <X size={22} color="#1A1A1A" strokeWidth={2.5} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.cartList} showsVerticalScrollIndicator={false}>
              {cart.map(item => {
                const hasBulk = item.quantity >= item.product.bulkMin;
                const price = hasBulk ? item.product.bulkPrice : item.product.price;
                const subtotal = price * item.quantity;

                return (
                  <View key={item.product.id} style={styles.cartItem}>
                    <Image source={{ uri: item.product.image }} style={styles.cartImg} />
                    <View style={styles.cartItemInfo}>
                      <Text style={styles.cartItemName}>{item.product.name}</Text>
                      <Text style={styles.cartItemPrice}>
                        {price.toLocaleString()} F × {item.quantity} = {subtotal.toLocaleString()} F
                      </Text>
                      {hasBulk && (
                        <View style={styles.bulkTag}>
                          <Check size={11} color={COLORS.tertiary || '#3B775D'} strokeWidth={3} />
                          <Text style={styles.bulkTagText}>Prix gros appliqué</Text>
                        </View>
                      )}
                    </View>
                    <View style={styles.cartQty}>
                      <TouchableOpacity style={styles.cartQtyBtn} onPress={() => updateQty(item.product.id, -1)}>
                        <Minus size={13} color={COLORS.secondary} strokeWidth={3} />
                      </TouchableOpacity>
                      <Text style={styles.cartQtyText}>{item.quantity}</Text>
                      <TouchableOpacity style={styles.cartQtyBtn} onPress={() => updateQty(item.product.id, 1)}>
                        <Plus size={13} color={COLORS.secondary} strokeWidth={3} />
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })}
              {cart.length === 0 && (
                <Text style={styles.emptyCart}>Ton panier est vide.</Text>
              )}
            </ScrollView>

            <View style={styles.cartFooter}>
              <View style={styles.totalRow}>
                <Text style={styles.totalRowLabel}>Total</Text>
                <Text style={styles.totalAmount}>{cartTotal.toLocaleString()} FCFA</Text>
              </View>
              <TouchableOpacity 
                style={[styles.checkoutBtn, { backgroundColor: COLORS.primary }]} 
                activeOpacity={0.9}
                onPress={() => {
                  console.log('Navigation vers checkout');
                  router.push('/pages/checkout');
                }}
              >
                <Text style={styles.checkoutText}>Commander maintenant</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'transparent',
  },
  headerSafeArea: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 2,
    paddingBottom: 12,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#FFC107',
    width: 18,
    height: 18,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#1A1A1A',
    fontSize: 10,
    fontWeight: '800',
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    width: '100%',
    height: HERO_IMAGE_HEIGHT,
    backgroundColor: '#F3F4F6',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  imageSkeleton: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  imageFallbackText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
    marginTop: 8,
  },
  savingBadge: {
    position: 'absolute',
    bottom: 35,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 50,
  },
  savingText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -30,
    paddingTop: 12,
    paddingHorizontal: 24,
  },
  indicator: {
    width: 40,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#E5E7EB',
    alignSelf: 'center',
    marginBottom: 20,
  },
  productHeader: {
    marginBottom: 24,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 50,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  stockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 50,
  },
  stockBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  productName: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  mainPriceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 50,
    padding: 12,
    marginBottom: 15,
  },
  priceCardLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  currentPrice: {
    fontSize: 26,
    fontWeight: '800',
  },
  unit: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  oldPrice: {
    fontSize: 12,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    marginTop: 2,
  },
  discountTag: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 50,
    alignItems: 'center',
  },
  discountTagValue: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '800',
  },
  discountTagLabel: {
    color: '#E5E7EB',
    fontSize: 9,
    fontWeight: '600',
  },
  bulkInfoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
    padding: 14,
    borderRadius: 50,
    gap: 10,
    marginBottom: 24,
  },
  bulkInfoTitle: {
    fontSize: 13,
    flex: 1,
    lineHeight: 18,
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    marginBottom: 20,
    gap: 24,
  },
  tabButton: {
    paddingBottom: 12,
    position: 'relative',
  },
  tabButtonActive: {
    borderBottomWidth: 2,
  },
  tabButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  tabButtonTextActive: {
    fontWeight: '700',
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  infoCard: {
    width: (width - 48 - 12) / 2,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    padding: 16,
    borderRadius: 35,
    gap: 4,
  },
  infoIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  descriptionSection: {
    paddingVertical: 4,
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#4B5563',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingHorizontal: 24,
    paddingTop: 6,
    paddingBottom: 20,
  },
  footerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: '900',
    marginTop: 2,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 50,
    padding: 4,
  },
  qtyAction: {
    width: 36,
    height: 36,
    borderRadius: 50,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2 },
      android: { elevation: 1 },
    }),
  },
  qtyDisabled: {
    backgroundColor: 'transparent',
    elevation: 0,
    shadowOpacity: 0,
  },
  quantityValue: {
    fontSize: 15,
    fontWeight: '700',
    paddingHorizontal: 16,
    textAlign: 'center',
    minWidth: 45,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 50,
  },
  addButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  addButtonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  cartModal: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
  },
  cartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF1F2',
  },
  cartTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  cartList: {
    maxHeight: 400,
  },
  emptyCart: {
    textAlign: 'center',
    color: '#9CA3AF',
    padding: 30,
    fontSize: 14,
  },
  cartItem: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  cartImg: {
    width: 64,
    height: 64,
    borderRadius: 50,
    backgroundColor: '#F3F4F6',
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  cartItemPrice: {
    fontSize: 12.5,
    color: '#6B7280',
    marginBottom: 6,
  },
  bulkTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  bulkTagText: {
    fontSize: 11,
    color: '#3B775D',
    fontWeight: '700',
  },
  cartQty: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECF5F5',
    borderRadius: 50,
    padding: 4,
    gap: 6,
  },
  cartQtyBtn: {
    width: 24,
    height: 24,
    borderRadius: 50,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartQtyText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1A1A1A',
    minWidth: 16,
    textAlign: 'center',
  },
  cartFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#EEF1F2',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  totalRowLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#6B7280',
  },
  totalAmount: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  checkoutBtn: {
    paddingVertical: 15,  
    borderRadius: 50,
    alignItems: 'center',
  },
  checkoutText: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#FFF',
  },
});