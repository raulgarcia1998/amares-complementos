import { Logotipo } from './Logotipo';
import styles from './Navegacion.module.css';

const ENLACES = [
  { href: '#piezas', texto: 'Piezas' },
  { href: '#historia', texto: 'Historia' },
  { href: '#hablar', texto: 'Hablemos' },
];

/**
 * Nav fija que se mantiene legible sobre cualquier tramo del viaje de
 * luz (verde vitrina, nácar, rosa polvo) sin necesidad de rastrear el
 * scroll: mix-blend-mode: difference invierte el color del contenido
 * automáticamente según lo que haya debajo.
 */
export function Navegacion() {
  return (
    <nav className={styles.nav} aria-label="Principal">
      <a href="#inicio" className={styles.marca} aria-label="Amares Complementos, inicio">
        <Logotipo tono="difference" titulo="Amares Complementos" />
      </a>
      <ul className={styles.enlaces}>
        {ENLACES.map((enlace) => (
          <li key={enlace.href}>
            <a href={enlace.href}>{enlace.texto}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
