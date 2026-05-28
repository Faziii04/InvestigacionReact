/**
 * Datos de ejemplo para los componentes de lista.
 * Contiene datos para FlatList, SectionList y VirtualizedList.
 */

// ─── Interfaces ───────────────────────────────────────────────────────────────

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: 'Admin' | 'Editor' | 'Usuario';
  activo: boolean;
}

export interface Fruta {
  id: number;
  nombre: string;
  precio: number;
  color: string;
}

export interface CategoriaFrutas {
  title: string;
  data: Fruta[];
}

// ─── Datos para FlatList ──────────────────────────────────────────────────────

export const USUARIOS: Usuario[] = [
  { id: 1, nombre: 'Ana García', email: 'ana@ejemplo.com', rol: 'Admin', activo: true },
  { id: 2, nombre: 'Carlos López', email: 'carlos@ejemplo.com', rol: 'Editor', activo: true },
  { id: 3, nombre: 'María Rodríguez', email: 'maria@ejemplo.com', rol: 'Usuario', activo: false },
  { id: 4, nombre: 'Pedro Martínez', email: 'pedro@ejemplo.com', rol: 'Editor', activo: true },
  { id: 5, nombre: 'Laura Sánchez', email: 'laura@ejemplo.com', rol: 'Usuario', activo: true },
  { id: 6, nombre: 'Diego Fernández', email: 'diego@ejemplo.com', rol: 'Usuario', activo: false },
  { id: 7, nombre: 'Sofía Torres', email: 'sofia@ejemplo.com', rol: 'Admin', activo: true },
  { id: 8, nombre: 'Jorge Ramírez', email: 'jorge@ejemplo.com', rol: 'Editor', activo: true },
  { id: 9, nombre: 'Valentina Díaz', email: 'valentina@ejemplo.com', rol: 'Usuario', activo: true },
  { id: 10, nombre: 'Andrés Morales', email: 'andres@ejemplo.com', rol: 'Usuario', activo: false },
  { id: 11, nombre: 'Camila Ortiz', email: 'camila@ejemplo.com', rol: 'Editor', activo: true },
  { id: 12, nombre: 'Fernando Castillo', email: 'fernando@ejemplo.com', rol: 'Admin', activo: true },
];

// ─── Datos para SectionList ───────────────────────────────────────────────────

export const FRUTAS_POR_CATEGORIA: CategoriaFrutas[] = [
  {
    title: '🍊 Cítricos',
    data: [
      { id: 1, nombre: 'Naranja', precio: 2.5, color: '#FFA500' },
      { id: 2, nombre: 'Limón', precio: 1.8, color: '#FFF44F' },
      { id: 3, nombre: 'Toronja', precio: 3.0, color: '#FF6B6B' },
      { id: 4, nombre: 'Mandarina', precio: 2.2, color: '#FF8C00' },
    ],
  },
  {
    title: '🍌 Tropicales',
    data: [
      { id: 5, nombre: 'Banana', precio: 1.5, color: '#FFE135' },
      { id: 6, nombre: 'Mango', precio: 3.5, color: '#FFD700' },
      { id: 7, nombre: 'Piña', precio: 4.0, color: '#FFD700' },
      { id: 8, nombre: 'Papaya', precio: 3.2, color: '#FF6F00' },
    ],
  },
  {
    title: '🍎 Frutas del Bosque',
    data: [
      { id: 9, nombre: 'Fresa', precio: 4.5, color: '#FF0000' },
      { id: 10, nombre: 'Arándano', precio: 5.0, color: '#4B0082' },
      { id: 11, nombre: 'Mora', precio: 4.8, color: '#8B008B' },
      { id: 12, nombre: 'Cereza', precio: 6.0, color: '#DC143C' },
    ],
  },
  {
    title: '🍇 Otras',
    data: [
      { id: 13, nombre: 'Uva', precio: 3.8, color: '#6F2DA8' },
      { id: 14, nombre: 'Sandía', precio: 5.5, color: '#2E8B57' },
      { id: 15, nombre: 'Melón', precio: 4.2, color: '#FFD700' },
    ],
  },
];

// ─── Datos para VirtualizedList ───────────────────────────────────────────────

export interface ItemNumerico {
  key: string;
  valor: number;
  etiqueta: string;
  descripcion: string;
}

/**
 * Genera un array de items numéricos para VirtualizedList.
 * @param cantidad Número de items a generar
 */
export function generarItemsNumericos(cantidad: number = 1000): ItemNumerico[] {
  const items: ItemNumerico[] = [];
  for (let i = 1; i <= cantidad; i++) {
    items.push({
      key: `item-${i}`,
      valor: i,
      etiqueta: `Elemento #${i}`,
      descripcion: `Descripción detallada del elemento número ${i}. Este texto es más largo para demostrar cómo VirtualizedList maneja contenido de tamaño variable.`,
    });
  }
  return items;
}
