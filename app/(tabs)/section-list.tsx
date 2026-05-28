import { SectionHeader } from '@/components/list-items/section-header';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import type { Fruta } from '@/data/sample-data';
import { FRUTAS_POR_CATEGORIA } from '@/data/sample-data';
import { useThemeColor } from '@/hooks/use-theme-color';
import React, { useCallback, useMemo } from 'react';
import { SectionList, StyleSheet, Text, useColorScheme, View } from 'react-native';

/**
 * Pantalla que demuestra el uso de SectionList.
 *
 * SectionList es un componente de React Native para renderizar listas
 * seccionadas con encabezados. Es ideal para:
 * - Listas con categorías o grupos
 * - Directorios telefónicos (A-Z)
 * - Menús categorizados
 * - Cualquier dato que necesite agrupación visual
 *
 * Props clave:
 * - sections: Array de { title, data }
 * - renderItem: Función para renderizar cada item
 * - renderSectionHeader: Función para renderizar el encabezado de sección
 * - stickySectionHeadersEnabled: Si los headers se quedan fijos al hacer scroll
 */
export default function SectionListScreen() {
  const backgroundColor = useThemeColor({}, 'background');
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  // Renderiza cada fruta individual
  const renderFruta = useCallback(({ item }: { item: Fruta }) => (
    <View style={[styles.frutaItem, { backgroundColor: theme.background }]}>
      {/* Indicador de color */}
      <View style={[styles.colorDot, { backgroundColor: item.color }]} />
      <View style={styles.frutaInfo}>
        <Text style={[styles.frutaNombre, { color: theme.text }]}>{item.nombre}</Text>
        <Text style={[styles.frutaPrecio, { color: theme.icon }]}>${item.precio.toFixed(2)} / kg</Text>
      </View>
      <View style={[styles.precioBadge, { backgroundColor: item.color + '22' }]}>
        <Text style={[styles.precioText, { color: item.color }]}>
          ${item.precio.toFixed(2)}
        </Text>
      </View>
    </View>
  ), [theme]);

  // Renderiza el encabezado de cada sección
  const renderHeader = useCallback(
    ({ section }: { section: { title: string } }) => (
      <SectionHeader title={section.title} />
    ),
    []
  );

  // Key extractor para las frutas
  const keyExtractor = useCallback((item: Fruta) => item.id.toString(), []);

  // Separador entre items
  const ItemSeparator = useMemo(
    () => () => <View style={[styles.separator, { backgroundColor: colorScheme === 'dark' ? '#333' : '#f0f0f0' }]} />,
    [colorScheme]
  );

  return (
    <ThemedView style={[styles.container, { backgroundColor }]}>
      {/* Encabezado explicativo */}
      <View style={styles.header}>
        <ThemedText type="title">📋 SectionList</ThemedText>
        <ThemedText style={styles.subtitle}>
          Lista seccionada con encabezados por categoría. Ideal para agrupar
          datos relacionados visualmente.
        </ThemedText>
      </View>

      {/* Lista seccionada */}
      <SectionList
        sections={FRUTAS_POR_CATEGORIA}
        renderItem={renderFruta}
        renderSectionHeader={renderHeader}
        keyExtractor={keyExtractor}
        ItemSeparatorComponent={ItemSeparator}
        stickySectionHeadersEnabled={true}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={
          <View style={styles.footer}>
            <ThemedText style={styles.footerText}>
              Total: {FRUTAS_POR_CATEGORIA.reduce((acc, s) => acc + s.data.length, 0)} frutas
              en {FRUTAS_POR_CATEGORIA.length} categorías
            </ThemedText>
          </View>
        }
      />

      {/* Leyenda de props importantes */}
      <View style={[styles.propsLegend, { backgroundColor: colorScheme === 'dark' ? '#1e1e1e' : '#f8f9fa', borderTopColor: colorScheme === 'dark' ? '#333' : '#e0e0e0' }]}>
        <ThemedText type="defaultSemiBold">⚙️ Props clave de SectionList:</ThemedText>
        <ThemedText style={styles.propItem}>
          • sections: {'{ title, data }[]'} — Datos agrupados
        </ThemedText>
        <ThemedText style={styles.propItem}>
          • renderSectionHeader — Renderiza cada encabezado
        </ThemedText>
        <ThemedText style={styles.propItem}>
          • stickySectionHeadersEnabled — Headers fijos al hacer scroll
        </ThemedText>
      </View>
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
  listContent: {
    paddingBottom: 20,
  },
  frutaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  frutaInfo: {
    flex: 1,
  },
  frutaNombre: {
    fontSize: 16,
    fontWeight: '500',
  },
  frutaPrecio: {
    fontSize: 12,
    marginTop: 2,
  },
  precioBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  precioText: {
    fontSize: 14,
    fontWeight: '700',
  },
  separator: {
    height: 1,
    marginLeft: 16,
  },
  footer: {
    padding: 16,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
  },
  propsLegend: {
    padding: 16,
    borderTopWidth: 1,
  },
  propItem: {
    fontSize: 12,
    marginTop: 4,
    lineHeight: 18,
  },
});
