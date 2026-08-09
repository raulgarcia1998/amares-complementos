import dimensiones from '../datos/dimensiones-imagenes.json';

// Todas las variantes WebP generadas por scripts/optimizar-imagenes.mjs,
// resueltas por Vite para que entren en el grafo del bundle y reciban
// hash de caché. eager + import 'default' da directamente la URL final.
const variantes = import.meta.glob('../assets/imagenes/*.webp', {
  eager: true,
  import: 'default',
});

const ANCHOS = [640, 1280, 2000];

function urlDeVariante(nombreBase, ancho) {
  const clave = Object.keys(variantes).find((ruta) =>
    ruta.endsWith(`/${nombreBase}-${ancho}.webp`)
  );
  return clave ? variantes[clave] : null;
}

/**
 * Construye { src, srcSet, ancho, alto } para una foto a partir de su
 * nombre base (el nombre de archivo original sin extensión). `ancho`
 * y `alto` son las dimensiones reales de la foto original, para poder
 * fijar `width`/`height` en el <img> y evitar saltos de layout.
 */
export function obtenerImagen(nombreBase) {
  const meta = dimensiones[nombreBase];
  if (!meta) {
    throw new Error(`No hay dimensiones registradas para "${nombreBase}". ¿Falta ejecutar "npm run imagenes"?`);
  }

  const candidatos = ANCHOS.map((ancho) => ({ ancho, url: urlDeVariante(nombreBase, ancho) })).filter(
    (c) => c.url
  );

  if (candidatos.length === 0) {
    throw new Error(`No se encontraron variantes WebP para "${nombreBase}". Ejecuta "npm run imagenes".`);
  }

  const srcSet = candidatos.map((c) => `${c.url} ${c.ancho}w`).join(', ');
  const mayor = candidatos.at(-1);

  return {
    src: mayor.url,
    srcSet,
    ancho: meta.ancho,
    alto: meta.alto,
  };
}
