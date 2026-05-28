import { Colors } from '@/constants/theme';
import React from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';

interface SectionHeaderProps {
  title: string;
}

/**
 * Componente para el encabezado de cada sección en SectionList.
 * Soporta modo oscuro/claro automáticamente.
 */
export function SectionHeader({ title }: SectionHeaderProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <View style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#1e1e1e' : '#f8f9fa', borderBottomColor: colorScheme === 'dark' ? '#333' : '#e0e0e0' }]}>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <View style={[styles.line, { backgroundColor: colorScheme === 'dark' ? '#333' : '#e0e0e0' }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 12,
  },
  line: {
    flex: 1,
    height: 1,
  },
});
