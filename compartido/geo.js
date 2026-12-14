// Convierte entre los METROS de tu malla (x = este, y = norte) y latitud/longitud.
// Es la operación inversa de latLonAMetros() de server/config.js.
const M_POR_GRADO_LAT = 110574;
const M_POR_GRADO_LON = 111320;

export function crearConversor({ CENTRO, FILAS, COLS, TAM_CELDA }) {
  const medioX = (COLS * TAM_CELDA) / 2;
  const medioY = (FILAS * TAM_CELDA) / 2;
  const mLon = M_POR_GRADO_LON * Math.cos((CENTRO.lat * Math.PI) / 180); // se calcula una sola vez

  return {
    aLatLon: (x, y) => [CENTRO.lat + (y - medioY) / M_POR_GRADO_LAT, CENTRO.lon + (x - medioX) / mLon],
    aMetros: (lat, lon) => ({ x: (lon - CENTRO.lon) * mLon + medioX, y: (lat - CENTRO.lat) * M_POR_GRADO_LAT + medioY }),
  };
}
