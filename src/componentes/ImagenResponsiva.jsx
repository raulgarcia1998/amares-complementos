import { obtenerImagen } from '../utilidades/imagenes';

/**
 * <img> con srcSet ya resuelto desde las variantes WebP optimizadas.
 * width/height explícitos (de la foto original) reservan el hueco de
 * layout antes de que cargue cualquier variante.
 */
export function ImagenResponsiva({
  nombreBase,
  alt,
  sizes,
  className,
  prioritaria = false,
}) {
  const { src, srcSet, ancho, alto } = obtenerImagen(nombreBase);

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={ancho}
      height={alto}
      alt={alt}
      className={className}
      draggable={false}
      loading={prioritaria ? 'eager' : 'lazy'}
      fetchPriority={prioritaria ? 'high' : 'auto'}
      decoding={prioritaria ? 'sync' : 'async'}
    />
  );
}
