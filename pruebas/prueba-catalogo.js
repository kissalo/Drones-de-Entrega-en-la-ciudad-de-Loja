// Verifica el catálogo contra fuerza bruta (búsqueda lineal) con los edificios reales y con 20.000 sintéticos.
import { CatalogoEdificios } from '../server/edificios/catalogo.js';
import { DATA_DIR } from '../server/config.js';
import { generarEdificios } from './datos-sinteticos.js';
import { estaOrdenado, crearComparador } from '../server/ordenamiento/index.js';

let fallos = 0;
const ok = (c, m) => { console.log(`${c ? '✓' : '✗'} ${m}`); if (!c) fallos++; };

for (const [nombre, cat] of [
  ['real (167)', await CatalogoEdificios.cargar(DATA_DIR + 'edificios.ndjson')],
  ['sintético (20000)', new CatalogoEdificios(generarEdificios(20000))],
]) {
  ok(estaOrdenado(cat.porAltura, crearComparador([{ campo: 'altura' }])), `${nombre}: ordenado por altura`);
  let bien = true;
  for (const h of [0, 8, 20, 50, 100, 113.8, 133.6, 500]) {
    const lineal = cat.porAltura.filter((e) => e.altura > h).length;       // verdad por fuerza bruta
    const igual = cat.porAltura.filter((e) => e.altura === h).length;
    if (cat.masAltosQue(h, 1e9).total !== lineal || cat.conAltura(h).total !== igual) bien = false;
  }
  ok(bien, `${nombre}: masAltosQue y conAltura coinciden con la búsqueda lineal (incluye duplicados)`);
  const e = cat.porCodigo(cat.n);
  ok(e.encontrado && e.registro.id === cat.n && !cat.porCodigo(cat.n + 1).encontrado && !cat.porCodigo(0).encontrado, `${nombre}: porCodigo (existe / no existe)`);
}
console.log(fallos ? `\n${fallos} fallo(s)` : '\nTodas las pruebas del catálogo pasaron');
process.exit(fallos ? 1 : 0);
