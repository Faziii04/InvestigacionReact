import { Colors } from '@/constants/theme';
import type { ItemNumerico } from '@/data/sample-data';
import React from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';

interface VirtualizedItemProps {
  item: ItemNumerico;
}

/**
 * Componente que renderiza un item para VirtualizedList.
 * Soporta modo oscuro/claro automáticamente.
 */
export function VirtualizedItem({ item }: VirtualizedItemProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  // Color basado en si el número es par o impar
  const isEven = item.valor % 2 === 0;
  const bgColor = isEven
    ? (colorScheme === 'dark' ? '#1A237E33' : '#E3F2FD')
    : (colorScheme === 'dark' ? '#E6510033' : '#FFF3E0');
  const accentColor = isEven ? '#1976D2' : '#F57C00';

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      {/* Círculo con el número */}
      <View style={[styles.circle, { backgroundColor: accentColor }]}>
        <Text style={styles.circleText}>{item.valor}</Text>
      </View>

      {/* Información del item */}
      <View style={styles.info}>
        <Text style={[styles.etiqueta, { color: theme.text }]}>{item.etiqueta}</Text>
        <Text style={[styles.descripcion, { color: theme.icon }]} numberOfLines={2}>
          {item.descripcion}
        </Text>
      </View>

      {/* Indicador de par/impar */}
      <View style={[styles.tipoBadge, { backgroundColor: accentColor + '22' }]}>
        <Text style={[styles.tipoText, { color: accentColor }]}>
          {isEven ? 'Par' : 'Impar'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    marginHorizontal: 12,
    marginVertical: 4,
    borderRadius: 10,
  },
  circle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  circleText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  info: {
    flex: 1,
  },
  etiqueta: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  descripcion: {
    fontSize: 12,
    lineHeight: 16,
  },
  tipoBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 8,
  },
  tipoText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
