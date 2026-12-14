// Mapa 2D con Leaflet: solo DIBUJA y recibe clics. Las rutas las sigue calculando tu grafo en el servidor.
import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { crearConversor } from '../compartido/geo.js';

export default function MapaLeaflet({ datos, ruta, obstaculos, tele, origen, destino, visible, onElegir }) {
  const caja = useRef(null);
  const elegirRef = useRef(onElegir); elegirRef.current = onElegir;
  const [capas, setCapas] = useState(null);
  const geo = useMemo(() => crearConversor(datos.config), [datos]);

  // 1) Se crea UNA vez: mapa, calles, edificios y cargadores (lo que no cambia)
  useEffect(() => {
    const { config: C, edificios, cargadores } = datos;
    const map = L.map(caja.current, { preferCanvas: true }) // canvas: un solo lienzo, no un elemento por figura
      .setView([C.CENTRO.lat, C.CENTRO.lon], 15);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '&copy; OpenStreetMap',
    }).addTo(map);

    for (const b of edificios) {
      L.rectangle([geo.aLatLon(b.xmin, b.ymin), geo.aLatLon(b.xmax, b.ymax)], { color: '#475569', weight: 1 }).addTo(map);
    }
    for (const k of cargadores) {
      L.circleMarker(geo.aLatLon(k.col * C.TAM_CELDA, k.fila * C.TAM_CELDA), { color: '#0891b2', radius: 8 })
        .bindTooltip('Cargador ' + k.id).addTo(map);
    }

    // clic = destino, clic derecho (o dejar presionado en celular) = origen
    const elegir = (tipo) => (e) => {
      const { x, y } = geo.aMetros(e.latlng.lat, e.latlng.lng);
      const col = Math.round(x / C.TAM_CELDA), fila = Math.round(y / C.TAM_CELDA);
      if (fila >= 0 && fila < C.FILAS && col >= 0 && col < C.COLS) elegirRef.current(tipo, fila, col);
    };
    map.on('click', elegir('destino'));
    map.on('contextmenu', elegir('origen'));

    const dron = L.circleMarker([C.CENTRO.lat, C.CENTRO.lon], { color: '#ea580c', fillOpacity: 1, radius: 6 });
    setCapas({ map, dron, puntos: L.layerGroup().addTo(map), ruta: L.layerGroup().addTo(map), obst: L.layerGroup().addTo(map) });
    return () => map.remove();
  }, [datos, geo]);

  // 2) Origen y destino
  useEffect(() => {
    if (!capas) return;
    const T = datos.config.TAM_CELDA;
    capas.puntos.clearLayers();
    for (const [p, nombre, color] of [[origen, 'Origen', '#16a34a'], [destino, 'Destino', '#dc2626']]) {
      L.circleMarker(geo.aLatLon(p.col * T, p.fila * T), { color, radius: 9 }).bindTooltip(nombre).addTo(capas.puntos);
    }
  }, [capas, origen.fila, origen.col, destino.fila, destino.col]);

  // 3) Ruta: se redibuja solo cuando el servidor manda otra
  useEffect(() => {
    if (!capas) return;
    capas.ruta.clearLayers();
    if (ruta) L.polyline(ruta.map((p) => geo.aLatLon(p.x, p.y)), { color: '#d97706', weight: 4 }).addTo(capas.ruta);
  }, [capas, ruta]);

  // 4) Obstáculos del sensor
  useEffect(() => {
    if (!capas) return;
    capas.obst.clearLayers();
    for (const o of obstaculos) L.circle(geo.aLatLon(o.x, o.y), { radius: o.radio, color: '#dc2626' }).addTo(capas.obst);
  }, [capas, obstaculos]);

  // 5) Dron: solo se MUEVE el punto, no se redibuja el mapa
  useEffect(() => {
    if (!capas || tele?.x === undefined) return;
    capas.dron.setLatLng(geo.aLatLon(tele.x, tele.y)).addTo(capas.map);
  }, [capas, tele]);

  return <div ref={caja} style={{ position: 'absolute', inset: 0, zIndex: 1, visibility: visible ? 'visible' : 'hidden' }} />;
}
