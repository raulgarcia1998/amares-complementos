import { ImagenResponsiva } from './ImagenResponsiva';
import styles from './FranjaOscura.module.css';

export function FranjaOscura() {
  return (
    <section className={styles.franja} aria-label="El oro necesita una sombra">
      <ImagenResponsiva
        nombreBase="oro1"
        alt="Colgante de barra de oro y brazalete con tachuelas, apoyados sobre una caja de regalo verde oscuro"
        sizes="100vw"
        className={styles.foto}
      />
      <p className={styles.cita}>El oro necesita una sombra</p>
    </section>
  );
}
