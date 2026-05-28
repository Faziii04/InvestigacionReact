import { Colors } from '@/constants/theme';
import type { Usuario } from '@/data/sample-data';
import React from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';

interface FlatListItemProps {
  usuario: Usuario;
  index: number;
}

/**
 * Componente que renderiza un item individual para FlatList.
 * Soporta modo oscuro/claro automáticamente.
 */
export function FlatListItem({ usuario, index }: FlatListItemProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const colorRol =
    usuario.rol === 'Admin'
      ? '#FF6B6B'
      : usuario.rol === 'Editor'
        ? '#4ECDC4'
        : '#45B7D1';

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Avatar circular con inicial */}
      <View style={[styles.avatar, { backgroundColor: colorRol }]}>
        <Text style={styles.avatarText}>
          {usuario.nombre.charAt(0).toUpperCase()}
        </Text>
      </View>

      {/* Información del usuario */}
      <View style={styles.info}>
        <Text style={[styles.nombre, { color: theme.text }]}>{usuario.nombre}</Text>
        <Text style={[styles.email, { color: theme.icon }]}>{usuario.email}</Text>
        <View style={styles.badges}>
          <View style={[styles.badge, { backgroundColor: colorRol + '33' }]}>
            <Text style={[styles.badgeText, { color: colorRol }]}>
              {usuario.rol}
            </Text>
          </View>
          {usuario.activo ? (
            <View style={[styles.badge, styles.activoBadge]}>
              <Text style={styles.activoText}>Activo</Text>
            </View>
          ) : (
            <View style={[styles.badge, styles.inactivoBadge]}>
              <Text style={styles.inactivoText}>Inactivo</Text>
            </View>
          )}
        </View>
      </View>

      {/* Número de índice */}
      <Text style={[styles.index, { color: theme.icon }]}>#{index + 1}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginHorizontal: 12,
    marginVertical: 4,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  info: {
    flex: 1,
  },
  nombre: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  email: {
    fontSize: 13,
    marginBottom: 6,
  },
  badges: {
    flexDirection: 'row',
    gap: 6,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  activoBadge: {
    backgroundColor: '#E8F5E9',
  },
  activoText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2E7D32',
  },
  inactivoBadge: {
    backgroundColor: '#FFEBEE',
  },
  inactivoText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#C62828',
  },
  index: {
    fontSize: 12,
    marginLeft: 8,
  },
});
