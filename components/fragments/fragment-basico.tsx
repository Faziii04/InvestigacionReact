import { Colors } from '@/constants/theme';
import React from 'react';
import { StyleSheet, Text, View, useColorScheme } from 'react-native';

/**
 * FragmentBásico - Ejemplo 1: Uso básico de React.Fragment
 *
 * React.Fragment (<>...</>) permite agrupar múltiples elementos
 * hijos sin agregar nodos extra al DOM/árbol de renderizado.
 *
 * Sin Fragment, cada grupo necesitaría un <View> wrapper,
 * lo que agregaría divs/view innecesarios al layout.
 */
export function FragmentBasico() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>🔹 Fragment Básico</Text>
      <Text style={[styles.description, { color: theme.icon }]}>
        Los Fragmentos agrupan elementos sin agregar vistas extras al árbol de
        renderizado. A continuación, 3 textos se renderizan sin un View contenedor:
      </Text>

      {/*
        ⬇️ ESTO usa Fragment - los 3 Text NO están envueltos en un View extra
        Si inspeccionas el DOM/árbol, verás solo los Text, sin un nodo intermedio
      */}
      <>
        <Text style={[styles.item, { color: theme.text, borderLeftColor: '#4ECDC4' }]}>
          • Elemento 1 - Sin View wrapper
        </Text>
        <Text style={[styles.item, { color: theme.text, borderLeftColor: '#4ECDC4' }]}>
          • Elemento 2 - Sin View wrapper
        </Text>
        <Text style={[styles.item, { color: theme.text, borderLeftColor: '#4ECDC4' }]}>
          • Elemento 3 - Sin View wrapper
        </Text>
      </>

      <Text style={[styles.note, { color: theme.icon, backgroundColor: colorScheme === 'dark' ? '#1B5E2033' : '#F0FDF4' }]}>
        💡 Los 3 elementos de arriba están agrupados con {'<></>'} (Fragment).
        No hay un View contenedor entre ellos y este texto explicativo.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  item: {
    fontSize: 15,
    paddingVertical: 4,
    paddingLeft: 8,
    borderLeftWidth: 3,
    marginBottom: 4,
  },
  note: {
    fontSize: 13,
    fontStyle: 'italic',
    marginTop: 12,
    padding: 8,
    borderRadius: 8,
  },
});
