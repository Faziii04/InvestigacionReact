import { Colors } from '@/constants/theme';
import React from 'react';
import { StyleSheet, Text, View, useColorScheme } from 'react-native';

// Datos de ejemplo para la tabla
const PRODUCTOS = [
  { id: 1, producto: 'Laptop', precio: '$1,200', stock: 15 },
  { id: 2, producto: 'Monitor', precio: '$350', stock: 8 },
  { id: 3, producto: 'Teclado', precio: '$80', stock: 25 },
  { id: 4, producto: 'Mouse', precio: '$45', stock: 30 },
];

/**
 * FragmentTabla - Ejemplo 3: Fragment en estructuras de tabla/rejilla
 *
 * En HTML, no puedes poner un <div> dentro de una <table> directamente.
 * React.Fragment es perfecto para estos casos porque agrupa elementos
 * sin agregar un nodo DOM intermedio.
 */
export function FragmentTabla() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>🔹 Fragment en Estructuras de Tabla</Text>
      <Text style={[styles.description, { color: theme.icon }]}>
        Fragment es ideal para estructuras donde no se permite un contenedor
        intermedio. Cada fila de esta tabla usa Fragment para agrupar celdas:
      </Text>

      {/* Encabezado de la tabla */}
      <View style={[styles.tableHeader, { backgroundColor: colorScheme === 'dark' ? '#1e1e1e' : '#f0f0f0' }]}>
        <Text style={[styles.headerCell, { color: theme.icon }]}>Producto</Text>
        <Text style={[styles.headerCell, styles.colPrecio, { color: theme.icon }]}>Precio</Text>
        <Text style={[styles.headerCell, styles.colStock, { color: theme.icon }]}>Stock</Text>
      </View>

      {/*
        ⬇️ Cada fila usa React.Fragment en lugar de <View>
        para mantener la estructura plana de la tabla.
      */}
      {PRODUCTOS.map((producto) => (
        <React.Fragment key={producto.id}>
          <View style={styles.tableRow}>
            <Text style={[styles.cell, styles.colProducto, { color: theme.text }]}>
              {producto.producto}
            </Text>
            <Text style={[styles.cell, styles.colPrecio, { color: theme.text }]}>
              {producto.precio}
            </Text>
            <Text
              style={[
                styles.cell,
                styles.colStock,
                { color: producto.stock < 10 ? '#C62828' : '#2E7D32' },
              ]}>
              {producto.stock}
            </Text>
          </View>
          {producto.id < PRODUCTOS.length && (
            <View style={[styles.rowSeparator, { backgroundColor: colorScheme === 'dark' ? '#333' : '#f0f0f0' }]} />
          )}
        </React.Fragment>
      ))}

      <Text style={[styles.note, { color: theme.icon, backgroundColor: colorScheme === 'dark' ? '#1565C033' : '#E3F2FD' }]}>
        💡 En HTML real, {'<React.Fragment>'} permite estructurar {'<tr>'} o
        {'<td>'} sin violar las reglas de anidación de {'<table>'}. En React
        Native, es útil para cualquier agrupación donde un View extra rompería
        el layout (como en Flexbox con gap, o layouts complejos).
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
  tableHeader: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 4,
  },
  headerCell: {
    fontSize: 13,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  cell: {
    fontSize: 15,
  },
  colProducto: {
    flex: 2,
  },
  colPrecio: {
    flex: 1,
    textAlign: 'center',
  },
  colStock: {
    flex: 1,
    textAlign: 'right',
    fontWeight: '600',
  },
  rowSeparator: {
    height: 1,
    marginLeft: 8,
  },
  note: {
    fontSize: 13,
    fontStyle: 'italic',
    marginTop: 12,
    padding: 8,
    borderRadius: 8,
  },
});
