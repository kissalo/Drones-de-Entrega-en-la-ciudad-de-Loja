# Guía de pruebas funcionales — Drones de entrega en Loja (v2.1.1)

Sirve para comprobar, paso a paso, que todo el proyecto funciona. Solo necesitas Node.js y haber ejecutado `npm install` una vez.

## 1. Preparación

| Paso | Comando | Qué debe pasar |
|---|---|---|
| 1 | `npm install` | Se instalan las librerías sin errores. |
| 2 | `npm run datos` | Aparece `Datos demo: 40x40 celdas, ... edificios, 3 cargadores`. |

## 2. Pruebas automáticas (todas deben terminar sin ✗)

| Qué se prueba | Comando | Mensaje final esperado |
|---|---|---|
| Rutas, viento, peso, cargadores, obstáculos y pedidos (RF-01 a RF-09) | `npm run prueba` | `Todo en orden` |
| MergeSort y QuickSort | `npm run prueba:orden` | `Todas las pruebas de ordenamiento pasaron` |
| Búsqueda secuencial y binaria (memoria y archivo) | `npm run prueba:busqueda` | `TODAS LAS PRUEBAS PASARON` (dos veces) |
| Min-Heap | `npm run prueba:heap` | `Todas las pruebas del heap pasaron` |
| Todas juntas | `npm run prueba:todo` | Termina sin error. |

Si alguna línea sale con ✗, anota cuál fue y no congeles el código hasta corregirla.

## 3. Mediciones (guardan resultados para el informe)

| Qué mide | Comando | Dónde queda el resultado |
|---|---|---|
| Ordenamiento (tiempo y memoria) | `npm run ordenar` | En pantalla (filas para la tabla LaTeX). |
| Búsqueda secuencial vs binaria, 3 volúmenes | `npm run busqueda` | `pruebas/resultados/benchmark-busqueda.csv`, `.json` y gráficos `.png`. |
| Min-Heap vs arreglo con `sort` + `shift` | `npm run benchmark:heap` | `pruebas/resultados/benchmark-heap.csv`. |
| Octree, cola FIFO y Dijkstra/A* | `npm run benchmark` | En pantalla. |

Qué debes ver: en la búsqueda, la binaria hace unas 10, 16 y 19 comparaciones para 1 000, 50 000 y 500 000 registros, y la secuencial hace miles. En el heap, la ventaja crece al aumentar los elementos.

## 4. Prueba manual en el visor 3D

1. En una terminal: `npm run server` (debe decir `API de drones en http://localhost:3000`).
2. En otra terminal: `npm run cliente` y abre `http://localhost:5173`.

| Caso | Qué hacer | Resultado esperado |
|---|---|---|
| Ruta normal | Origen 3,3 · Destino 30,28 · Peso 0 · Viento 0 → **Enviar pedido** | Estado `ok`, se dibuja la ruta amarilla y el dron la recorre. |
| Más peso | Cambia el peso de 0 a 3 kg y envía | El consumo (Wh) sube. |
| Viento | Viento 12 m/s hacia 60° y luego hacia 240° | Con viento a favor gasta menos que en contra. |
| Batería baja | Peso 0 · Batería 44 Wh | La ruta pasa por un cargador (aparece en «Paradas de carga»). |
| Batería imposible | Batería 5 Wh | Estado `sin_ruta` (no inventa una ruta). |
| Obstáculo en vuelo | Con el dron en el aire, pulsa **Obstáculo adelante (sensor)** | Aparece una esfera roja y el dron toma una ruta nueva que la evita. |
| Descenso lento | Mira el final del vuelo | Fase `descenso lento` y luego `entregado`. |

## 5. Antes de congelar el código (*Code Freeze*)

- [ ] `npm run prueba:todo` pasa completo.
- [ ] `package.json` dice `"version": "2.1.1"`.
- [ ] El README tiene los archivos de la Unidad 2 en la tabla «Mapa de archivos».
- [ ] No hay cambios sin guardar: `git status` sale limpio.
- [ ] Se creó la etiqueta: `git tag -a v2.1.1 -m "Code freeze Unidad 2"` y `git push origin v2.1.1`.
- [ ] Desde ese momento solo se aceptan correcciones de errores, no funciones nuevas.
