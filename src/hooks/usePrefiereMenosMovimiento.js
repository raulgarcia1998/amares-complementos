import { useSyncExternalStore } from 'react';

const CONSULTA = '(prefers-reduced-motion: reduce)';

function suscribir(notificar) {
  const medio = window.matchMedia(CONSULTA);
  medio.addEventListener('change', notificar);
  return () => medio.removeEventListener('change', notificar);
}

function leerValor() {
  return window.matchMedia(CONSULTA).matches;
}

function leerValorServidor() {
  return false;
}

/**
 * Refleja en tiempo real la preferencia del sistema de reducir el
 * movimiento. Se usa para desactivar la pasada de luz del titular y
 * suavizar el hover del catálogo sin necesidad de recargar la página.
 */
export function usePrefiereMenosMovimiento() {
  return useSyncExternalStore(suscribir, leerValor, leerValorServidor);
}
