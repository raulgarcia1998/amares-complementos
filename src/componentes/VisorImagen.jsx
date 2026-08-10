import { useEffect, useRef, useState } from 'react';
import { ImagenResponsiva } from './ImagenResponsiva';
import styles from './VisorImagen.module.css';

/**
 * Vista ampliada de una pieza en un <dialog> nativo, con entrada y
 * salida en fundido + escala vía @starting-style (sin librería de
 * animación). Se cierra con el botón, con Escape (nativo del
 * <dialog>) o pinchando fuera de la imagen.
 *
 * Mantiene la última pieza mostrada en estado local aunque "pieza"
 * pase a null al cerrar, para que el contenido siga visible durante
 * la transición de salida en vez de desaparecer de golpe.
 */
export function VisorImagen({ pieza, abierto, onCerrar }) {
  const dialogRef = useRef(null);
  const [piezaMostrada, setPiezaMostrada] = useState(pieza);

  useEffect(() => {
    if (pieza) setPiezaMostrada(pieza);
  }, [pieza]);

  useEffect(() => {
    const dialogo = dialogRef.current;
    if (!dialogo) return;
    if (abierto && !dialogo.open) dialogo.showModal();
    if (!abierto && dialogo.open) dialogo.close();
  }, [abierto]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.visor}
      aria-label={piezaMostrada?.nombre}
      onClose={onCerrar}
      onClick={(evento) => {
        if (evento.target === dialogRef.current) onCerrar();
      }}
    >
      {piezaMostrada && (
        <>
          <button type="button" className={styles.cerrar} onClick={onCerrar} aria-label="Cerrar">
            ×
          </button>
          <ImagenResponsiva
            nombreBase={piezaMostrada.imagen}
            alt={piezaMostrada.alt}
            sizes="90vw"
            className={styles.imagen}
            prioritaria
          />
          <p className={styles.pie}>
            <span className={styles.nombre}>{piezaMostrada.nombre}</span>
            <span className={styles.material}>{piezaMostrada.material}</span>
          </p>
        </>
      )}
    </dialog>
  );
}
