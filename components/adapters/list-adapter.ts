/**
 * ListAdapter - Clase genérica que implementa el patrón Adapter para listas.
 *
 * El patrón Adapter separa la lógica de manejo de datos de la presentación.
 * Esta clase encapsula operaciones comunes como filtrado, ordenamiento,
 * y manipulación de items, permitiendo que los componentes de UI
 * se enfoquen únicamente en renderizar.
 *
 * @template T Tipo de los items en la lista
 */
export class ListAdapter<T extends { id: number | string }> {
  private items: T[];
  private filteredItems: T[];
  private filterFn?: (item: T, query: string) => boolean;
  private currentQuery: string = '';

  /**
   * @param items Array inicial de items
   * @param filterFn Función opcional para filtrar items
   */
  constructor(items: T[], filterFn?: (item: T, query: string) => boolean) {
    this.items = [...items];
    this.filteredItems = [...items];
    this.filterFn = filterFn;
  }

  // ─── Getters ─────────────────────────────────────────────────────────────

  /** Retorna todos los items (sin filtro) */
  getItems(): T[] {
    return [...this.items];
  }

  /** Retorna los items filtrados actualmente */
  getFilteredItems(): T[] {
    return [...this.filteredItems];
  }

  /** Cantidad de items después del filtro */
  getCount(): number {
    return this.filteredItems.length;
  }

  /** Cantidad total de items (sin filtro) */
  getTotalCount(): number {
    return this.items.length;
  }

  /** Obtiene un item por su índice en la lista filtrada */
  getItem(index: number): T | undefined {
    return this.filteredItems[index];
  }

  // ─── Filtrado ────────────────────────────────────────────────────────────

  /**
   * Filtra los items usando la función de filtrado proporcionada.
   * @param query Texto de búsqueda
   * @returns Items filtrados
   */
  filter(query: string): T[] {
    this.currentQuery = query;
    if (!query.trim() || !this.filterFn) {
      this.filteredItems = [...this.items];
    } else {
      this.filteredItems = this.items.filter((item) =>
        this.filterFn!(item, query.toLowerCase())
      );
    }
    return this.getFilteredItems();
  }

  /** Limpia el filtro actual */
  clearFilter(): void {
    this.currentQuery = '';
    this.filteredItems = [...this.items];
  }

  // ─── Ordenamiento ────────────────────────────────────────────────────────

  /**
   * Ordena los items filtrados usando una función de comparación.
   * @param compareFn Función de comparación (similar a Array.sort)
   */
  sort(compareFn: (a: T, b: T) => number): void {
    this.filteredItems.sort(compareFn);
  }

  // ─── Manipulación de Items ───────────────────────────────────────────────

  /** Agrega un nuevo item a la lista */
  addItem(item: T): void {
    this.items.push(item);
    this.filter(this.currentQuery);
  }

  /** Elimina un item por su índice en la lista original */
  removeItem(index: number): T | undefined {
    const removed = this.items.splice(index, 1)[0];
    this.filter(this.currentQuery);
    return removed;
  }

  /** Elimina un item por su id */
  removeById(id: number | string): T | undefined {
    const index = this.items.findIndex((item) => item.id === id);
    if (index !== -1) {
      return this.removeItem(index);
    }
    return undefined;
  }

  /** Actualiza un item existente */
  updateItem(id: number | string, updates: Partial<T>): T | undefined {
    const item = this.items.find((item) => item.id === id);
    if (item) {
      Object.assign(item, updates);
      this.filter(this.currentQuery);
      return item;
    }
    return undefined;
  }

  // ─── Transformación ──────────────────────────────────────────────────────

  /**
   * Transforma los items usando una función de mapeo.
   * Similar a Array.map() pero sobre los items filtrados.
   */
  map<R>(fn: (item: T, index: number) => R): R[] {
    return this.filteredItems.map(fn);
  }

  // ─── Estadísticas ────────────────────────────────────────────────────────

  /** Verifica si la lista filtrada está vacía */
  isEmpty(): boolean {
    return this.filteredItems.length === 0;
  }

  /** Obtiene el query de búsqueda actual */
  getCurrentQuery(): string {
    return this.currentQuery;
  }
}
