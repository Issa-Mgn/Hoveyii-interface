/**
 * CHARTE GRAPHIQUE HOVEYII
 * Palette de couleurs officielle de la plateforme
 * À utiliser dans tous les écrans pour garantir la cohérence visuelle
 */

export const HOVEYII_COLORS = {
  // Couleurs principales
  primary: '#83DAA5',        // Vert menthe clair (accents, réussites, mises en valeur)
  secondary: '#2B7A77',      // Vert-Bleu foncé (en-têtes principaux, boutons d'action)
  tertiary: '#3B775D',       // Vert forêt foncé (boutons secondaires, badges de statut)
  quaternary: '#DEF1EF',     // Menthe très clair (fond des cartes/cards)
  quinary: '#ECF5F5',        // Cyan très clair (arrière-plan de l'écran)
  background: '#FFFFFF',     // Arrière-plan global de l'application

  // Couleurs de texte
  textPrimary: '#1A1A1A',    // Texte principal
  textSecondary: '#666666',  // Texte secondaire
  textLight: '#FFFFFF',      // Texte sur fond foncé

  // Couleurs complémentaires pour statistiques
  yellow: '#D4A855',         // Jaune doré (statistiques solde)
  purple: '#8B7DC3',         // Violet (statistiques revenus)
  teal: '#478E8C',           // Turquoise (statistiques ventes)
  bluegray: '#B4C9D6',       // Bleu-gris (statistiques produits)
  orange: '#E67E50',         // Orange (alertes, promotions)

  // États et feedback
  success: '#A8D4B9',        // Succès (réutilise primary)
  error: '#E63946',          // Erreur
  warning: '#F77F00',        // Avertissement
  info: '#2B7A77',           // Information (réutilise secondary)

  // Overlays et bordures
  overlay: 'rgba(0, 0, 0, 0.6)',  // Overlay pour modales
  border: '#DEF1EF',              // Bordures (réutilise quaternary)
  divider: '#ECF5F5',             // Séparateurs (réutilise quinary)
};

/**
 * Police de caractères
 */
export const HOVEYII_FONTS = {
  regular: 'Outfit',
  fallback: 'System',
};

/**
 * Poids de police
 */
export const FONT_WEIGHTS = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
};

/**
 * Tailles de police standard
 */
export const FONT_SIZES = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 22,
  '3xl': 24,
  '4xl': 28,
};

/**
 * Espacements standard
 */
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
};

/**
 * Rayons de bordure
 */
export const BORDER_RADIUS = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

/**
 * Ombres (shadow)
 */
export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
};

export default HOVEYII_COLORS;
