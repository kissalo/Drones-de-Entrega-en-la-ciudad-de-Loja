// ORDENAMIENTO POR INSERCIÓN (método simple de referencia), desde cero: NO usa .sort().
//  - Tiempo: O(n²) en promedio y peor caso; O(n) si ya está ordenado.  Espacio: O(1) extra.  Estable.
// Sirve como línea base para comparar contra MergeSort / QuickSort. No modifica el arreglo recibido.
export function insercionSort(arreglo, comparar) {
  const a = arreglo.slice();
  for (let i = 1; i < a.length; i++) {
    const x = a[i];
    let j = i - 1;
    while (j >= 0 && comparar(a[j], x) > 0) { a[j + 1] = a[j]; j--; }
    a[j + 1] = x;
  }
  return a;
}
