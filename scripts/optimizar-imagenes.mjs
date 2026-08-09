// Genera variantes WebP (640 / 1280 / 2000 de ancho) de cada foto original
// en imagenes/, y las deja en src/assets/imagenes/ para que Vite las
// incluya en el grafo del bundle. Los originales de imagenes/ no se tocan.
//
// Uso: npm run imagenes

import { readdir, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const raiz = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const carpetaOrigen = path.join(raiz, 'imagenes');
const carpetaDestino = path.join(raiz, 'src', 'assets', 'imagenes');

const ANCHOS = [640, 1280, 2000];
const CALIDAD = 78;

async function main() {
  await mkdir(carpetaDestino, { recursive: true });

  const archivos = (await readdir(carpetaOrigen)).filter((nombre) =>
    /\.(jpe?g|png)$/i.test(nombre)
  );

  if (archivos.length === 0) {
    console.log('No hay imágenes que optimizar en imagenes/.');
    return;
  }

  const manifiesto = {};

  for (const archivo of archivos) {
    const nombreBase = archivo.replace(/\.(jpe?g|png)$/i, '');
    const rutaOrigen = path.join(carpetaOrigen, archivo);
    const metadata = await sharp(rutaOrigen).metadata();

    // Relación de aspecto real, para reservar el hueco de layout con
    // aspect-ratio antes de que cargue ninguna variante.
    manifiesto[nombreBase] = {
      ancho: metadata.width,
      alto: metadata.height,
    };

    for (const ancho of ANCHOS) {
      // No ampliar imágenes que ya son más pequeñas que el ancho objetivo.
      if (metadata.width && ancho > metadata.width) continue;

      const rutaDestino = path.join(carpetaDestino, `${nombreBase}-${ancho}.webp`);
      if (existsSync(rutaDestino)) continue;

      await sharp(rutaOrigen)
        .resize({ width: ancho })
        .webp({ quality: CALIDAD })
        .toFile(rutaDestino);

      console.log(`✓ ${nombreBase}-${ancho}.webp`);
    }
  }

  await writeFile(
    path.join(raiz, 'src', 'datos', 'dimensiones-imagenes.json'),
    JSON.stringify(manifiesto, null, 2) + '\n'
  );

  console.log('Optimización de imágenes completa.');
}

main().catch((error) => {
  console.error('Error optimizando imágenes:', error);
  process.exit(1);
});
