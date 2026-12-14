// CATÁLOGO DE EDIFICIOS: integra Ordenamiento (U2) + Búsqueda binaria (U2) en la aplicación.
//  - Carga edificios.ndjson por stream (cargador existente).
//  - Ordena por altura con MergeSort propio (sin .sort()).
//  - Consulta por altura con búsqueda binaria (primera posición, maneja duplicados): O(log n).
//  - Consulta por id con búsqueda binaria sobre el arreglo original (ids 1..n ya ordenados).
import { cargarEdificiosLista } from '../datos/cargador-stream.js';
import { ordenarEdificios } from '../ordenamiento/index.js';

// Primera posición i con arr[i][campo] >= valor (o > valor si estricto). Devuelve { pos, comparaciones }.
function primeraPosicion(arr, campo, valor, estricto = false) {
  let bajo = 0, alto = arr.length, comparaciones = 0;
  while (bajo < alto) {
    const medio = (bajo + alto) >>> 1;
    comparaciones++;
    const v = arr[medio][campo];
    if (estricto ? v <= valor : v < valor) bajo = medio + 1; else alto = medio;
  }
  return { pos: bajo, comparaciones };
}

export class CatalogoEdificios {
  constructor(registros) {
    this.porId = registros;                                                         // ya viene en orden de id
    this.porAltura = ordenarEdificios(registros, [{ campo: 'altura' }], 'merge');   // ascendente
    this.n = registros.length;
  }

  static async cargar(rutaNdjson) {
    return new CatalogoEdificios(await cargarEdificiosLista(rutaNdjson));
  }

  // Edificios con altura estrictamente mayor a h (los más altos primero, máximo 'limite').
  masAltosQue(h, limite = 50) {
    const { pos, comparaciones } = primeraPosicion(this.porAltura, 'altura', h, true);
    const total = this.n - pos;
    const resultado = [];
    for (let i = this.n - 1; i >= pos && resultado.length < limite; i--) resultado.push(this.porAltura[i]);
    return { total, comparaciones, resultado };
  }

  // Edificios con altura exactamente igual a h (duplicados incluidos).
  conAltura(h) {
    const a = primeraPosicion(this.porAltura, 'altura', h, false);
    const b = primeraPosicion(this.porAltura, 'altura', h, true);
    return { total: b.pos - a.pos, comparaciones: a.comparaciones + b.comparaciones, resultado: this.porAltura.slice(a.pos, b.pos) };
  }

  // Un edificio por id.
  porCodigo(id) {
    const { pos, comparaciones } = primeraPosicion(this.porId, 'id', id, false);
    const e = this.porId[pos];
    return { encontrado: !!e && e.id === id, comparaciones, registro: e && e.id === id ? e : null };
  }
}
