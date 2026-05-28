import { Link } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ModalScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedText type="title">📚 Investigación: Componentes</ThemedText>

        <ThemedText style={styles.sectionTitle}>Temas cubiertos:</ThemedText>

        <ThemedText style={styles.topicTitle}>1. FlatList</ThemedText>
        <ThemedText style={styles.topicDesc}>
          Componente de lista plana con virtualización automática. Solo
          renderiza los items visibles en pantalla, lo que permite manejar
          listas grandes sin problemas de rendimiento.
        </ThemedText>

        <ThemedText style={styles.topicTitle}>2. SectionList</ThemedText>
        <ThemedText style={styles.topicDesc}>
          Lista seccionada con encabezados por categoría. Ideal para datos
          agrupados. Los encabezados pueden fijarse al hacer scroll.
        </ThemedText>

        <ThemedText style={styles.topicTitle}>3. VirtualizedList</ThemedText>
        <ThemedText style={styles.topicDesc}>
          Componente base de virtualización sobre el que se construyen FlatList
          y SectionList. Ofrece control fino sobre windowSize,
          maxToRenderPerBatch, etc.
        </ThemedText>

        <ThemedText style={styles.topicTitle}>4. Patrón Adapter</ThemedText>
        <ThemedText style={styles.topicDesc}>
          Clase genérica ListAdapter que encapsula la lógica de manejo de datos
          (filtrado, ordenamiento, CRUD) separándola de la capa de
          presentación. Similar al patrón Adapter de Android.
        </ThemedText>

        <ThemedText style={styles.topicTitle}>5. React.Fragment</ThemedText>
        <ThemedText style={styles.topicDesc}>
          Componente que agrupa elementos sin agregar nodos al DOM. Tipos:
          shorthand ({}), completo con key, y con key en listas. Aplicaciones:
          tablas, listas con map(), agrupación sin View extra.
        </ThemedText>

        <Link href="/" dismissTo style={styles.link}>
          <ThemedText type="link">Volver al inicio</ThemedText>
        </Link>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 12,
  },
  topicTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0a7ea4',
    marginTop: 16,
    marginBottom: 4,
  },
  topicDesc: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  link: {
    marginTop: 24,
    paddingVertical: 12,
    alignSelf: 'center',
  },
});
