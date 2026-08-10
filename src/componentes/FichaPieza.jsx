import { track } from '@vercel/analytics/react';
import { ImagenResponsiva } from './ImagenResponsiva';
import { useAlEntrarEnVista } from '../hooks/useAlEntrarEnVista';
import styles from './FichaPieza.module.css';

export function FichaPieza({ pieza, indice = 0, onAmpliar }) {
  const apaisada = pieza.orientacion === 'apaisada';
  const [ref, visible] = useAlEntrarEnVista();

  function ampliar() {
    track('pieza_ampliar', { pieza: pieza.id });
    onAmpliar(pieza);
  }

  return (
    <li
      ref={ref}
      className={`${styles.item} ${apaisada ? styles['item--apaisada'] : ''} ${
        visible ? styles['item--visible'] : ''
      }`}
      style={{ transitionDelay: `${Math.min(indice, 5) * 80}ms` }}
    >
      <div className={styles.ficha}>
        <button
          type="button"
          className={styles.marcoFoto}
          onClick={ampliar}
          aria-label={`Ampliar foto de ${pieza.nombre}`}
        >
          <ImagenResponsiva
            nombreBase={pieza.imagen}
            alt={pieza.alt}
            sizes={apaisada ? '(max-width: 720px) 100vw, 66vw' : '(max-width: 720px) 100vw, 33vw'}
            className={styles.foto}
          />
          <span className={styles.lupa} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="6" />
              <line x1="20" y1="20" x2="15.5" y2="15.5" />
            </svg>
          </span>
        </button>
        <a
          className={styles.info}
          href="#hablar"
          onClick={() => track('pieza_click', { pieza: pieza.id })}
        >
          <span className={styles.nombre}>{pieza.nombre}</span>
          <span className={styles.material}>{pieza.material}</span>
          <span className={styles.cuidado}>{pieza.cuidado}</span>
        </a>
      </div>
    </li>
  );
}
