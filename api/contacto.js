import { Resend } from 'resend';

// Variables de entorno requeridas en Vercel (Project Settings → Environment
// Variables), nunca en el código:
//   RESEND_API_KEY — API key de https://resend.com
//   EMAIL_DESTINO  — a qué correo llegan los mensajes del formulario
//
// Con el dominio de envío sin verificar en Resend, el remitente por
// defecto ("onboarding@resend.dev") solo entrega al correo con el que
// se creó la cuenta de Resend. Para enviar a cualquier destinatario
// hace falta verificar un dominio propio en el panel de Resend.

const EMAIL_MAX = 254;
const NOMBRE_MAX = 80;
const MENSAJE_MIN = 10;
const MENSAJE_MAX = 1000;
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validar(cuerpo) {
  const { nombre, email, mensaje } = cuerpo ?? {};

  if (typeof nombre !== 'string' || nombre.trim().length < 2 || nombre.length > NOMBRE_MAX) {
    return 'El nombre no es válido.';
  }
  if (typeof email !== 'string' || email.length > EMAIL_MAX || !REGEX_EMAIL.test(email)) {
    return 'El email no es válido.';
  }
  if (
    typeof mensaje !== 'string' ||
    mensaje.trim().length < MENSAJE_MIN ||
    mensaje.length > MENSAJE_MAX
  ) {
    return `El mensaje debe tener entre ${MENSAJE_MIN} y ${MENSAJE_MAX} caracteres.`;
  }
  return null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Método no permitido' });
    return;
  }

  const cuerpo = req.body ?? {};

  // Honeypot: campo oculto que un usuario real nunca rellena. Si
  // llega con contenido, es un bot — se responde éxito sin enviar
  // nada, para no darle pistas de qué lo delató.
  if (typeof cuerpo.empresa === 'string' && cuerpo.empresa.trim() !== '') {
    res.status(200).json({ ok: true });
    return;
  }

  const error = validar(cuerpo);
  if (error) {
    res.status(400).json({ ok: false, error });
    return;
  }

  const { RESEND_API_KEY, EMAIL_DESTINO } = process.env;
  if (!RESEND_API_KEY || !EMAIL_DESTINO) {
    console.error('Faltan RESEND_API_KEY o EMAIL_DESTINO en las variables de entorno.');
    res.status(500).json({ ok: false, error: 'El formulario no está disponible ahora mismo.' });
    return;
  }

  const { nombre, email, mensaje } = cuerpo;
  const resend = new Resend(RESEND_API_KEY);

  try {
    const { error: errorEnvio } = await resend.emails.send({
      from: 'Amares Complementos <onboarding@resend.dev>',
      to: EMAIL_DESTINO,
      replyTo: email,
      subject: `Nuevo mensaje de ${nombre} — Amares Complementos`,
      text: `De: ${nombre} <${email}>\n\n${mensaje}`,
    });

    if (errorEnvio) {
      console.error('Error de Resend:', errorEnvio);
      res.status(502).json({ ok: false, error: 'No se pudo enviar el mensaje.' });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (excepcion) {
    console.error('Error enviando el email:', excepcion);
    res.status(500).json({ ok: false, error: 'No se pudo enviar el mensaje.' });
  }
}
