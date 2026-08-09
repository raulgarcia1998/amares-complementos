import { track } from '@vercel/analytics/react';
import { ImagenResponsiva } from './ImagenResponsiva';
import styles from './FichaPieza.module.css';

export function FichaPieza({ pieza }) {
  const apaisada = pieza.orientacion === 'apaisada';

  return (
    <li className={`${styles.item} ${apaisada ? styles['item--apaisada'] : ''}`}>
      <a
        className={styles.ficha}
        href="#hablar"
        onClick={() => track('pieza_click', { pieza: pieza.id })}
      >
        <span className={styles.marcoFoto}>
          <ImagenResponsiva
            nombreBase={pieza.imagen}
            alt={pieza.alt}
            sizes={apaisada ? '(max-width: 720px) 100vw, 66vw' : '(max-width: 720px) 100vw, 33vw'}
            className={styles.foto}
          />
        </span>
        <span className={styles.info}>
          <span className={styles.nombre}>{pieza.nombre}</span>
          <span className={styles.material}>{pieza.material}</span>
          <span className={styles.cuidado}>{pieza.cuidado}</span>
        </span>
      </a>
    </li>
  );
}
