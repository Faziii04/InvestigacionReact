import { VirtualizedItem } from '@/components/list-items/virtualized-item';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import type { ItemNumerico } from '@/data/sample-data';
import { generarItemsNumericos } from '@/data/sample-data';
import { useThemeColor } from '@/hooks/use-theme-color';
import React, { useCallback, useMemo, useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
  VirtualizedList,
} from 'react-native';

// Generamos 500 items para demostrar virtualización
const ITEMS_TOTAL = 500;
const DATOS_INICIALES = generarItemsNumericos(ITEMS_TOTAL);

/**
 * Pantalla que demuestra el uso de VirtualizedList.
 *
 * VirtualizedList es el componente base de virtualización de React Native.
 * FlatList y SectionList están construidos sobre VirtualizedList.
 *
 * Virtualización = solo renderiza los items visibles en pantalla,
 * reciclando vistas mientras el usuario hace scroll.
 * Esto permite manejar listas de MILES de elementos sin problemas de rendimiento.
 *
 * Props clave:
 * - data: Array de datos
 * - renderItem: Función para renderizar cada item
 * - getItemCount: Retorna la cantidad total de items
 * - getItem: Retorna el item en una posición dada
 * - windowSize: Cantidad de "ventanas" de items a renderizar (default: 21)
 * - maxToRenderPerBatch: Items a renderizar por lote (default: 10)
 * - initialNumToRender: Items a renderizar inicialmente (default: 10)
 */
export default function VirtualizedListScreen() {
  const backgroundColor = useThemeColor({}, 'background');
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const [items] = useState(DATOS_INICIALES);
  const [infoVisible, setInfoVisible] = useState(false);

  // VirtualizedList requiere getItem y getItemCount
  const getItem = useCallback(
    (_data: ItemNumerico[], index: number): ItemNumerico => items[index],
    [items]
  );

  const getItemCount = useCallback((_data: ItemNumerico[]): number => items.length, [items]);

  const renderItem = useCallback(
    ({ item }: { item: ItemNumerico }) => <VirtualizedItem item={item} />,
    []
  );

  const ItemSeparator = useMemo(
    () => () => <View style={[styles.separator, { backgroundColor: colorScheme === 'dark' ? '#333' : '#f0f0f0' }]} />,
    [colorScheme]
  );

  return (
    <ThemedView style={[styles.container, { backgroundColor }]}>
      {/* Encabezado */}
      <View style={styles.header}>
        <ThemedText type="title">⚡ VirtualizedList</ThemedText>
        <ThemedText style={styles.subtitle}>
          Componente base de virtualización. Solo renderiza los items visibles.
          {ITEMS_TOTAL} items generados — el scroll es suave gracias a la virtualización.
        </ThemedText>
      </View>

      {/* Botón de información */}
      <TouchableOpacity
        style={styles.infoButton}
        onPress={() => setInfoVisible(!infoVisible)}>
        <Text style={styles.infoButtonText}>
          {infoVisible ? '▼ Ocultar explicación' : '▶ ¿Qué es VirtualizedList?'}
        </Text>
      </TouchableOpacity>

      {infoVisible && (
        <View style={[styles.infoPanel, { backgroundColor: colorScheme === 'dark' ? '#1A237E33' : '#E3F2FD' }]}>
          <ThemedText style={styles.infoTitle}>
            VirtualizedList es el motor detrás de FlatList y SectionList
          </ThemedText>
          <ThemedText style={styles.infoText}>
            A diferencia de ScrollView (que renderiza TODO su contenido),
            VirtualizedList solo renderiza los items que caben en la pantalla
            más un margen (windowSize). Al hacer scroll, recicla las vistas
            que ya no se ven y las reutiliza para los nuevos items.
          </ThemedText>
          <ThemedText style={styles.infoText}>
            Props clave: {'{'} windowSize, maxToRenderPerBatch,
            initialNumToRender, getItem, getItemCount {'}'}
          </ThemedText>
        </View>
      )}

      {/* Lista virtualizada */}
      <VirtualizedList
        data={items}
        renderItem={renderItem}
        getItemCount={getItemCount}
        getItem={getItem}
        keyExtractor={(item: ItemNumerico) => item.key}
        ItemSeparatorComponent={ItemSeparator}
        windowSize={11}
        maxToRenderPerBatch={15}
        initialNumToRender={12}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={[styles.listHeaderText, { color: theme.icon }]}>
              Mostrando {ITEMS_TOTAL} elementos virtualizados
            </Text>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: theme.icon }]}>
              ✓ {ITEMS_TOTAL} items cargados eficientemente
            </Text>
          </View>
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
    lineHeight: 20,
  },
  infoButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  infoButtonText: {
    fontSize: 14,
    color: '#0a7ea4',
    fontWeight: '600',
  },
  infoPanel: {
    marginHorizontal: 20,
    padding: 14,
    borderRadius: 10,
    marginBottom: 8,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1565C0',
    marginBottom: 6,
  },
  infoText: {
    fontSize: 13,
    color: '#333',
    lineHeight: 19,
    marginBottom: 4,
  },
  listContent: {
    paddingBottom: 20,
  },
  listHeader: {
    padding: 12,
    alignItems: 'center',
  },
  listHeaderText: {
    fontSize: 13,
    fontWeight: '500',
  },
  separator: {
    height: 1,
    marginHorizontal: 12,
  },
  footer: {
    padding: 16,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
  },
});
