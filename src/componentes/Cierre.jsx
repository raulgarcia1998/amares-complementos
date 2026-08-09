import { track } from '@vercel/analytics/react';
import { ImagenResponsiva } from './ImagenResponsiva';
import { DialogoContacto } from './DialogoContacto';
import styles from './Cierre.module.css';

// wa.me es el enlace oficial de "click to chat" de WhatsApp: en móvil
// abre la app directamente, en PC abre WhatsApp Web, sin necesidad de
// detectar el dispositivo. Número en formato internacional, sin "+".
const MENSAJE_WHATSAPP =
  'Hola, he visto la web de Amares Complementos y me gustaría preguntar por...';
const ENLACE_WHATSAPP = `https://wa.me/34608286898?text=${encodeURIComponent(MENSAJE_WHATSAPP)}`;
const ENLACE_INSTAGRAM = 'https://www.instagram.com/studio.amares/';

export function Cierre() {
  return (
    <section id="hablar" className={`${styles.cierre} seccion`} aria-labelledby="titulo-cierre">
      <div className={styles.panelFoto}>
        <ImagenResponsiva
          nombreBase="tara-yates-ZL7JpQ3d1Yk-unsplash"
          alt="Una mano sostiene tres collares delicados de oro rosa: una llave con piedra luna y dos colgantes de nácar"
          sizes="(max-width: 780px) 100vw, 45vw"
          className={styles.foto}
        />
      </div>
      <div className={styles.texto}>
        <p className="etiqueta">Hablemos</p>
        <h2 id="titulo-cierre" className={styles.titulo}>
          Para regalar, o para ti
        </h2>
        <p className={styles.parrafo}>
          Cuéntanos qué pieza te ha gustado, si es para una ocasión
          concreta o si tienes dudas de talla o de material.
          Respondemos por WhatsApp e Instagram.
        </p>
        <div className={styles.enlaces}>
          <a
            className={styles.boton}
            href={ENLACE_WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('whatsapp_click')}
          >
            Escribir por WhatsApp
          </a>
          <a
            className={styles.enlaceSecundario}
            href={ENLACE_INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('instagram_click', { origen: 'cierre' })}
          >
            Ver Instagram
          </a>
        </div>
        <DialogoContacto triggerClassName={styles.enlaceTerciario} />
      </div>
    </section>
  );
}
