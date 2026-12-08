// Pruebas del Min-Heap. Ejecuta: npm run prueba:heap
import { MinHeap } from '../server/estructuras/min-heap.js';

let fallos = 0;
const ok = (cond, msg) => { console.log(`${cond ? '✓' : '✗'} ${msg}`); if (!cond) fallos++; };

// 1) 100 000 claves al azar, capacidad inicial mínima (obliga al heap a crecer varias veces)
let semilla = 7;
const rnd = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
const h = new MinHeap(2);
for (let i = 0; i < 100000; i++) h.push(Math.floor(rnd() * 1e6), i);
let previa = -Infinity, ordenado = true, sacados = 0;
while (h.tamano) { h.pop(); if (h.claveTope < previa) ordenado = false; previa = h.claveTope; sacados++; }
ok(ordenado && sacados === 100000, 'saca 100 000 elementos en orden creciente de costo');

// 2) cada clave devuelve SU valor (el id del nodo)
const h2 = new MinHeap();
h2.push(3, 30); h2.push(1, 10); h2.push(2, 20);
ok([h2.pop(), h2.pop(), h2.pop()].join() === '10,20,30', 'pop devuelve el valor que corresponde a la clave menor');

// 3) claves repetidas
const h3 = new MinHeap();
h3.push(1, 1); h3.push(1, 2); h3.push(1, 3);
const rep = [h3.pop(), h3.pop(), h3.pop()].sort().join();
ok(rep === '1,2,3' && h3.tamano === 0, 'claves repetidas: salen todas, no se pierde ninguna');

// 4) vaciar() y reutilizar (así lo usa el buscador en cada replanificación)
const h4 = new MinHeap();
for (let i = 0; i < 50; i++) h4.push(i, i);
h4.vaciar(); h4.push(9, 99);
ok(h4.tamano === 1 && h4.pop() === 99, 'vaciar() deja el heap listo para reutilizarse');

// 5) pop() en un heap vacío no debe romper nada
const h5 = new MinHeap();
const vacio = h5.pop();
ok(vacio === -1 && h5.tamano === 0, 'pop() en heap vacío devuelve -1 y el tamaño sigue en 0');
h5.push(4, 40);
ok(h5.tamano === 1 && h5.pop() === 40, 'el heap sigue funcionando después de un pop() en vacío');

console.log(fallos ? `\n${fallos} prueba(s) fallaron` : '\nTodas las pruebas del heap pasaron');
process.exit(fallos ? 1 : 0);
