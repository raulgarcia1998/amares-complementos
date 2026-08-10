import { useState } from 'react';
import { piezas } from '../datos/piezas';
import { FichaPieza } from './FichaPieza';
import { VisorImagen } from './VisorImagen';
import styles from './Catalogo.module.css';

export function Catalogo() {
  const [piezaAbierta, setPiezaAbierta] = useState(null);

  return (
    <section id="piezas" className={`${styles.catalogo} seccion`} aria-labelledby="titulo-piezas">
      <p className="etiqueta">Piezas</p>
      <h2 id="titulo-piezas" className={styles.titulo}>
        Cada pieza, a mano
      </h2>
      <ul className={styles.rejilla}>
        {piezas.map((pieza, indice) => (
          <FichaPieza key={pieza.id} pieza={pieza} indice={indice} onAmpliar={setPiezaAbierta} />
        ))}
      </ul>
      <VisorImagen
        pieza={piezaAbierta}
        abierto={piezaAbierta !== null}
        onCerrar={() => setPiezaAbierta(null)}
      />
    </section>
  );
}
