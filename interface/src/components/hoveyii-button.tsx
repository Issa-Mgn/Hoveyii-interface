/**
 * COMPOSANT BOUTON HOVEYII
 * Bouton réutilisable respectant la charte graphique
 */

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { HOVEYII_COLORS } from '@/constants/hoveyii-colors';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'danger' | 'outline';
type ButtonSize = 'small' | 'medium' | 'large';

interface HoveyiiButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export function HoveyiiButton({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  fullWidth = false,
  icon,
}: HoveyiiButtonProps) {
  const buttonStyle: ViewStyle[] = [
    styles.button,
    styles[`button_${variant}`],
    styles[`button_${size}`],
    fullWidth ? styles.fullWidth : undefined,
    disabled ? styles.disabled : undefined,
  ].filter(Boolean) as ViewStyle[];

  const textStyle: TextStyle[] = [
    styles.text,
    styles[`text_${variant}`],
    styles[`text_${size}`],
    disabled ? styles.textDisabled : undefined,
  ].filter(Boolean) as TextStyle[];

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      {icon && icon}
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    gap: 8,
  },

  // Variants
  button_primary: {
    backgroundColor: HOVEYII_COLORS.secondary,
  },
  button_secondary: {
    backgroundColor: HOVEYII_COLORS.tertiary,
  },
  button_tertiary: {
    backgroundColor: HOVEYII_COLORS.primary,
  },
  button_danger: {
    backgroundColor: HOVEYII_COLORS.error,
  },
  button_outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: HOVEYII_COLORS.secondary,
  },

  // Sizes
  button_small: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  button_medium: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  button_large: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },

  // States
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.5,
  },

  // Text
  text: {
    fontWeight: '700',
    textAlign: 'center',
  },
  text_primary: {
    color: HOVEYII_COLORS.textLight,
  },
  text_secondary: {
    color: HOVEYII_COLORS.textLight,
  },
  text_tertiary: {
    color: HOVEYII_COLORS.textLight,
  },
  text_danger: {
    color: HOVEYII_COLORS.textLight,
  },
  text_outline: {
    color: HOVEYII_COLORS.secondary,
  },
  text_small: {
    fontSize: 13,
  },
  text_medium: {
    fontSize: 15,
  },
  text_large: {
    fontSize: 17,
  },
  textDisabled: {
    opacity: 0.7,
  },
});
