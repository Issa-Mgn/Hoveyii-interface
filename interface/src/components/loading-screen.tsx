import { View, Text, StyleSheet } from 'react-native';
import SpinnerLoader from './spinner-loader';
import { HOVEYII_COLORS } from '@/constants/hoveyii-colors';

const COLORS = HOVEYII_COLORS;

interface LoadingScreenProps {
  message?: string;
  size?: number;
}

export default function LoadingScreen({ message = 'Chargement...', size = 54 }: LoadingScreenProps) {
  return (
    <View style={styles.container}>
      <SpinnerLoader size={size} color={COLORS.primary} />
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    gap: 10,
  },
  message: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondary || '#6B7280',
    marginTop: 10,
  },
});
