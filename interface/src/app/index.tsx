/**
 * POINT D'ENTRÉE DE L'APPLICATION
 * Redirige vers les tabs (Accueil)
 */

import { Redirect } from 'expo-router';

export default function Index() {
  return <Redirect href="/tabs" />;
}
