// Benchmark: cola de prioridad con Min-Heap vs. "versión simple" (arreglo + sort + shift).
// Ejecuta: npm run benchmark:heap     Guarda el resultado en pruebas/resultados/benchmark-heap.csv
import fs from 'node:fs';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { MinHeap } from '../server/estructuras/min-heap.js';

const REPS = 5;
const SOLO_HEAP = [100000, 500000];          // la versión simple tardaría demasiado
const TAMANOS = [1000, 5000, 20000, ...SOLO_HEAP];
const mediana = (v) => [...v].sort((a, b) => a - b)[v.length >> 1];

let semilla = 11;
const rnd = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;

// Trabajo parecido al de Dijkstra: se insertan nodos y, de vez en cuando, se saca el mejor.
function conHeap(claves) {
  const h = new MinHeap();
  let suma = 0;
  for (let i = 0; i < claves.length; i++) { h.push(claves[i], i); if (i % 2) suma += h.pop(); }
  while (h.tamano) suma += h.pop();
  return suma;
}
function conSort(claves) {
  const a = [];
  let suma = 0;
  for (let i = 0; i < claves.length; i++) {
    a.push({ c: claves[i], v: i });
    if (i % 2) { a.sort((x, y) => x.c - y.c); suma += a.shift().v; }
  }
  while (a.length) { a.sort((x, y) => x.c - y.c); suma += a.shift().v; }
  return suma;
}
function medir(f, claves) {
  const t = [];
  for (let r = 0; r < REPS; r++) { const t0 = performance.now(); f(claves); t.push(performance.now() - t0); }
  return mediana(t);
}

const filas = ['n,heap_ms,sort_shift_ms,veces_mas_rapido'];
console.log('Elementos   Min-Heap (ms)   sort+shift (ms)   Heap es ... veces más rápido');
for (const n of TAMANOS) {
  const claves = Array.from({ length: n }, () => rnd() * 1000);
  const th = medir(conHeap, claves);
  let ts = '', veces = '';
  if (!SOLO_HEAP.includes(n)) {
    if (conHeap(claves) !== conSort(claves)) throw new Error('Los dos métodos no coinciden');   // mismo resultado
    ts = medir(conSort, claves); veces = ts / th;
  }
  console.log(`${String(n).padStart(9)}   ${th.toFixed(3).padStart(13)}   ${ts === '' ? '—'.padStart(15) : ts.toFixed(3).padStart(15)}   ${veces === '' ? '—' : veces.toFixed(1)}`);
  filas.push([n, th.toFixed(4), ts === '' ? '' : ts.toFixed(4), veces === '' ? '' : veces.toFixed(2)].join(','));
}
const dir = fileURLToPath(new URL('./resultados/', import.meta.url));
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(dir + 'benchmark-heap.csv', filas.join('\n') + '\n');
console.log('\nGuardado en pruebas/resultados/benchmark-heap.csv');
