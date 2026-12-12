const { performance } = require('perf_hooks');
const { MinHeapEnergetico } = require('./lab08_min_heap');

function generarTareas(cantidad) {
    const tareas = [];
    for (let i = 0; i < cantidad; i++) {
        tareas.push({
            id: `T-${i}`,
            consumoWh: Math.round(Math.random() * 10000) / 100
        });
    }
    return tareas;
}

for (const n of [1000, 5000, 20000]) {
    const lote = generarTareas(n);
    const heap = new MinHeapEnergetico();

    const t0 = performance.now();
    for (const tarea of lote) {
        heap.insertar(tarea);
    }

    let energiaDespachada = 0;
    while (heap.tamano > 0) {
        energiaDespachada += heap.extraerMinimo().consumoWh;
    }
    const t1 = performance.now();

    console.log(`n=${n} | Heap: ${(t1 - t0).toFixed(2)} ms | comparaciones: ${heap.comparaciones}`);
    console.log(`n=${n} | Energia total despachada: ${energiaDespachada.toFixed(2)} Wh`);
}
