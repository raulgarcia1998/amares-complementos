import { ImagenResponsiva } from './ImagenResponsiva';
import styles from './Historia.module.css';

export function Historia() {
  return (
    <section id="historia" className={`${styles.historia} seccion`} aria-labelledby="titulo-historia">
      <ImagenResponsiva
        nombreBase="taller2"
        alt=""
        sizes="100vw"
        className={styles.fondo}
      />
      <div className={styles.contenido}>
        <div className={styles.texto}>
          <p className="etiqueta">Historia</p>
          <h2 id="titulo-historia" className={styles.titulo}>
            De la mesa de trabajo a tu joyero
          </h2>
          <p>
            Cada pieza empieza como un dibujo a lápiz antes de pasar al
            latón. Elegimos el baño de oro de 18 quilates porque
            aguanta el roce del día a día sin perder el color, y
            engastamos a mano cada piedra para que ninguna quede floja.
          </p>
          <p>
            No trabajamos por catálogos cerrados: cada colección nace
            de una piedra o un hallazgo concreto, y se hace en tandas
            pequeñas. Cuando una pieza se agota, no vuelve igual.
          </p>
        </div>
        <ImagenResponsiva
          nombreBase="taller"
          alt="Un joyero suelda con soplete una pieza de latón sujeta con pinzas, sobre un banco de trabajo lleno de herramientas"
          sizes="(max-width: 780px) 100vw, 45vw"
          className={styles.foto}
        />
      </div>
    </section>
  );
}
