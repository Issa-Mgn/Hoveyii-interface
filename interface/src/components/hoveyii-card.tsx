/**
 * COMPOSANT CARD HOVEYII
 * Carte réutilisable respectant la charte graphique
 */

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { HOVEYII_COLORS, SHADOWS } from '@/constants/hoveyii-colors';

type CardVariant = 'default' | 'elevated' | 'outlined';

interface HoveyiiCardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  style?: ViewStyle;
}

export function HoveyiiCard({ children, variant = 'default', style }: HoveyiiCardProps) {
  return (
    <View style={[styles.card, styles[`card_${variant}`], style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
  },
  card_default: {
    backgroundColor: HOVEYII_COLORS.quaternary,
  },
  card_elevated: {
    backgroundColor: HOVEYII_COLORS.background,
    ...SHADOWS.md,
  },
  card_outlined: {
    backgroundColor: HOVEYII_COLORS.background,
    borderWidth: 2,
    borderColor: HOVEYII_COLORS.quaternary,
  },
});
