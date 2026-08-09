import styles from './Logotipo.module.css';

/**
 * Wordmark apilado: AMARES en Fraunces (eje WONK activo) y
 * COMPLEMENTOS en DM Mono, justificado ópticamente al mismo ancho
 * que la palabra de arriba. Es texto real en <text>, no un trazado
 * congelado — sigue siendo seleccionable y editable.
 */
export function Logotipo({ tono = 'oro', titulo = 'Amares Complementos' }) {
  return (
    <svg
      viewBox="0 0 260 78"
      role="img"
      aria-label={titulo}
      className={`${styles.logo} ${styles[`logo--${tono}`]}`}
    >
      {/*
        textLength + lengthAdjust="spacing" fuerza el mismo ancho exacto
        en ambas líneas (justificación óptica), sin depender de calibrar
        letter-spacing a mano ni de que la fuente ya esté cargada.
      */}
      <text
        x="130"
        y="46"
        textAnchor="middle"
        textLength="210"
        lengthAdjust="spacing"
        className={styles.linea1}
      >
        AMARES
      </text>
      <text
        x="130"
        y="68"
        textAnchor="middle"
        textLength="210"
        lengthAdjust="spacing"
        className={styles.linea2}
      >
        COMPLEMENTOS
      </text>
    </svg>
  );
}
