/**
 * MARKETPLACE HOVEYII - APPROVISIONNEMENT EN GROS
 * Redesign pro/moderne — palette 100% dérivée de HOVEYII_COLORS
 */

import { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  Image,
  StatusBar,
  Dimensions,
} from 'react-native';
import { ArrowLeft, ShoppingCart, Plus, Minus, X, Check, TrendingDown } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { HOVEYII_COLORS } from '@/constants/hoveyii-colors';
import AnimatedSearch from '@/components/animated-search';
import { LoadingScreen } from '@/components';
import { useCart } from '@/contexts/CartContext';

const COLORS = HOVEYII_COLORS;
const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 16 * 2 - 12) / 2;

const PRODUCTS = [
  { id: '1', name: 'Poulet fermier', category: 'Élevage', price: 4000, bulkPrice: 3200, bulkMin: 30, unit: 'pièce',
    image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400', stock: 150 },
  { id: '2', name: 'Tomates fraîches', category: 'Légumes', price: 1500, bulkPrice: 1200, bulkMin: 50, unit: 'kg',
    image: 'https://plus.unsplash.com/premium_photo-1661811820259-2575b82101bf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dG9tYXRlc3xlbnwwfHwwfHx8MA%3D%3D', stock: 200 },
  { id: '3', name: 'Oignons rouges', category: 'Légumes', price: 1800, bulkPrice: 1500, bulkMin: 40, unit: 'kg',
    image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400', stock: 180 },
  { id: '4', name: 'Maïs en grains', category: 'Céréales', price: 12000, bulkPrice: 10000, bulkMin: 20, unit: 'sac 50kg',
    image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=400', stock: 80 },
  { id: '5', name: 'Manioc frais', category: 'Tubercules', price: 8000, bulkPrice: 6800, bulkMin: 15, unit: 'sac 25kg',
    image: 'https://plus.unsplash.com/premium_photo-1725467479101-556af13a7220?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWFuaW9jfGVufDB8fDB8fHww', stock: 100 },
  { id: '6', name: 'Œufs fermiers', category: 'Élevage', price: 2500, bulkPrice: 2000, bulkMin: 100, unit: '30 pièces',
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400', stock: 500 },
  { id: '7', name: 'Riz local', category: 'Céréales', price: 15000, bulkPrice: 13000, bulkMin: 10, unit: 'sac 50kg',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400', stock: 120 },
  { id: '8', name: 'Ignames fraîches', category: 'Tubercules', price: 2500, bulkPrice: 2000, bulkMin: 30, unit: 'kg',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400', stock: 150 },
  { id: '9', name: 'Poivrons verts', category: 'Légumes', price: 2000, bulkPrice: 1600, bulkMin: 35, unit: 'kg',
    image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400', stock: 90 },
  { id: '10', name: 'Chèvre vivante', category: 'Élevage', price: 25000, bulkPrice: 22000, bulkMin: 10, unit: 'pièce',
    image: 'https://images.unsplash.com/photo-1533318087102-b3ad366ed041?w=400', stock: 45 },
  { id: '11', name: 'Haricots secs', category: 'Céréales', price: 3500, bulkPrice: 3000, bulkMin: 40, unit: 'sac 25kg',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400', stock: 200 },
  { id: '12', name: 'Carottes bio', category: 'Légumes', price: 1200, bulkPrice: 1000, bulkMin: 50, unit: 'kg',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400', stock: 175 },
  { id: '13', name: 'Lait de vache', category: 'Élevage', price: 1500, bulkPrice: 1200, bulkMin: 50, unit: 'litre',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400', stock: 300 },
  { id: '14', name: 'Patates douces', category: 'Tubercules', price: 1800, bulkPrice: 1500, bulkMin: 40, unit: 'kg',
    image: 'https://images.unsplash.com/photo-1618598948214-b0e1cf854223?w=400', stock: 160 },
  { id: '15', name: 'Arachides décortiquées', category: 'Céréales', price: 4000, bulkPrice: 3500, bulkMin: 25, unit: 'sac 25kg',
    image: 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=400', stock: 95 },
  { id: '16', name: 'Concombres frais', category: 'Légumes', price: 1000, bulkPrice: 800, bulkMin: 60, unit: 'kg',
    image: 'https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=400', stock: 140 },
  { id: '17', name: 'Canard fermier', category: 'Élevage', price: 5000, bulkPrice: 4200, bulkMin: 25, unit: 'pièce',
    image: 'https://images.unsplash.com/photo-1551188212-c7e37ca48829?w=400', stock: 70 },
  { id: '18', name: 'Piment rouge', category: 'Légumes', price: 3000, bulkPrice: 2500, bulkMin: 30, unit: 'kg',
    image: 'https://images.unsplash.com/photo-1583454155184-870a1f63d98f?w=400', stock: 110 },
  { id: '19', name: 'Sorgho en grains', category: 'Céréales', price: 10000, bulkPrice: 8500, bulkMin: 15, unit: 'sac 50kg',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400', stock: 65 },
  { id: '20', name: 'Aubergines locales', category: 'Légumes', price: 1400, bulkPrice: 1100, bulkMin: 45, unit: 'kg',
    image: 'https://images.unsplash.com/photo-1659261200833-ec8761558af7?w=400', stock: 125 },
];

const CATEGORIES = ['Tous', 'Légumes', 'Élevage', 'Céréales', 'Tubercules'];

interface CartItem {
  product: typeof PRODUCTS[0];
  quantity: number;
}

export default function WholesaleOrdersScreen() {
  const router = useRouter();
  const [category, setCategory] = useState('Tous');
  const [showCart, setShowCart] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [loading, setLoading] = useState(true);

  const { cart, addToCart: addToCartContext, updateQuantity, getItemQuantity, cartTotal, totalItems } = useCart();

  useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
  }, []);

  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchCat = category === 'Tous' || p.category === category;
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [category, searchQuery]);

  const addToCart = (product: typeof PRODUCTS[0]) => {
    addToCartContext(product, 1);
  };

  const updateQty = (productId: string, delta: number) => {
    updateQuantity(productId, delta);
  };

  const getItemQty = (productId: string) => getItemQuantity(productId);

  if (loading) {
    return <LoadingScreen message="Chargement..." />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.secondary} />

      {/* Header avec sous-titre contextualisé */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/tabs')} style={styles.backButton}>
          <ArrowLeft color={COLORS.primary} size={22} strokeWidth={1.5} />
        </TouchableOpacity>  
        {!searchFocused && (
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Approvisionnement</Text>
          </View>
        )}
        <View style={[styles.searchWrapper, searchFocused && styles.searchWrapperExpanded]}>
          <AnimatedSearch 
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Rechercher..."
            onFocusChange={setSearchFocused}
          />
        </View>
      </View>      

      {/* Categories - largeur au contenu, plus de rectangles vides fantômes */}
      <View style={styles.categoriesWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}
        >
          {CATEGORIES.map(cat => {
            const active = category === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.catChip, active && styles.catChipActive]}
                onPress={() => setCategory(cat)}
                activeOpacity={0.85}
              >
                <Text style={[styles.catText, active && styles.catTextActive]}>{cat}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Products Grid */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {filtered.map(product => {
            const qty = getItemQty(product.id);
            const hasBulk = qty >= product.bulkMin;
            const currentPrice = hasBulk ? product.bulkPrice : product.price;
            const discountPct = Math.round((1 - product.bulkPrice / product.price) * 100);

            return (
              <TouchableOpacity 
                key={product.id} 
                style={styles.card}
                onPress={() => router.push({
                  pathname: '/pages/product-details',
                  params: {
                    id: product.id,
                    name: product.name,
                    category: product.category,
                    price: product.price,
                    bulkPrice: product.bulkPrice,
                    bulkMin: product.bulkMin,
                    unit: product.unit,
                    image: product.image,
                    stock: product.stock,
                  }
                })}
                activeOpacity={0.9}
              >
                <View style={styles.imgWrap}>
                  <Image source={{ uri: product.image }} style={styles.productImg} />
                  <View style={styles.discountBadge}>
                    <TrendingDown size={11} color="#FFF" strokeWidth={3} />
                    <Text style={styles.discountText}>-{discountPct}% dès {product.bulkMin}</Text>
                  </View>
                </View>

                <View style={styles.cardContent}>
                  <Text style={styles.category}>{product.category}</Text>
                  <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>

                  <View style={styles.priceBlock}>
                    <Text style={styles.price}>
                      {currentPrice.toLocaleString()} F
                      <Text style={styles.unit}>  /{product.unit}</Text>
                    </Text>
                    {hasBulk && (
                      <Text style={styles.oldPrice}>{product.price.toLocaleString()} F</Text>
                    )}
                  </View>

                  {!hasBulk && qty > 0 && qty < product.bulkMin && (
                    <Text style={styles.bulkHint}>
                      +{product.bulkMin - qty} pour {product.bulkPrice.toLocaleString()} F/{product.unit}
                    </Text>
                  )}

                  <View style={styles.cardFooter}>
                    {qty === 0 ? (
                      <TouchableOpacity 
                        style={styles.addBtn} 
                        onPress={(e) => {
                          e.stopPropagation?.();
                          addToCart(product);
                        }} 
                        activeOpacity={0.85}
                      >
                        <Plus size={16} color="#FFF" strokeWidth={3} />
                        <Text style={styles.addBtnText}>Ajouter</Text>
                      </TouchableOpacity>
                    ) : (
                      <View style={styles.qtyBox}>
                        <TouchableOpacity 
                          style={styles.qtyBtn} 
                          onPress={(e) => {
                            e.stopPropagation?.();
                            updateQty(product.id, -1);
                          }}
                        >
                          <Minus size={15} color={COLORS.secondary} strokeWidth={3} />
                        </TouchableOpacity>
                        <Text style={styles.qtyNum}>{qty}</Text>
                        <TouchableOpacity 
                          style={styles.qtyBtn} 
                          onPress={(e) => {
                            e.stopPropagation?.();
                            updateQty(product.id, 1);
                          }}
                        >
                          <Plus size={15} color={COLORS.secondary} strokeWidth={3} />
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
        <View style={{ height: 110 }} />
      </ScrollView>

      {/* Footer panier flottant, visible même sans ouvrir le modal */}
      {totalItems > 0 && (
        <TouchableOpacity style={styles.floatingCart} onPress={() => setShowCart(true)} activeOpacity={0.9}>
          <View style={styles.floatingCartLeft}>
            <View style={styles.floatingCartIcon}>
              <ShoppingCart size={16} color="#FFF" strokeWidth={2.5} />
            </View>
            <Text style={styles.floatingCartCount}>{totalItems} article(s)</Text>
          </View>
          <Text style={styles.floatingCartTotal}>{cartTotal.toLocaleString()} F</Text>
        </TouchableOpacity>
      )}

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
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalAmount}>{cartTotal.toLocaleString()} FCFA</Text>
              </View>
              <TouchableOpacity 
                style={styles.checkoutBtn} 
                activeOpacity={0.9}
                onPress={() => {
                  console.log('Navigation vers checkout depuis wholesale');
                  router.push('/pages/checkout');
                }}
              >
                <Text style={styles.checkoutText}>Commander maintenant</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.quinary || '#ECF5F5',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.background,
    paddingTop: 40,
    paddingBottom: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primary,
  },
  searchWrapper: {
    width: 60,
    alignItems: 'flex-end',
  },
  searchWrapperExpanded: {
    flex: 1,
    alignItems: 'center',
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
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

  categoriesWrap: {
    backgroundColor: '#FFF',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF1F2',
    gap:8,
    paddingVertical:10,
  },
  categories: {
    paddingHorizontal: 16,
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 50,
    backgroundColor: COLORS.quinary || '#ECF5F5',
  },
  catChipActive: {
    backgroundColor: COLORS.primary,
  },
  catText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  catTextActive: {
    color: '#FFF',
  },

  content: {
    flex: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 12,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#FFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  imgWrap: {
    position: 'relative',
  },
  productImg: {
    width: '100%',
    height: 110,
    backgroundColor: COLORS.quaternary || '#DEF1EF',
  },
  discountBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 50,
  },
  discountText: {
    color: '#FFF',
    fontSize: 9.5,
    fontWeight: '800',
  },
  cardContent: {
    padding: 12,
  },
  category: {
    fontSize: 10,
    color: '#9CA3AF',
    textTransform: 'uppercase',
    fontWeight: '700',
    letterSpacing: 0.4,
    marginBottom: 3,
  },
  productName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  priceBlock: {
    marginBottom: 4,
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.secondary,
  },
  unit: {
    fontSize: 11,
    fontWeight: '500',
    color: '#9CA3AF',
  },
  oldPrice: {
    fontSize: 11,
    color: '#B0B6BE',
    textDecorationLine: 'line-through',
    marginTop: 1,
  },
  bulkHint: {
    fontSize: 10.5,
    color: COLORS.tertiary || '#3B775D',
    fontWeight: '600',
    marginBottom: 8,
  },
  cardFooter: {
    marginTop: 6,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    paddingVertical: 9,
    borderRadius: 50,
  },
  addBtnText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.quinary || '#ECF5F5',
    borderRadius: 50,
    paddingHorizontal: 6,
    paddingVertical: 5,
  },
  qtyBtn: {
    width: 26,
    height: 26,
    borderRadius: 50,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',  
  },
  qtyNum: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1A1A1A',
  },

  // Floating cart bar
  floatingCart: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: COLORS.primary,
    borderRadius: 50,
    paddingHorizontal: 16,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 14,
    elevation: 8,
  },
  floatingCartLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  floatingCartIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatingCartCount: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
  },
  floatingCartTotal: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },

  // Modal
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
    backgroundColor: COLORS.quaternary || '#DEF1EF',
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
    color: COLORS.tertiary || '#3B775D',
    fontWeight: '700',
  },
  cartQty: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.quinary || '#ECF5F5',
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
  totalLabel: {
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
    backgroundColor: COLORS.primary,
    paddingVertical: 15,  
    borderRadius: 50,
    alignItems: 'center',
  },
  checkoutText: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#FFF',
  },
})