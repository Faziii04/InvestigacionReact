import { Colors } from '@/constants/theme';
import React from 'react';
import { StyleSheet, Text, View, useColorScheme } from 'react-native';

// Datos de ejemplo para la lista
const LENGUAJES = [
  { id: 1, nombre: 'JavaScript', tipo: 'Frontend/Backend' },
  { id: 2, nombre: 'Python', tipo: 'Backend/Ciencia de Datos' },
  { id: 3, nombre: 'TypeScript', tipo: 'Frontend/Backend' },
  { id: 4, nombre: 'Rust', tipo: 'Sistemas' },
  { id: 5, nombre: 'Go', tipo: 'Backend' },
];

/**
 * FragmentLista - Ejemplo 2: Fragment con key en listas (map)
 *
 * Cuando usamos .map() para renderizar listas de elementos,
 * React requiere una prop "key" en cada elemento.
 *
 * React.Fragment acepta la prop "key", a diferencia del shorthand <>.
 * Esto es útil cuando NO queremos un elemento wrapper (como <View>)
 * pero necesitamos proporcionar una key.
 */
export function FragmentLista() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>🔸 Fragment con Key en Listas</Text>
      <Text style={[styles.description, { color: theme.icon }]}>
        Cuando usamos .map(), React requiere una key única. Podemos usar
        React.Fragment con key para evitar wrappers innecesarios:
      </Text>

      {/*
        ⬇️ Cada item se renderiza con React.Fragment key={id}
        En lugar de envolver cada fila en un <View> extra,
        usamos Fragment para mantener el árbol limpio.
      */}
      {LENGUAJES.map((lenguaje) => (
        <React.Fragment key={lenguaje.id}>
          <View style={styles.fila}>
            <Text style={[styles.nombre, { color: theme.text }]}>{lenguaje.nombre}</Text>
            <Text style={[styles.tipo, { color: theme.icon, backgroundColor: colorScheme === 'dark' ? '#333' : '#F0F0F0' }]}>
              {lenguaje.tipo}
            </Text>
          </View>
          <View style={[styles.separator, { backgroundColor: colorScheme === 'dark' ? '#333' : '#eee' }]} />
        </React.Fragment>
      ))}

      <Text style={[styles.note, { color: theme.icon, backgroundColor: colorScheme === 'dark' ? '#E6510033' : '#FFF3E0' }]}>
        💡 Cada fila usa {'<React.Fragment key={id}>'} en lugar de {'<View>'}.
        Esto evita un nivel extra de anidación en el árbol de componentes.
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
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  nombre: {
    fontSize: 16,
    fontWeight: '600',
  },
  tipo: {
    fontSize: 13,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  separator: {
    height: 1,
  },
  note: {
    fontSize: 13,
    fontStyle: 'italic',
    marginTop: 12,
    padding: 8,
    borderRadius: 8,
  },
});
