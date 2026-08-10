import { useEffect, useRef, useState } from 'react';
import { usePrefiereMenosMovimiento } from './usePrefiereMenosMovimiento';

/**
 * Detecta cuándo un elemento entra por primera vez en el viewport,
 * para el fade-up en cascada del catálogo. Deja de observar en
 * cuanto ocurre una vez (no se repite al volver a hacer scroll).
 *
 * Si el sistema pide menos movimiento, "visible" empieza en true y
 * nunca se observa: el elemento aparece directamente en su posición
 * final, sin animación.
 */
export function useAlEntrarEnVista({ umbral = 0.15 } = {}) {
  const ref = useRef(null);
  const prefiereMenosMovimiento = usePrefiereMenosMovimiento();
  const [visible, setVisible] = useState(prefiereMenosMovimiento);

  useEffect(() => {
    if (prefiereMenosMovimiento) {
      setVisible(true);
      return undefined;
    }

    const nodo = ref.current;
    if (!nodo) return undefined;

    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: umbral }
    );
    observer.observe(nodo);

    return () => observer.disconnect();
  }, [prefiereMenosMovimiento, umbral]);

  return [ref, visible];
}
