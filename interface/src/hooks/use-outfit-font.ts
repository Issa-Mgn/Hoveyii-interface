/**
 * Hook pour charger la police Outfit
 */

import { useFonts } from 'expo-font';

export function useOutfitFont() {
  const [loaded, error] = useFonts({
    'Outfit': require('@expo-google-fonts/outfit'),
  });

  return { loaded, error };
}
