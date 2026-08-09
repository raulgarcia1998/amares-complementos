import { useRef } from 'react';
import { track } from '@vercel/analytics/react';
import { ImagenResponsiva } from './ImagenResponsiva';
import { useLuzRasante } from '../hooks/useLuzRasante';
import styles from './Hero.module.css';

export function Hero() {
  const tituloRef = useRef(null);
  useLuzRasante(tituloRef);

  return (
    <header id="inicio" className={`${styles.hero} seccion`}>
      <div className={styles.texto}>
        <h1 ref={tituloRef} className={styles.titulo}>
          Lo que se queda contigo
        </h1>
        <p className={styles.entradilla}>
          Bisutería en latón con baño de oro de 18 quilates y piedras
          naturales, pensada para llevarse todos los días y para durar
          más de uno.
        </p>
        <a className={styles.cta} href="#piezas" onClick={() => track('catalogo_cta_click')}>
          Ver el catálogo
        </a>
      </div>
      <div className={styles.panelFoto}>
        <ImagenResponsiva
          nombreBase="busto"
          alt="Collar y pendiente de filigrana de oro con jade y granate, sobre un busto de exhibición verde"
          sizes="(max-width: 860px) 100vw, 50vw"
          className={styles.foto}
          prioritaria
        />
      </div>
    </header>
  );
}
