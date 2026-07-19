import { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import { HOVEYII_COLORS } from '@/constants/hoveyii-colors';

const COLORS = HOVEYII_COLORS;

interface SpinnerLoaderProps {
  size?: number;
  color?: string;
}

export default function SpinnerLoader({ size = 54, color = COLORS.primary }: SpinnerLoaderProps) {
  const bars = Array.from({ length: 12 }, (_, i) => ({
    index: i,
    rotation: i * 30,
    delay: -1.1 + i * 0.1,
  }));

  return (
    <View style={[styles.loader, { width: size, height: size }]}>
      {bars.map(({ index, rotation, delay }) => (
        <Bar key={index} rotation={rotation} delay={delay} color={color} size={size} />
      ))}
    </View>
  );
}

interface BarProps {
  rotation: number;
  delay: number;
  color: string;
  size: number;
}

function Bar({ rotation, delay, color, size }: BarProps) {
  const opacityAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacityAnim, {
          toValue: 0.25,
          duration: 1000,
          delay: Math.abs(delay) * 1000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [delay, opacityAnim]);

  const barWidth = size * 0.08;
  const barHeight = size * 0.24;

  return (
    <Animated.View
      style={[
        styles.bar,
        {
          width: barWidth,
          height: barHeight,
          backgroundColor: color,
          opacity: opacityAnim,
          transform: [
            { rotate: `${rotation}deg` },
            { translateY: -size * 0.65 },
          ],
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  loader: {
    position: 'relative',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bar: {
    position: 'absolute',
    borderRadius: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
});
