import { FragmentBasico } from '@/components/fragments/fragment-basico';
import { FragmentLista } from '@/components/fragments/fragment-lista';
import { FragmentTabla } from '@/components/fragments/fragment-tabla';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useThemeColor } from '@/hooks/use-theme-color';
import React from 'react';
import { ScrollView, StyleSheet, View, useColorScheme } from 'react-native';

/**
 * Pantalla que demuestra los diferentes usos de React.Fragment.
 *
 * React.Fragment es un componente que permite agrupar múltiples elementos
 * hijos sin agregar nodos extra al árbol de renderizado.
 *
 * Tipos de Fragment:
 * 1. <></> — Shorthand (no acepta key ni props)
 * 2. <React.Fragment> — Completo (acepta key)
 * 3. <React.Fragment key={id}> — Con key para listas
 *
 * Aplicaciones:
 * - Agrupar elementos sin View/div extra
 * - Listas con .map() que necesitan key
 * - Estructuras de tabla donde no se permite div intermedio
 * - Componentes que retornan múltiples elementos raíz
 */
export default function FragmentsScreen() {
  const backgroundColor = useThemeColor({}, 'background');
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <ThemedView style={[styles.container, { backgroundColor }]}>
      {/* Encabezado */}
      <View style={styles.header}>
        <ThemedText type="title">🧩 Fragmentos (React.Fragment)</ThemedText>
        <ThemedText style={styles.subtitle}>
          Los Fragmentos permiten agrupar elementos hijos sin agregar nodos
          extra al árbol de renderizado. Son esenciales para mantener un DOM
          limpio y evitar View innecesarios.
        </ThemedText>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}>
        {/* Tarjeta de tipos de Fragment */}
        <View style={[styles.tiposCard, { backgroundColor: colorScheme === 'dark' ? '#4A148C33' : '#F3E5F5' }]}>
          <ThemedText type="defaultSemiBold">
            📌 Tipos de Fragment en React
          </ThemedText>
          <View style={styles.tipoItem}>
            <ThemedText style={styles.tipoNombre}>
              {'<>...</>'} (Shorthand)
            </ThemedText>
            <ThemedText style={styles.tipoDesc}>
              Sintaxis corta. No acepta key ni ninguna prop. Ideal para
              agrupaciones simples.
            </ThemedText>
          </View>
          <View style={styles.tipoItem}>
            <ThemedText style={styles.tipoNombre}>
              {'<React.Fragment>...</React.Fragment>'}
            </ThemedText>
            <ThemedText style={styles.tipoDesc}>
              Sintaxis completa. Acepta la prop key. Necesaria en listas con
              .map().
            </ThemedText>
          </View>
          <View style={styles.tipoItem}>
            <ThemedText style={styles.tipoNombre}>
              {'<React.Fragment key={id}>'}
            </ThemedText>
            <ThemedText style={styles.tipoDesc}>
              Fragment con key. Se usa dentro de .map() para darle a React una
              clave única sin agregar un wrapper.
            </ThemedText>
          </View>
        </View>

        {/* Ejemplos prácticos */}
        <ThemedText type="defaultSemiBold" style={styles.ejemplosTitle}>
          🎯 Ejemplos Prácticos
        </ThemedText>

        <FragmentBasico />
        <FragmentLista />
        <FragmentTabla />

        {/* Resumen final */}
        <View style={[styles.resumenCard, { backgroundColor: colorScheme === 'dark' ? '#1B5E2033' : '#E8F5E9' }]}>
          <ThemedText type="defaultSemiBold">✅ Resumen</ThemedText>
          <ThemedText style={styles.resumenText}>
            Usa Fragment cuando necesites agrupar elementos pero no quieras
            agregar un View contenedor. Esto mantiene el árbol de componentes
            más limpio, mejora el rendimiento (menos nodos) y evita problemas
            de layout con Flexbox.
          </ThemedText>
        </View>
      </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 40,
  },
  tiposCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  tipoItem: {
    marginTop: 12,
    paddingLeft: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#9C27B0',
  },
  tipoNombre: {
    fontSize: 14,
    fontWeight: '700',
    color: '#6A1B9A',
    fontFamily: 'monospace',
    marginBottom: 2,
  },
  tipoDesc: {
    fontSize: 13,
    color: '#555',
    lineHeight: 18,
  },
  ejemplosTitle: {
    fontSize: 16,
    marginBottom: 12,
  },
  resumenCard: {
    borderRadius: 12,
    padding: 16,
    marginTop: 4,
  },
  resumenText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginTop: 8,
  },
});
