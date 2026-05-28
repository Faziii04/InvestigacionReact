import { ListAdapter } from '@/components/adapters/list-adapter';
import { FlatListItem } from '@/components/list-items/flat-list-item';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import type { Usuario } from '@/data/sample-data';
import { USUARIOS } from '@/data/sample-data';
import { useThemeColor } from '@/hooks/use-theme-color';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';

/**
 * Pantalla principal que demuestra FlatList + el patrón Adapter.
 *
 * FlatList es el componente principal de React Native para listas planas.
 * Características:
 * - Virtualización automática (solo renderiza items visibles)
 * - Soporte para pull-to-refresh
 * - Header/Footer personalizados
 * - Separadores entre items
 * - Estado vacío personalizado
 *
 * El Adapter (ListAdapter) separa la lógica de datos de la UI,
 * permitiendo filtrar, ordenar y manipular datos de forma limpia.
 */

// Creamos una instancia del Adapter con los datos de usuarios
// El adapter maneja filtrado por nombre, email o rol
const adapter = new ListAdapter<Usuario>(USUARIOS, (usuario, query) => {
  return (
    usuario.nombre.toLowerCase().includes(query) ||
    usuario.email.toLowerCase().includes(query) ||
    usuario.rol.toLowerCase().includes(query)
  );
});

export default function HomeScreen() {
  const backgroundColor = useThemeColor({}, 'background');
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState<Usuario[]>(
    adapter.getFilteredItems()
  );
  const [sortAsc, setSortAsc] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const inputRef = useRef<TextInput>(null);

  // Maneja el cambio en el campo de búsqueda
  const handleSearch = useCallback((text: string) => {
    setSearchQuery(text);
    const results = adapter.filter(text);
    setFilteredData([...results]);
  }, []);

  // Alterna el ordenamiento por nombre
  const toggleSort = useCallback(() => {
    setSortAsc((prev) => {
      const newSort = !prev;
      adapter.sort((a, b) =>
        newSort
          ? a.nombre.localeCompare(b.nombre)
          : b.nombre.localeCompare(a.nombre)
      );
      setFilteredData([...adapter.getFilteredItems()]);
      return newSort;
    });
  }, []);

  // Simula pull-to-refresh
  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      adapter.clearFilter();
      setSearchQuery('');
      setFilteredData([...adapter.getItems()]);
      setRefreshing(false);
    }, 1000);
  }, []);

  // Renderiza cada item de la lista
  const renderItem = useCallback(
    ({ item, index }: { item: Usuario; index: number }) => (
      <FlatListItem usuario={item} index={index} />
    ),
    []
  );

  // Key extractor
  const keyExtractor = useCallback((item: Usuario) => item.id.toString(), []);

  // Separador entre items
  const ItemSeparator = useMemo(() => () => <View style={styles.separator} />, []);

  // Encabezado de la lista (estadísticas)
  const ListHeader = useMemo(
    () => (
      <View style={styles.listHeader}>
        <Text style={[styles.listHeaderText, { color: theme.icon }]}>
          {filteredData.length} de {adapter.getTotalCount()} usuarios
          {searchQuery ? ` (filtrados por "${searchQuery}")` : ''}
        </Text>
      </View>
    ),
    [filteredData.length, searchQuery, theme.icon]
  );

  // Componente para cuando no hay resultados
  const ListEmpty = useMemo(
    () => (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🔍</Text>
        <Text style={[styles.emptyTitle, { color: theme.text }]}>Sin resultados</Text>
        <Text style={[styles.emptyText, { color: theme.icon }]}>
          No se encontraron usuarios que coincidan con "{searchQuery}"
        </Text>
        <TouchableOpacity
          style={styles.clearButton}
          onPress={() => handleSearch('')}>
          <Text style={styles.clearButtonText}>Limpiar búsqueda</Text>
        </TouchableOpacity>
      </View>
    ),
    [searchQuery, handleSearch, theme]
  );

  return (
    <ThemedView style={[styles.container, { backgroundColor }]}>
      {/* Encabezado */}
      <View style={styles.header}>
        <ThemedText type="title">📱 FlatList + Adapter</ThemedText>
        <ThemedText style={styles.subtitle}>
          Lista virtualizada con búsqueda y ordenamiento usando el patrón
          Adapter para separar la lógica de datos de la presentación.
        </ThemedText>
      </View>

      {/* Barra de búsqueda y controles */}
      <View style={styles.controls}>
        <View style={[styles.searchContainer, { backgroundColor: theme.background, borderColor: colorScheme === 'dark' ? '#444' : '#e0e0e0' }]}>
          <Text style={styles.searchIcon}>🔎</Text>
          <TextInput
            ref={inputRef}
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Buscar por nombre, email o rol..."
            placeholderTextColor={theme.icon}
            value={searchQuery}
            onChangeText={handleSearch}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Text style={[styles.clearIcon, { color: theme.icon }]}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity style={styles.sortButton} onPress={toggleSort}>
          <Text style={styles.sortButtonText}>
            {sortAsc ? '↑ A-Z' : '↓ Z-A'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Lista principal */}
      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        initialNumToRender={8}
        maxToRenderPerBatch={10}
        windowSize={11}
      />

      {/* Leyenda de props importantes */}
      <View style={[styles.propsLegend, { backgroundColor: colorScheme === 'dark' ? '#1e1e1e' : '#f8f9fa', borderTopColor: colorScheme === 'dark' ? '#333' : '#e0e0e0' }]}>
        <ThemedText type="defaultSemiBold">⚙️ Props clave de FlatList:</ThemedText>
        <ThemedText style={styles.propItem}>
          • data — Array de datos a renderizar
        </ThemedText>
        <ThemedText style={styles.propItem}>
          • renderItem — Función que retorna el componente por item
        </ThemedText>
        <ThemedText style={styles.propItem}>
          • keyExtractor — Extrae key única de cada item
        </ThemedText>
        <ThemedText style={styles.propItem}>
          • refreshing / onRefresh — Pull-to-refresh
        </ThemedText>
        <ThemedText style={styles.propItem}>
          • ListEmptyComponent — Estado cuando no hay datos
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
  controls: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 14,
  },
  clearIcon: {
    fontSize: 16,
    padding: 4,
  },
  sortButton: {
    backgroundColor: '#0a7ea4',
    borderRadius: 10,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  sortButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 20,
  },
  listHeader: {
    padding: 12,
    paddingHorizontal: 20,
  },
  listHeaderText: {
    fontSize: 13,
    fontWeight: '500',
  },
  separator: {
    height: 1,
    backgroundColor: 'transparent',
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
  },
  clearButton: {
    backgroundColor: '#0a7ea4',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  clearButtonText: {
    color: '#fff',
    fontWeight: '600',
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
