<div align="center">

<img src="https://capsule-render.vercel.app/api?type=transparent&fontColor=db61a2&height=100&section=header&text=DRONE%20ROUTING%203D&fontSize=38&fontAlignY=55" width="100%" alt="Drone Routing 3D" />

### 🛸 Enrutamiento 3D Multicapa para Drones de Entrega Urbana en Loja

**Estructura de Datos · Tercer Ciclo · Unidades 1 y 2 · v2.1.1**

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-V8-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-3D%20Visualization-black?style=for-the-badge&logo=threedotjs&logoColor=white)
![Data Structures](https://img.shields.io/badge/Data%20Structures-Algorithms-A371F7?style=for-the-badge)

<br>

<img src="https://readme-typing-svg.demolab.com?font=Caveat&weight=600&size=26&pause=1200&color=A371F7&center=true&vCenter=true&width=600&height=50&lines=Exploring+the+future+of+urban+delivery;Algorithms+%7C+Data+Structures+%7C+Innovation;Optimizing+routes+in+three+dimensions+%F0%9F%9B%B8" alt="Typing animation" />

</div>

---

## 📌 Sobre el proyecto

Sistema de planificación de trayectorias tridimensionales para drones de entrega en el casco urbano de Loja.

La solución se basa en un **Grafo Multicapa 3D** que representa el espacio aéreo mediante nodos y aristas con costos asociados al consumo energético. Se complementa con **Octree** (obstáculos), **Cola FIFO** (pedidos), **Min-Heap** (Dijkstra/A*), **Pila** (reconstrucción de ruta), **Typed Arrays** y **Streams**, además de **worker threads** para no bloquear el Event Loop.

En la Unidad 2 se agregaron **MergeSort**, **QuickSort**, **búsqueda secuencial y binaria** (en memoria y en archivos indexados) y pruebas de estrés con mediciones reales.

El propósito es demostrar cómo una selección adecuada de estructuras de datos resuelve problemas reales de rendimiento, memoria y eficiencia algorítmica.

## 🎯 Objetivos

- Implementar planificación de trayectorias 3D basada en grafos multicapa.
- Aplicar Tipos de Datos Abstractos (TDA) con estructuras eficientes en JavaScript.
- Optimizar memoria con Typed Arrays y lectura de archivos por Streams.
- Evaluar rendimiento temporal, consumo de memoria y precisión de las rutas.
- Comparar algoritmos de ordenamiento y búsqueda con mediciones reales (Unidad 2).
- Visualizar trayectorias y obstáculos con Three.js.

## ⚙️ Problemática

El espacio aéreo urbano de Loja tiene alturas, edificaciones y relieve que deben considerarse al planificar una ruta. Una representación ineficiente provoca:

- Alto consumo de memoria al almacenar miles de nodos.
- Retrasos al calcular trayectorias óptimas.
- Dificultad para detectar obstáculos tridimensionales.
- Bloqueos del Event Loop durante cálculos largos.
- Sobrecarga del Garbage Collector de V8.

## 🚀 Funcionalidades

-  **Planificación de rutas:** trayectorias de mínimo consumo energético.
-  **Gestión de entregas:** pedidos atendidos en orden de llegada con cola FIFO.
-  **Condiciones ambientales:** penalización por viento.
-  **Detección de obstáculos:** edificios, relieve y obstáculos en vuelo con Octree.
-  **Consumo energético:** masa de la carga y cargadores.
-  **Descenso lento** en la entrega.
-  **Replanificación:** ruta alterna cuando se bloquea una arista.
-  **Visualización 3D:** seguimiento del dron, ruta y métricas con Three.js.

## 🧠 Estructuras de datos y algoritmos

| Estructura / Algoritmo | Aplicación en el proyecto |
|---|---|
| **Grafo Multicapa 3D** | Espacio aéreo como nodos y aristas ponderadas. |
| **Octree** | División del espacio 3D y detección de obstáculos. |
| **Dijkstra / A\*** | Trayectorias de costo mínimo. |
| **Min-Heap** | Cola de prioridad del buscador, O(log n). |
| **Cola FIFO circular** | Pedidos en orden de llegada, O(1). |
| **Pila (LIFO)** | Reconstrucción de la ruta origen → destino. |
| **Typed Arrays** | Almacenamiento compacto; nodo = entero, vecinos por aritmética. |
| **Streams** | Carga de mapas y edificios por líneas con memoria O(1). |
| **MergeSort / QuickSort** | Ordenamiento de edificios por altura y área, O(n log n) (Unidad 2, Avance 1). |
| **Búsqueda secuencial O(n) vs binaria O(log n)** | Pruebas de estrés en memoria y en archivo indexado (Unidad 2, Avance 2). |

## 🏗️ Arquitectura conceptual

```mermaid
flowchart TD
    A["Solicitudes de entrega"] --> B["Cola FIFO"]
    B --> C["Despachador"]
    C --> W["Worker thread"]
    W --> D["Grafo Multicapa 3D"]
    D --> E["Dijkstra / A* + Min-Heap"]
    E --> F["Validación de obstáculos"]
    F --> G["Octree"]
    G --> H["Pila: reconstrucción de ruta"]
    H --> I["Visualización con Three.js"]
    I --> J["Monitoreo y replanificación"]
```

## ⚡ Cómo ejecutarlo

```bash
npm install
npm run datos           # genera datos DEMO en data/ (reemplázalos por datos reales de Loja)
npm run server          # API en http://localhost:3000
npm run cliente         # visor 3D en http://localhost:5173 (en otra terminal)
```

### Pruebas (deben terminar sin ✗)

```bash
npm run prueba          # RF-01..RF-09 y estructuras (solo necesita Node)
npm run prueba:orden    # MergeSort y QuickSort
npm run prueba:busqueda # búsqueda secuencial y binaria, en memoria y en archivo
npm run prueba:heap     # Min-Heap
npm run prueba:todo     # todas las anteriores
```

### Mediciones (evidencia para el informe)

```bash
npm run benchmark       # "versión simple" vs "con estructura" (Octree, cola, Dijkstra/A*)
npm run ordenar         # ordenamiento: tiempo (ms) y memoria (MB)
npm run busqueda        # búsqueda: CSV, JSON y gráficos PNG en pruebas/resultados/
npm run benchmark:heap  # Min-Heap vs arreglo con sort + shift
```

La guía paso a paso, con los resultados esperados y los casos manuales del visor 3D, está en [`docs/GUIA-PRUEBAS.md`](docs/GUIA-PRUEBAS.md).

## 📁 Mapa de archivos

### Unidad 1 — Grafos, colas y obstáculos

| Archivo | Estructura / tópico | Qué hace |
|---|---|---|
| `server/estructuras/min-heap.js` | Cola de prioridad, O(log n) | Motor de Dijkstra/A* |
| `server/estructuras/cola-fifo.js` | Cola circular, O(1) | Pedidos en orden de llegada (RF-09) |
| `server/estructuras/octree.js` | Búsqueda espacial | Obstáculos estáticos y de sensores (RF-05, RNF-05) |
| `server/datos/cargador-stream.js` | Archivos y Streams, O(1) | Carga mapa y edificios por líneas |
| `server/grafo/malla.js` | TDA y Typed Arrays | Nodo = entero; vecinos por aritmética |
| `server/grafo/constructor.js` | Grafo multicapa | Bloquea nodos y aristas; agrega obstáculos en vuelo |
| `server/grafo/costo.js` | Función de costo | Energía: distancia, ascenso, viento (RF-02), peso (RF-04) |
| `server/rutas/buscador.js` | Camino mínimo | Dijkstra / A* con arreglos reutilizados (RNF-02) |
| `server/rutas/reconstruir.js` | Pila (LIFO) | Ruta en orden origen → destino |
| `server/rutas/planificador.js` | Reglas del negocio | Descenso lento (RF-06), cargadores (RF-07), ruta alterna (RF-08) |
| `server/pedidos/despachador.js` | Cola FIFO + Map | Asigna pedidos a workers |
| `server/workers/ruta-worker.js` | Event Loop | Calcula fuera del hilo de Express (RNF-01) |
| `server/index.js` | API | `POST /api/pedidos`, `GET /api/pedidos/:id`, `POST /api/obstaculos` |
| `cliente/*` | Visualización | Visor Three.js, seguimiento del dron (RF-03) |
| `pruebas/prueba-flujo.js`, `pruebas/benchmark.js` | Verificación | Pruebas de requisitos y benchmark de la Unidad 1 |

### Unidad 2 — Ordenamiento y búsqueda

| Archivo | Estructura / tópico | Qué hace |
|---|---|---|
| `server/ordenamiento/merge-sort.js` | MergeSort, O(n log n) | Ordena sin `.sort()`; iterativo, estable, un solo arreglo auxiliar |
| `server/ordenamiento/quick-sort.js` | QuickSort, O(n log n) promedio | Pivote mediana de tres, partición en 3 zonas, inserción en tramos pequeños |
| `server/ordenamiento/criterios.js` | Comparador multicriterio | Ordena por varios campos (altura, área, etc.), ascendente o descendente |
| `server/ordenamiento/index.js` | API pública | `ordenarEdificios(registros, criterios, 'merge' \| 'quick')` |
| `busqueda/busqueda-secuencial.js` | Búsqueda lineal, O(n) | Recorre elemento por elemento; cuenta comparaciones |
| `busqueda/busqueda-binaria.js` | Búsqueda binaria, O(log n) | Divide el arreglo ordenado a la mitad en cada paso |
| `busqueda/busqueda-archivo.js` | Archivo indexado | Registros fijos de 16 bytes; lectura directa con `fs.readSync` |
| `busqueda/generador-datos.js` | Datos masivos | Genera 1 000, 50 000 y 500 000 edificios ordenados (semilla fija) |
| `busqueda/prueba-busqueda.js`, `busqueda/prueba-busqueda-archivo.js` | Verificación | Comprueban que ambas búsquedas dan el mismo resultado |
| `pruebas/datos-sinteticos.js` | Datos masivos | Edificios sintéticos con el formato de `edificios.ndjson` |
| `pruebas/prueba-ordenamiento.js` | Verificación | Casos borde, estabilidad, entradas ordenadas, inversas e iguales |
| `pruebas/benchmark-ordenamiento.js` | Medición | Tiempo (ms) y memoria (MB) de MergeSort y QuickSort |
| `pruebas/benchmark-busqueda.js` | Medición | Secuencial vs binaria, memoria y archivo, 5 tipos de clave |
| `pruebas/grafico-busqueda.js` | Gráficos | PNG con ejes logarítmicos (`chartjs-node-canvas`) |
| `pruebas/prueba-heap.js`, `pruebas/benchmark-heap.js` | Min-Heap | Pruebas de corrección y comparación contra `sort` + `shift` |
| `pruebas/resultados/` | Evidencia | CSV, JSON y PNG de las mediciones |
| `docs/GUIA-PRUEBAS.md` | Guía | Pruebas funcionales y lista de Code Freeze |

## 🗂️ Formato de datos (para usar datos reales)

- `data/elevacion.csv`: 40 líneas × 40 valores (m s. n. m.), una por fila de la malla.
- `data/edificios.ndjson`: un JSON por línea `{xmin,ymin,xmax,ymax,zmax,altura}` en metros locales (usa `latLonAMetros` de `config.js`; `zmax` = terreno + altura).
- `data/cargadores.json`: `[{ "id": "C1", "fila": 10, "col": 10 }]`.

## 📊 Requisitos no funcionales

| Criterio | Meta técnica |
|---|---|
| Rendimiento | Rutas en grafos de hasta 10.000 nodos en menos de 2 s. |
| Memoria | Huella espacial O(n) con Typed Arrays. |
| Carga de archivos | Streams con consumo auxiliar O(1). |
| Precisión | Márgenes de seguridad respecto a edificaciones. |
| Arquitectura | Estructuras en módulos independientes. |
| Concurrencia | Cálculo en workers, sin bloquear Express (RNF-01). |

## 📈 Avances de la Unidad 2

- **Avance 1 – Ordenamiento:** MergeSort y QuickSort implementados desde cero (sin `.sort()`) sobre `edificios.ndjson` (167 registros), ordenando por altura descendente y área ascendente, con tiempos y memoria medidos.
- **Avance 2 – Búsqueda:** pruebas de estrés de búsqueda secuencial vs binaria en arreglos en memoria y archivos indexados, con tres escenarios (1.000, 50.000 y 500.000 registros) medidos con `performance.now()`.

### Resultados de la búsqueda (clave aleatoria, caso promedio)

Fecha y equipo de la medición: Pruebas realizadas el lunes 07 de diciembre del 2027 por Kiara Condoy. Tiempo por consulta, promedio de 7 repeticiones.

| Medio | Registros | Secuencial | Binaria | Binaria es... |
|---|---|---|---|---|
| Memoria | 1.000 | 0,57 µs | 0,069 µs | 8,2 veces más rápida |
| Memoria | 50.000 | 47,6 µs | 0,260 µs | 183 veces más rápida |
| Memoria | 500.000 | 2.470 µs | 0,516 µs | 4.783 veces más rápida |
| Archivo | 1.000 | 3,86 µs | 24,3 µs | 6,3 veces **más lenta** |
| Archivo | 50.000 | 55,1 µs | 43,1 µs | 1,28 veces más rápida |
| Archivo | 500.000 | 993 µs | 60,4 µs | 16,5 veces más rápida |

**Cómo leer la tabla**

- La binaria hace unas 9, 15 y 18 comparaciones (promedio) frente a unas 482, 24.056 y 240.554 de la secuencial.
- En archivo con pocos datos la secuencial gana, porque lee un bloque de 64 KiB de una sola vez, mientras que la binaria hace una lectura al disco por cada paso. La binaria empieza a ganar cuando los datos crecen.
- Con la clave **primera**, la secuencial gana siempre (encuentra el dato en la primera comparación).
- Los datos completos están en `pruebas/resultados/benchmark-busqueda.csv` y `.json`.

## ⚠️ Límites conocidos

- Los datos incluidos son sintéticos; las constantes de energía de `config.js` son didácticas y deben calibrarse.
- El obstáculo en vuelo (RF-05) lo simula un botón; no hay sensor real.
- Una sola parada de carga por pedido; se asume carga completa.
- Los obstáculos dinámicos viven solo en memoria: reiniciar el servidor los borra.
- El clima (RF-02) es un viento uniforme, no un pronóstico real.
- La búsqueda binaria exige datos ordenados por el mismo campo que se busca; si hay valores repetidos devuelve uno de ellos, no necesariamente el primero.
- Los tiempos dependen del equipo y de la versión de Node; se deben repetir en el equipo donde se sustente.

## 👥 Integrantes

| Integrante | Participación |
|---|---|
| Ariana Quezada | Estructuras y Módulo de Ordenamiento (MergeSort / QuickSort). |
| Kiara Condoy | Pruebas de estrés y generador de datos masivos |
| Mateo Pucha | Algoritmos y Rendimiento de Búsquedas (búsqueda binaria). |
| Hector Guerrero | Integración de Heaps, Code Freeze y Guía de Pruebas Funcionales. |

## 📚 Información académica

- **Universidad:** Universidad Nacional de Loja
- **Facultad:** Energía, las Industrias y los Recursos Naturales No Renovables
- **Carrera:** Computación · **Nivel:** Tercer ciclo
- **Asignatura:** Estructura de Datos · **Grupo:** 10
- **Docente:** Ing. Cristian Narváez
- **Período académico:** Septiembre 2026 – Febrero 2027

## 🤖 Declaración de uso de IA

Se utilizaron herramientas de IA generativa como apoyo en redacción, corrección gramatical, maquetación y generación de código base. El diseño conceptual, la arquitectura, la selección de estructuras de datos y el análisis son de autoría humana y fueron revisados por el equipo.

## 📝 Conclusiones

- El Grafo Multicapa 3D, el Octree, las colas y el Min-Heap permiten abordar planificación de rutas, detección de obstáculos y gestión de pedidos.
- Typed Arrays, Streams y worker threads muestran la importancia de optimizar almacenamiento, procesamiento y concurrencia.
- MergeSort y QuickSort ordenan en O(n log n) y dejan los datos listos para la búsqueda binaria.
- La búsqueda binaria reduce las comparaciones de cientos de miles a unas 18, y en memoria es miles de veces más rápida con 500.000 registros. En archivos con pocos datos no conviene, porque cada paso es una lectura al disco.
- Los benchmarks de ordenamiento, búsqueda y heap respaldan con datos la elección de cada estructura.

---

<div align="center">

### ✨ Innovación que conecta estructuras de datos con el mundo real.

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:db61a2,100:a371f7&height=100&section=footer" width="100%" alt="Footer" />

<sub>Universidad Nacional de Loja · Computación · 2026–2027</sub>

</div>
