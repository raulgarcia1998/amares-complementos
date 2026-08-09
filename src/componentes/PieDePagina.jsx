import { Logotipo } from './Logotipo';
import styles from './PieDePagina.module.css';

export function PieDePagina() {
  const anio = new Date().getFullYear();

  return (
    <footer className={styles.pie}>
      <Logotipo tono="verde" titulo="Amares Complementos" />
      <p className={styles.nota}>© {anio} Amares Complementos. Piezas hechas en tandas pequeñas.</p>
    </footer>
  );
}
