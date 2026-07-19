

import { Tabs } from 'expo-router';
import { Image, View, StyleSheet, Platform } from 'react-native';
import { HOVEYII_COLORS } from '@/constants/hoveyii-colors';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: HOVEYII_COLORS.textPrimary,
        tabBarInactiveTintColor: HOVEYII_COLORS.textSecondary,
        tabBarStyle: {
          position: 'absolute',
          bottom: 24,
          height: 68,
          backgroundColor: HOVEYII_COLORS.background,
          borderRadius: 50,
          borderWidth: 1,
          borderColor: HOVEYII_COLORS.quinary,
          paddingBottom: 0,
          paddingTop: 0,
          marginLeft:20,
          marginRight:20, 
          paddingHorizontal: 16,
          shadowColor: '#000',
          shadowOffset: { width: 8, height: 8 },
          shadowOpacity: 0.12,
          shadowRadius: 24,
          elevation: 12,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          marginTop: 4,
          marginBottom: 8,
        },
        tabBarItemStyle: {
          paddingTop: 8,
        },
        tabBarIconStyle: {
          marginTop: 4,
          marginHorizontal:15,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: '',
          tabBarIcon: ({ focused, size }) => (
            <View style={[
              styles.iconWrapper,
              focused && styles.iconWrapperActive
            ]}>
              <Image
                source={require('@/assets/images/tabIcons/home.png')}
                style={{ 
                  width: 22, 
                  height: 22,
                  tintColor: focused ? HOVEYII_COLORS.textPrimary : HOVEYII_COLORS.textSecondary,
                }}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: '',
          tabBarIcon: ({ focused, size }) => (
            <View style={[
              styles.iconWrapper,
              focused && styles.iconWrapperActive
            ]}>
              <Image
                source={require('@/assets/images/tabIcons/explore.png')}
                style={{ 
                  width: 22, 
                  height: 22,
                  tintColor: focused ? HOVEYII_COLORS.textPrimary : HOVEYII_COLORS.textSecondary,
                }}
              />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconWrapper: {
    width: 100,
    height: 44,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  iconWrapperActive: {
    backgroundColor: HOVEYII_COLORS.primary,
  },
});
