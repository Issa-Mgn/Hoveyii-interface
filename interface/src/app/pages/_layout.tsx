/**
 * LAYOUT POUR LES PAGES
 * Pages sans navigation par onglets (profile, wholesale-orders, etc.)
 */

import { Stack } from 'expo-router';
import { HOVEYII_COLORS } from '@/constants/hoveyii-colors';

export default function PagesLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: HOVEYII_COLORS.background,
        },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen 
        name="profile" 
        options={{
          title: 'Profil',
        }}
      />
      <Stack.Screen 
        name="wholesale-orders" 
        options={{
          title: 'Commandes en Gros',
        }}
      />
      <Stack.Screen 
        name="checkout" 
        options={{
          title: 'Paiement',
          animation: 'slide_from_bottom',
        }}
      />
      <Stack.Screen 
        name="order-success" 
        options={{
          title: 'Succès',
          animation: 'fade',
          headerShown: false,
        }}
      />
    </Stack>
  );
}
