// CUADRO COMPARATIVO DE RENDIMIENTO (Unidad 2): ordenamiento y búsqueda, con tiempo y nº de comparaciones.
// Uso: node pruebas/benchmark-cuadro-u2.js   →  imprime tablas Markdown y guarda pruebas/resultados/cuadro-u2.csv
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { mergeSort, quickSort, crearComparador } from '../server/ordenamiento/index.js';
import { insercionSort } from '../server/ordenamiento/insercion.js';
import { busquedaSecuencial } from '../busqueda/busqueda-secuencial.js';
import { busquedaBinaria } from '../busqueda/busqueda-binaria.js';
import { generarEdificios } from './datos-sinteticos.js';

const SEMILLA = 2026;
const mediana = (v) => { const s = [...v].sort((a, b) => a - b); return s[s.length >> 1]; };   // solo para estadística del informe
const filas = [];
const f2 = (x) => x.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const ent = (x) => x.toLocaleString('es', { useGrouping: true });

// ---------- 1) ORDENAMIENTO por altura ascendente ----------
const ALGOS = [['Inserción (simple)', insercionSort], ['MergeSort', mergeSort], ['QuickSort', quickSort]];
console.log('### Ordenamiento por altura (mediana de 3 repeticiones; inserción con 50.000: 1 repetición; datos sintéticos, semilla ' + SEMILLA + ')\n');
console.log('| Registros | Algoritmo | Tiempo (ms) | Comparaciones | n·log₂n (teórico) |');
console.log('|---:|---|---:|---:|---:|');
for (const n of [1000, 10000, 50000]) {
  const datos = generarEdificios(n, SEMILLA);
  for (const [nombre, ordenar] of ALGOS) {
    const tiempos = []; let comps = 0;
    const reps = nombre.startsWith('Inserción') && n >= 50000 ? 1 : 3;   // la simple tarda segundos con 50.000
    for (let r = 0; r < reps; r++) {
      let c = 0;
      const base = crearComparador([{ campo: 'altura' }]);
      const cmp = (a, b) => { c++; return base(a, b); };
      const t0 = performance.now(); ordenar(datos, cmp); tiempos.push(performance.now() - t0);
      comps = c;
    }
    const t = mediana(tiempos);
    console.log(`| ${ent(n)} | ${nombre} | ${f2(t)} | ${ent(comps)} | ${ent(Math.round(n * Math.log2(n)))} |`);
    filas.push(['ordenamiento', n, nombre, t.toFixed(3), comps]);
  }
}

// ---------- 2) BÚSQUEDA por id (arreglo ya ordenado) ----------
console.log('\n### Búsqueda por id (clave única, arreglo ordenado; 500 consultas con clave existente; promedio por consulta)\n');
console.log('| Registros | Método | Tiempo (µs) | Comparaciones | Teórico |');
console.log('|---:|---|---:|---:|---|');
for (const n of [1000, 50000, 500000]) {
  const ord = mergeSort(generarEdificios(n, SEMILLA), crearComparador([{ campo: 'id' }]));   // clave única: sin duplicados que adelanten la binaria
  const objetivos = Array.from({ length: 500 }, (_, i) => ord[(i * 7919 + 13) % n].id);   // claves existentes, repartidas
  for (const [nombre, buscar, teorico] of [
    ['Secuencial', busquedaSecuencial, 'O(n)'],
    ['Binaria', busquedaBinaria, `O(log n) ≈ ${Math.ceil(Math.log2(n))}`],
  ]) {
    let comps = 0;
    const t0 = performance.now();
    for (const o of objetivos) comps += buscar(ord, o, 'id').comparaciones;
    const us = ((performance.now() - t0) * 1000) / objetivos.length;
    const cp = comps / objetivos.length;
    console.log(`| ${ent(n)} | ${nombre} | ${f2(us)} | ${f2(cp)} | ${teorico} |`);
    filas.push(['busqueda', n, nombre, us.toFixed(3), cp.toFixed(1)]);
  }
}

const carpeta = fileURLToPath(new URL('./resultados/', import.meta.url));
fs.writeFileSync(carpeta + 'cuadro-u2.csv', 'tipo,registros,metodo,tiempo(ms|us),comparaciones\n' + filas.map((f) => f.join(',')).join('\n') + '\n');
console.log(`\nNode ${process.version} · ${new Date().toLocaleString('es-EC')} · guardado en pruebas/resultados/cuadro-u2.csv`);
