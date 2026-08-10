import { piezas } from '../datos/piezas';
import { FichaPieza } from './FichaPieza';
import styles from './Catalogo.module.css';

export function Catalogo() {
  return (
    <section id="piezas" className={`${styles.catalogo} seccion`} aria-labelledby="titulo-piezas">
      <p className="etiqueta">Piezas</p>
      <h2 id="titulo-piezas" className={styles.titulo}>
        Cada pieza, a mano
      </h2>
      <ul className={styles.rejilla}>
        {piezas.map((pieza, indice) => (
          <FichaPieza key={pieza.id} pieza={pieza} indice={indice} />
        ))}
      </ul>
    </section>
  );
}
