import { track } from '@vercel/analytics/react';
import { TramaLuz } from './TramaLuz';
import styles from './Instagram.module.css';

// Cuenta oficial de la marca.
const PERFIL_INSTAGRAM = 'https://www.instagram.com/studio.amares/';

// Curaduría manual: cuando haya fotos reales seleccionadas de la
// cuenta, se sustituye este array por objetos { imagen, alt } y la
// rejilla de abajo pasa a usar ImagenResponsiva en vez de TramaLuz.
// Deliberadamente no se conecta ninguna API de Instagram en vivo: en
// un sitio estático sin backend, el token de la API oficial caduca
// cada ~60 días y rompería la sección sin avisar.
const HUECOS = Array.from({ length: 6 });

export function Instagram() {
  return (
    <section className={`${styles.instagram} seccion`} aria-labelledby="titulo-instagram">
      <p className="etiqueta">Síguenos</p>
      <h2 id="titulo-instagram" className={styles.titulo}>
        <a
          href={PERFIL_INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('instagram_click', { origen: 'titulo_seccion' })}
        >
          @studio.amares
        </a>
      </h2>
      <p className={styles.entradilla}>
        Piezas nuevas, procesos y encargos, primero ahí.
      </p>
      <ul className={styles.rejilla} aria-label="Espacio reservado para fotos de Instagram, próximamente">
        {HUECOS.map((_, i) => (
          <li key={i} className={styles.hueco}>
            <TramaLuz className={styles.trama} viewBoxAncho={100} viewBoxAlto={100} lineas={9} />
          </li>
        ))}
      </ul>
      <p className={styles.nota}>Espacio reservado · próximamente, piezas reales de la cuenta</p>
      <a
        className={styles.cta}
        href={PERFIL_INSTAGRAM}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('instagram_click', { origen: 'boton_perfil' })}
      >
        Ver perfil completo
      </a>
    </section>
  );
}
