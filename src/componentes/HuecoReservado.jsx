import { TramaLuz } from './TramaLuz';
import styles from './HuecoReservado.module.css';

/**
 * Marca honesta de un hueco de layout sin foto real: proporción 3:2
 * exacta (1400×933) y una trama de luz que retoma el elemento firma,
 * en vez de un gris plano o un icono genérico. El día que exista una
 * foto real de taller, se sustituye este componente por <picture>.
 */
export function HuecoReservado() {
  return (
    <figure className={styles.hueco} role="img" aria-label="Espacio reservado para una fotografía del taller">
      <TramaLuz className={styles.trama} viewBoxAncho={100} viewBoxAlto={66.7} lineas={14} />
      <figcaption className={styles.etiqueta}>
        Espacio reservado · foto de taller · 3:2
      </figcaption>
    </figure>
  );
}
