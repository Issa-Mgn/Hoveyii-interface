/**
 * HOVEYII INPUT - Composant input animé
 * Design minimaliste avec label flottant et barre animée qui grandit
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  Animated,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { HOVEYII_COLORS } from '@/constants/hoveyii-colors';

interface HoveyiiInputProps extends TextInputProps {
  label: string;
  icon?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export function HoveyiiInput({ 
  label, 
  icon, 
  value, 
  containerStyle,
  ...props 
}: HoveyiiInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const labelAnimation = useRef(new Animated.Value(value ? 1 : 0)).current;
  const underlineHeight = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    if (value && !isFocused) {
      Animated.parallel([
        Animated.timing(labelAnimation, {
          toValue: 1,
          duration: 0,
          useNativeDriver: false,
        }),
        Animated.timing(underlineHeight, {
          toValue: 1,
          duration: 0,
          useNativeDriver: false,
        }),
      ]).start();
    }
  }, [value]);

  const handleFocus = () => {
    setIsFocused(true);
    Animated.parallel([
      Animated.timing(labelAnimation, {
        toValue: 1,
        duration: 500,
        useNativeDriver: false,
      }),
      Animated.timing(underlineHeight, {
        toValue: 1,
        duration: 500,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (!value) {
      Animated.parallel([
        Animated.timing(labelAnimation, {
          toValue: 0,
          duration: 500,
          useNativeDriver: false,
        }),
        Animated.timing(underlineHeight, {
          toValue: 0,
          duration: 500,
          useNativeDriver: false,
        }),
      ]).start();
    }
  };

  const labelStyle = {
    transform: [
      {
        translateX: labelAnimation.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -10],
        }),
      },
      {
        translateY: labelAnimation.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -34],
        }),
      },
    ],
    fontSize: labelAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 12],
    }),
    color: labelAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: ['#8f8f8f', HOVEYII_COLORS.secondary],
    }),
  };

  const underlineHeightStyle = underlineHeight.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 44],
  });

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.inputContainer}>
        {icon && <View style={styles.iconWrapper}>{icon}</View>}
        
        <View style={styles.inputWrapper}>
          <Animated.Text style={[styles.label, labelStyle]}>
            {label}
          </Animated.Text>
          
          <TextInput
            style={[styles.input, icon ? { paddingLeft: 0 } : {}]}
            value={value}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholderTextColor="transparent"
            {...props}
          />

          {/* Barre animée en bas */}
          <Animated.View 
            style={[
              styles.underline, 
              { 
                height: underlineHeightStyle,
                backgroundColor: HOVEYII_COLORS.primary,
                borderRadius:0,
              }
            ]} 
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    
  },
  iconWrapper: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    zIndex: 20,
  },
  inputWrapper: {
    flex: 1,
    position: 'relative',
  },
  label: {
    position: 'absolute',
    left: 10,
    top: 20,
    fontWeight: '500',
    letterSpacing: 0.8,
    zIndex: 5,
  },
  input: {
    position: 'relative',
    width: '100%',
    paddingTop: 20,
    paddingBottom: 10,
    paddingHorizontal: 10,
    backgroundColor: 'transparent',
    fontSize: 16,
    color: '#23242a',
    letterSpacing: 0.8,
    zIndex: 10,
  },
  underline: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: '100%',
    borderRadius: 4,
    zIndex: 9,
  },
});
