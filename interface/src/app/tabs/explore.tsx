import { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LoadingScreen } from '@/components';

export default function ProfileScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1200);
  }, []);

  if (loading) {
    return <LoadingScreen message="Chargement des vendeurs..." />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Interface de Belmonde</Text>
      <Text style={styles.paraph}>Interface d'exploration des profils des vendeurs</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  text: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  paraph: {
    fontSize: 14,
    fontWeight: '200',
    color: '#1A1A1A',    
  },
});
