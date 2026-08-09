import { ImagenResponsiva } from './ImagenResponsiva';
import styles from './BisagraLuz.module.css';

/**
 * Bisagra visual entre el mundo noche y el mundo día: la franja de sol
 * duro de esta foto es el punto exacto en que la página amanece.
 */
export function BisagraLuz() {
  return (
    <div className={styles.bisagra}>
      <ImagenResponsiva
        nombreBase="nataliya-melnychuk-Ki7TPcA9204-unsplash"
        alt="Un par de aros de oro trenzados sobre piedras blancas, cruzados por una franja de sol duro"
        sizes="100vw"
        className={styles.foto}
      />
    </div>
  );
}
