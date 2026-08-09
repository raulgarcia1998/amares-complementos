import { useRef, useState } from 'react';
import { track } from '@vercel/analytics/react';
import styles from './DialogoContacto.module.css';

const ESTADOS = {
  INICIAL: 'inicial',
  ENVIANDO: 'enviando',
  ENVIADO: 'enviado',
  ERROR: 'error',
};

// Marca los errores con un mensaje seguro para mostrar tal cual (los
// que vienen de nuestra propia API). Cualquier otro fallo (red, JSON
// inválido) usa el mensaje genérico en vez de exponer texto interno.
class ErrorFormulario extends Error {}

/**
 * Formulario de contacto por email, alternativo a WhatsApp, en un
 * <dialog> nativo: el navegador ya resuelve el atrapado de foco, el
 * cierre con Escape y el fondo inerte, sin ninguna librería de UI.
 *
 * En "npm run dev" (Vite puro) /api/contacto no existe — hace falta
 * "vercel dev" o probarlo ya desplegado en Vercel.
 */
export function DialogoContacto({ triggerClassName }) {
  const dialogRef = useRef(null);
  const [estado, setEstado] = useState(ESTADOS.INICIAL);
  const [error, setError] = useState('');

  function abrir() {
    setEstado(ESTADOS.INICIAL);
    setError('');
    dialogRef.current?.showModal();
  }

  function cerrar() {
    dialogRef.current?.close();
  }

  async function enviar(evento) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const datos = Object.fromEntries(new FormData(formulario));

    setEstado(ESTADOS.ENVIANDO);
    setError('');

    const MENSAJE_GENERICO = 'No se pudo enviar el mensaje. Inténtalo de nuevo en un momento.';

    try {
      const respuesta = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      });

      // Si la respuesta no es JSON (por ejemplo en "npm run dev" sin
      // "vercel dev", donde /api/contacto no existe y Vite devuelve el
      // index.html), no hay un mensaje de error específico que mostrar.
      const resultado = await respuesta.json().catch(() => null);

      if (!respuesta.ok || !resultado?.ok) {
        throw new ErrorFormulario(resultado?.error || MENSAJE_GENERICO);
      }

      setEstado(ESTADOS.ENVIADO);
      track('contacto_enviado');
      formulario.reset();
    } catch (excepcion) {
      setEstado(ESTADOS.ERROR);
      setError(excepcion instanceof ErrorFormulario ? excepcion.message : MENSAJE_GENERICO);
    }
  }

  return (
    <>
      <button type="button" className={triggerClassName} onClick={abrir}>
        O escríbenos por email
      </button>

      <dialog ref={dialogRef} className={styles.dialogo} aria-labelledby="titulo-dialogo-contacto">
        <button type="button" className={styles.cerrar} onClick={cerrar} aria-label="Cerrar">
          ×
        </button>

        {estado === ESTADOS.ENVIADO ? (
          <div className={styles.confirmacion}>
            <p id="titulo-dialogo-contacto" className={styles.tituloConfirmacion}>
              Mensaje enviado
            </p>
            <p>Te contestamos en cuanto lo leamos.</p>
            <button type="button" className={styles.boton} onClick={cerrar}>
              Cerrar
            </button>
          </div>
        ) : (
          <form className={styles.formulario} onSubmit={enviar}>
            <h2 id="titulo-dialogo-contacto" className={styles.titulo}>
              Escríbenos
            </h2>

            <label className={styles.campo}>
              <span>Nombre</span>
              <input type="text" name="nombre" required maxLength={80} autoComplete="name" />
            </label>

            <label className={styles.campo}>
              <span>Email</span>
              <input type="email" name="email" required maxLength={254} autoComplete="email" />
            </label>

            <label className={styles.campo}>
              <span>Mensaje</span>
              <textarea name="mensaje" required minLength={10} maxLength={1000} rows={4} />
            </label>

            {/* Honeypot: oculto para personas, visible para bots que
                rellenan todos los campos de un formulario. */}
            <label className={styles.trampa} aria-hidden="true">
              <span>Empresa</span>
              <input type="text" name="empresa" tabIndex={-1} autoComplete="off" />
            </label>

            {estado === ESTADOS.ERROR && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}

            <button type="submit" className={styles.boton} disabled={estado === ESTADOS.ENVIANDO}>
              {estado === ESTADOS.ENVIANDO ? 'Enviando…' : 'Enviar mensaje'}
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}
