import { useEffect } from 'react';
import { usePrefiereMenosMovimiento } from './usePrefiereMenosMovimiento';

/**
 * Dispara, una sola vez al montar, la pasada de luz sobre el titular
 * del hero: añade la clase que activa la transición CSS del degradado
 * de texto. Si el sistema pide menos movimiento, aplica directamente
 * el estado final iluminado, sin transición.
 *
 * No hay bucle: la luz pasa una vez y se queda quieta.
 */
export function useLuzRasante(ref) {
  const prefiereMenosMovimiento = usePrefiereMenosMovimiento();

  useEffect(() => {
    const nodo = ref.current;
    if (!nodo) return undefined;

    if (prefiereMenosMovimiento) {
      nodo.classList.add('luz-rasante--final');
      return undefined;
    }

    let idAnimacion = requestAnimationFrame(() => {
      idAnimacion = requestAnimationFrame(() => {
        nodo.classList.add('luz-rasante--activa');
      });
    });

    return () => cancelAnimationFrame(idAnimacion);
  }, [ref, prefiereMenosMovimiento]);
}
