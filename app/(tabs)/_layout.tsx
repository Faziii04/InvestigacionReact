import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { TabBarIcon } from '@/components/ui/tab-bar-icon';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.tint,
        tabBarInactiveTintColor: colors.tabIconDefault,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.icon + '33',
        },
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'FlatList',
          tabBarIcon: ({ color }) => (
            <TabBarIcon
              sfSymbol="list.bullet.rectangle"
              ionicon="list-outline"
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="section-list"
        options={{
          title: 'SectionList',
          tabBarIcon: ({ color }) => (
            <TabBarIcon
              sfSymbol="list.bullet.indent"
              ionicon="layers-outline"
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="virtualized-list"
        options={{
          title: 'Virtualized',
          tabBarIcon: ({ color }) => (
            <TabBarIcon
              sfSymbol="bolt.fill"
              ionicon="flash-outline"
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="fragments"
        options={{
          title: 'Fragmentos',
          tabBarIcon: ({ color }) => (
            <TabBarIcon
              sfSymbol="square.on.square"
              ionicon="copy-outline"
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
