# 🌾 Hoveyii Interface - Application B2B Marketplace

<div align="center">

**Interface complète pour la plateforme de solidarité agricole Hoveyii au Bénin**

[![React Native](https://img.shields.io/badge/React_Native-Expo-blue.svg)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[Démo](#-démo-vidéo) • [Installation](#-installation) • [Fonctionnalités](#-fonctionnalités) • [Structure](#-structure) • [Guide](#-guide-dutilisation)

</div>

---

## 🎥 Démo Vidéo

<div align="center">

**Découvrez l'application en action**

[![Démo Hoveyii Interface](https://img.shields.io/badge/▶️_Voir_la_démo-blue?style=for-the-badge)](./demo.mp4)

[📥 Télécharger la vidéo de démonstration](./demo.mp4)

</div>

La vidéo de démonstration présente :
- 🏠 Navigation dans l'espace vendeur avec switch eBook/Food
- 🔍 Exploration des vendeurs et leurs profils
- 🛒 Parcours d'achat dans la marketplace (20 produits)
- 📦 Consultation des détails produits avec calcul de prix gros
- 🛍️ Gestion du panier synchronisé
- 💳 Processus de checkout avec FeexPay
- ✅ Animation de confirmation de commande

---

## 🎯 Vue d'ensemble

Application mobile complète pour **Hoveyii**, plateforme de solidarité agricole au Bénin permettant aux vendeurs (eBooks et produits alimentaires) de gérer leurs activités et aux restaurants d'acheter en gros directement auprès des fermes Hoveyii.

### Modules principaux

- 🏠 **Espace Vendeur** - Tableau de bord avec switch eBook/Food
- 🔍 **Découvrir** - Explorer les vendeurs et leurs produits
- 🛒 **Marketplace B2B** - Commandes en gros avec remises automatiques
- 📦 **Détails Produit** - Fiche complète avec calcul prix gros
- 💳 **Checkout** - Paiement via FeexPay (MTN, Moov, Wave, Orange, Celtiis)
- 📊 **Profil** - Gestion du compte vendeur

---

## 🚀 Installation

### Prérequis

- Node.js 18+
- npm ou yarn
- Expo CLI
- React Native development environment

### Étapes

```bash
# 1. Cloner le projet
git clone https://github.com/votre-repo/hoveyii-interface.git
cd hoveyii-interface/interface

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur
npx expo start

# 4. Scanner le QR code avec Expo Go (mobile)
# OU appuyer sur 'a' (Android), 'i' (iOS), 'w' (Web)
```

---

## ✨ Fonctionnalités

### 🎨 Interface Utilisateur

- ✅ **Design moderne** - Inspiré Uber Eats, Airbnb, Instagram
- ✅ **Animations fluides** - Parallaxe, fade-in, micro-interactions
- ✅ **Palette Hoveyii** - Cohérence visuelle (#A8D4B9 primary, #2B7A77 secondary)
- ✅ **Navigation intuitive** - Bottom tabs avec indicateur actif
- ✅ **Recherche animée** - Input expansible avec animation
- ✅ **Loaders** - Spinner custom 12 barres rotatif

### 🛒 Marketplace B2B

- ✅ **20 produits** - Légumes, Céréales, Élevage, Tubercules
- ✅ **Prix de gros automatiques** - Remise 15-25% selon quantité
- ✅ **Badges dynamiques** - "-X% dès Y unités"
- ✅ **Filtres par catégorie** - Pills horizontaux
- ✅ **Recherche produits** - Temps réel avec animation
- ✅ **Panier flottant** - Badge + total en bas de page
- ✅ **Stock disponible** - Gestion des quantités

### 📦 Détails Produit (Premium UX)

- ✅ **Image hero** - Parallaxe au scroll
- ✅ **Header flottant** - Opacité dynamique
- ✅ **Prix intelligent** - Affichage unitaire/gros avec économies
- ✅ **Alerte prix gros** - Progress bar visuelle
- ✅ **Onglets** - Spécifications / Description
- ✅ **Grille d'infos** - Stock, Livraison, Garantie
- ✅ **Sélecteur quantité** - +/- avec limites

### 💳 Paiement & Checkout

- ✅ **Formulaire complet** - Nom, Téléphone, Adresse, Ville
- ✅ **Inputs animés** - Labels flottants au focus
- ✅ **Intégration FeexPay** - 5 opérateurs mobiles
- ✅ **Paiement carte** - Visa/Mastercard
- ✅ **Paiement livraison** - Cash on delivery
- ✅ **Page succès** - Animation de carte + confettis

### 🔄 Gestion du Panier (Context API)

- ✅ **Synchronisation globale** - Partagé entre toutes les pages
- ✅ **Ajout depuis détails** - Quantité personnalisée
- ✅ **Modal panier** - Cliquable depuis header
- ✅ **Calculs automatiques** - Prix gros, total, économies
- ✅ **Badge compteur** - Nombre d'articles
- ✅ **Modification quantités** - +/- par produit

---

## 📂 Structure du Projet

```
interface/
├── 📁 src/
│   ├── 📁 app/
│   │   ├── 📁 pages/
│   │   │   ├── product-details.tsx    # Détails + Panier modal
│   │   │   ├── wholesale-orders.tsx   # Marketplace B2B
│   │   │   ├── checkout.tsx           # Formulaire + FeexPay
│   │   │   ├── order-success.tsx      # Animation succès
│   │   │   └── profile.tsx            # Profil vendeur
│   │   │
│   │   ├── 📁 tabs/
│   │   │   ├── index.tsx              # Dashboard vendeur (eBook/Food)
│   │   │   ├── explore.tsx            # Liste vendeurs + images
│   │   │   └── _layout.tsx            # Bottom navigation
│   │   │
│   │   └── _layout.tsx                # Root + CartProvider
│   │
│   ├── 📁 components/
│   │   ├── hoveyii-input.tsx          # Input label flottant
│   │   ├── hoveyii-button.tsx         # Bouton variantes
│   │   ├── hoveyii-card.tsx           # Card produit
│   │   ├── spinner-loader.tsx         # Loader 12 barres
│   │   ├── loading-screen.tsx         # Écran chargement
│   │   ├── animated-search.tsx        # Recherche expandable
│   │   └── index.ts                   # Exports
│   │
│   ├── 📁 contexts/
│   │   └── CartContext.tsx            # État global panier
│   │
│   └── 📁 constants/
│       ├── hoveyii-colors.ts          # Charte graphique
│       └── theme.ts                   # Thème app
│
├── 📁 assets/
│   └── 📁 images/
│       └── 📁 tabIcons/                # Icônes navigation
│
├── 📄 package.json                     # Dépendances
├── 📄 tsconfig.json                    # Config TypeScript
└── 📄 app.json                         # Config Expo
```

---

## 🎨 Charte Graphique Hoveyii

```typescript
export const HOVEYII_COLORS = {
  primary: '#A8D4B9',       // Mint green (boutons, accents)
  secondary: '#2B7A77',     // Dark green (textes importants)
  tertiary: '#3B775D',      // Medium green (liens, prix gros)
  quaternary: '#DEF1EF',    // Light green (backgrounds)
  quinary: '#ECF5F5',       // Very light green (cards)
  background: '#FFFFFF',    // White
  textPrimary: '#1A1A1A',   // Black
  textSecondary: '#6B7280', // Gray
};
```

---

## 🔄 Flux Utilisateur

### 1. Espace Vendeur (Home)
```
Switch Mode → eBook / Food Seller
    ↓
Stats + Actions rapides
    ↓
Accès Marketplace (mode Food)
```

### 2. Découvrir
```
Liste 15 vendeurs
    ↓
Clic → Profil vendeur
    ↓
Produits avec +/-
```

### 3. Marketplace → Checkout
```
Parcourir 20 produits
    ↓
Clic produit → Détails
    ↓
Ajouter au panier (quantité)
    ↓
Icône panier → Modal
    ↓
Commander → Checkout
    ↓
Formulaire + Méthode paiement
    ↓
FeexPay / Carte / Livraison
    ↓
Page Succès → Retour Home
```

---

## 🛠️ Composants Réutilisables

### HoveyiiInput

```tsx
<HoveyiiInput
  label="Nom complet"
  value={name}
  onChangeText={setName}
  icon={<User size={18} color={COLORS.primary} />}
  placeholder="Jean Dupont"
/>
```

### HoveyiiButton

```tsx
<HoveyiiButton
  title="Valider"
  onPress={handleSubmit}
  variant="primary"
  fullWidth
  loading={isSubmitting}
/>
```

### SpinnerLoader

```tsx
<SpinnerLoader 
  size={54} 
  color={HOVEYII_COLORS.primary} 
/>
```

### LoadingScreen

```tsx
<LoadingScreen message="Chargement des produits..." />
```

---

## 📦 Packages Principaux

```json
{
  "dependencies": {
    "expo": "~52.0.19",
    "expo-router": "~4.0.14",
    "react-native": "0.76.5",
    "lucide-react-native": "^0.468.0",
    "react-native-safe-area-context": "4.12.0",
    "@react-navigation/native": "^7.0.12"
  }
}
```

---

## 🔌 Intégration API (À venir)

Le projet est actuellement en **mode données locales**. Pour connecter à votre backend :

### 1. Remplacer les données statiques

```typescript
// Dans wholesale-orders.tsx
const PRODUCTS = [...]; // ⬅️ Remplacer par API call

// Avec Fetch
useEffect(() => {
  fetch('https://api.hoveyii.com/products')
    .then(res => res.json())
    .then(data => setProducts(data));
}, []);
```

### 2. Intégrer FeexPay réel

```typescript
// Dans checkout.tsx
const initiatePayment = async () => {
  const response = await fetch('https://api.feexpay.me/api/transaction', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      amount: cartTotal,
      currency: 'XOF',
      // ... autres params FeexPay
    })
  });
};
```

---

## 🐛 Résolution de Problèmes

### Cache Metro

```bash
npx expo start --clear
# OU
npm run clear-cache.bat  # Windows
```

### Erreur SafeAreaView

```tsx
// ✅ Bon
import { SafeAreaView } from 'react-native-safe-area-context';

// ❌ Mauvais
import { SafeAreaView } from 'react-native';
```

### Panier non synchronisé

Vérifier que `CartProvider` enveloppe toute l'app dans `_layout.tsx` :

```tsx
<CartProvider>
  <Stack>...</Stack>
</CartProvider>
```

---

## 📝 Tâches Complétées

- [x] Navigation bottom tabs avec indicateur
- [x] Page Home avec switch eBook/Food
- [x] Page Explore avec 15 vendeurs
- [x] Marketplace 20 produits + prix gros
- [x] Détails produit avec parallaxe
- [x] Panier global (Context API)
- [x] Modal panier synchronisé
- [x] Recherche animée
- [x] Loaders personnalisés
- [x] Page Checkout + FeexPay
- [x] Page Succès avec animation
- [x] Composants réutilisables
- [x] Charte graphique Hoveyii
- [x] Badge panier avec compteur

---

## 🎯 Prochaines Étapes

- [ ] Connexion API backend Hoveyii
- [ ] Authentification vendeurs
- [ ] Gestion commandes temps réel
- [ ] Notifications push
- [ ] Historique des commandes
- [ ] Statistiques vendeur avancées
- [ ] Mode hors ligne (AsyncStorage)
- [ ] Tests unitaires
- [ ] Build production (APK/IPA)

---

## 📜 Licence

MIT License - Voir [LICENSE](LICENSE)

---

## 👥 Contributeurs

**Équipe Hoveyii** - Interface B2B Marketplace

---

## 📞 Support

- 📧 Email: support@hoveyii.com
- 🌐 Site: [hoveyii.com](https://hoveyii.com)

---

<div align="center">

**Fait avec 🌾 pour l'agriculture béninoise**

[⬆ Retour en haut](#-hoveyii-interface---application-b2b-marketplace)

</div>

## 🚀 Installation

### Prérequis

- Node.js 18+
- npm ou yarn
- Expo CLI
- React Native development environment

### Étapes d'installation

```bash
# 1. Cloner le projet
git clone https://github.com/votre-repo/hoveyii-interface.git
cd hoveyii-interface/interface

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur de développement
npx expo start

# 4. Choisir votre plateforme
# - Appuyez sur 'a' pour Android
# - Appuyez sur 'i' pour iOS
# - Appuyez sur 'w' pour Web
```

---

## 📦 Intégration dans Hoveyii

### Étape 1 : Copier les fichiers essentiels

Copiez les fichiers et dossiers suivants dans votre projet Hoveyii principal :

```
📁 Projet Hoveyii Principal/
  └── 📁 src/
      ├── 📁 app/
      │   └── 📁 pages/
      │       ├── 📄 checkout.tsx          ⬅️ Page de paiement
      │       ├── 📄 order-success.tsx     ⬅️ Page de succès
      │       └── 📄 product-details.tsx   ⬅️ Page détails produit
      │
      ├── 📁 components/
      │   ├── 📄 hoveyii-input.tsx         ⬅️ Input animé
      │   ├── 📄 hoveyii-button.tsx        ⬅️ Bouton personnalisé
      │   └── 📄 hoveyii-card.tsx          ⬅️ Card produit
      │
      ├── 📁 contexts/
      │   └── 📄 CartContext.tsx           ⬅️ Contexte du panier
      │
      └── 📁 constants/
          └── 📄 hoveyii-colors.ts         ⬅️ Charte graphique
```

### Étape 2 : Installer les dépendances

```bash
npm install lucide-react-native react-native-safe-area-context
```

### Étape 3 : Configurer le CartProvider

Dans votre fichier `_layout.tsx` principal :

```tsx
import { CartProvider } from '@/contexts/CartContext';

export default function RootLayout() {
  return (
    <CartProvider>
      {/* Votre navigation */}
    </CartProvider>
  );
}
```

### Étape 4 : Configurer les routes

Ajoutez les routes dans votre `pages/_layout.tsx` :

```tsx
<Stack>
  <Stack.Screen name="checkout" options={{ title: 'Paiement' }} />
  <Stack.Screen name="order-success" options={{ title: 'Succès', headerShown: false }} />
  <Stack.Screen name="product-details" options={{ title: 'Détails' }} />
</Stack>
```

---

## 🎨 Composants Réutilisables

### 1. HoveyiiInput

Input avec label flottant et animation

```tsx
import { HoveyiiInput } from '@/components';

<HoveyiiInput
  label="Nom complet"
  value={name}
  onChangeText={setName}
  icon={<User size={18} color="#10B981" />}
/>
```

**Props:**
- `label`: string - Texte du label
- `value`: string - Valeur de l'input
- `onChangeText`: function - Callback de changement
- `icon`: ReactNode - Icône optionnelle
- Tous les props de `TextInput`

### 2. HoveyiiButton

Bouton personnalisé avec variantes

```tsx
import { HoveyiiButton } from '@/components';

<HoveyiiButton
  title="Valider"
  onPress={handleSubmit}
  variant="primary"
  size="large"
  fullWidth
  icon={<Check size={20} />}
/>
```

**Props:**
- `title`: string - Texte du bouton
- `onPress`: function - Action au clic
- `variant`: 'primary' | 'secondary' | 'tertiary' | 'danger' | 'outline'
- `size`: 'small' | 'medium' | 'large'
- `fullWidth`: boolean - Largeur 100%
- `disabled`: boolean - Désactiver le bouton
- `icon`: ReactNode - Icône optionnelle

### 3. HoveyiiCard

Carte produit réutilisable

```tsx
import { HoveyiiCard } from '@/components';

<HoveyiiCard
  product={{
    id: '1',
    name: 'Tomate',
    price: 1500,
    bulkPrice: 1200,
    image: 'url',
  }}
  onPress={() => router.push('/pages/product-details')}
/>
```

---

## 🎨 Charte Graphique

Les couleurs Hoveyii sont définies dans `src/constants/hoveyii-colors.ts` :

```typescript
export const HOVEYII_COLORS = {
  primary: '#1A1A1A',      // Noir
  secondary: '#10B981',     // Vert
  tertiary: '#3B775D',      // Vert foncé
  quaternary: '#D4E9E2',    // Vert clair
  quinary: '#ECF5F5',       // Vert très clair
  background: '#FFFFFF',    // Blanc
  textPrimary: '#1A1A1A',   // Noir
  textSecondary: '#6B7280', // Gris
  textLight: '#FFFFFF',     // Blanc
  error: '#EF4444',         // Rouge
  warning: '#F59E0B',       // Orange
  success: '#10B981',       // Vert
};
```

---

## 📂 Structure du Projet

```
interface/
├── 📁 src/
│   ├── 📁 app/
│   │   ├── 📁 pages/
│   │   │   ├── checkout.tsx           # Page de paiement avec FeexPay
│   │   │   ├── order-success.tsx      # Animation de succès
│   │   │   ├── product-details.tsx    # Détails produit + panier
│   │   │   ├── profile.tsx            # Profil utilisateur
│   │   │   └── wholesale-orders.tsx   # Commandes en gros
│   │   │
│   │   ├── 📁 tabs/
│   │   │   ├── index.tsx              # Accueil
│   │   │   ├── explore.tsx            # Explorer
│   │   │   └── _layout.tsx            # Navigation tabs
│   │   │
│   │   └── _layout.tsx                # Root layout
│   │
│   ├── 📁 components/
│   │   ├── hoveyii-input.tsx          # Input animé
│   │   ├── hoveyii-button.tsx         # Bouton personnalisé
│   │   ├── hoveyii-card.tsx           # Card produit
│   │   ├── loading-screen.tsx         # Écran de chargement
│   │   └── index.ts                   # Exports
│   │
│   ├── 📁 contexts/
│   │   └── CartContext.tsx            # Gestion du panier
│   │
│   └── 📁 constants/
│       └── hoveyii-colors.ts          # Couleurs Hoveyii
│
├── 📁 assets/
│   └── 📁 images/                     # Images et icônes
│
├── 📄 package.json                     # Dépendances
├── 📄 tsconfig.json                    # Config TypeScript
└── 📄 README.md                        # Ce fichier
```

---

## 🔄 Flux de Paiement

```mermaid
graph LR
    A[Produits] --> B[Détails Produit]
    B --> C[Ajouter au Panier]
    C --> D[Modal Panier]
    D --> E[Checkout]
    E --> F[FeexPay]
    F --> G[Succès]
    G --> H[Retour Accueil]
```

1. **Détails Produit** → Sélection quantité + prix gros
2. **Panier Modal** → Visualisation + ajustement
3. **Checkout** → Formulaire + choix paiement
4. **Intégration FeexPay** → MTN, Moov, Wave, Orange, Celtiis
5. **Page Succès** → Animation + confirmation
6. **Retour Accueil** → Panier vidé

---

## 🛠️ Fichiers Clés à Modifier

### Pour personnaliser les logos de paiement

`src/app/pages/checkout.tsx` (ligne 114-156)

```typescript
const providers = [
  { 
    id: 'mtn', 
    name: 'MTN MoMo',
    logoUrl: 'https://votre-cdn.com/mtn.png', // ⬅️ Ajoutez vos URLs
    // ...
  },
  // ...
];
```

### Pour modifier les couleurs

`src/constants/hoveyii-colors.ts`

```typescript
export const HOVEYII_COLORS = {
  primary: '#VOTRE_COULEUR',    // ⬅️ Modifier ici
  secondary: '#VOTRE_COULEUR',  // ⬅️ Modifier ici
  // ...
};
```

### Pour ajouter des produits

Modifier le contexte ou connecter à votre API :

```typescript
// Dans product-details.tsx
const product = {
  id: params.id,
  name: params.name,
  price: params.price,
  // Connectez à votre backend ici
};
```

---

## ✨ Fonctionnalités Clés

### 🎯 Gestion du Panier

- ✅ Ajout/suppression de produits
- ✅ Calcul automatique des prix de gros
- ✅ Persistance du panier (Context API)
- ✅ Validation du stock

### 💳 Intégration FeexPay

- ✅ Support multi-opérateurs (MTN, Moov, Wave, Orange, Celtiis)
- ✅ Paiement par carte (Visa/Mastercard)
- ✅ Paiement à la livraison
- ✅ Formulaire de livraison complet

### 🎨 Interface Utilisateur

- ✅ Inputs animés avec labels flottants
- ✅ Boutons avec ActivityIndicator
- ✅ Animations fluides (React Native Animated)
- ✅ Design responsive
- ✅ Thème Hoveyii cohérent

### 📱 Expérience Mobile

- ✅ Safe Area pour iOS
- ✅ Gestion du clavier
- ✅ Feedback visuel (loading, errors)
- ✅ Navigation optimisée (Expo Router)

---

## 🐛 Dépannage

### Erreur "Module not found: lucide-react-native"

```bash
npm install lucide-react-native
```

### Erreur de navigation

Vérifiez que vous avez bien configuré Expo Router dans votre `app.json` :

```json
{
  "expo": {
    "plugins": ["expo-router"]
  }
}
```

### Problème de couleurs

Assurez-vous que `hoveyii-colors.ts` est bien importé :

```tsx
import { HOVEYII_COLORS } from '@/constants/hoveyii-colors';
```

---

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 👥 Contributeurs

- **Issa.dev** - Développeur Interface B2B

---

## 🤝 Support

Pour toute question ou problème :

- 📧 Email: support@hoveyii.com
- 📱 WhatsApp: +229 0156103458

---

<div align="center">

**Fait par Issa.dev pour Hoveyii**

[⬆ Retour en haut](#-hoveyii-interface---module-de-paiement--checkout)

</div>
