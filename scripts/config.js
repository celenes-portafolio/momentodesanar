/* =========================================
   CONFIGURACIÓN DE LA TARJETA
   Aquí llenas los enlaces y los datos de Sonia.
   Es el único archivo que necesitas modificar.

   Cómo llenarlo:
   - Pega cada enlace entre las comillas: "https://..."
   - Si un enlace queda vacío (""), al tocar el botón
     sale el aviso "Enlace pendiente".
   - Si Sonia NO tiene alguna red social, borra esa
     línea completa y el ícono desaparece solo.
   - Después de guardar, cambia ?v=1 por ?v=2 en
     index.html (en la línea de config.js) para que
     los celulares vean el cambio de inmediato.
   ========================================= */

const CONFIG = {

  /* ----- BOTONES DE LA TARJETA ----- */
  links: {
    // "Agenda tu cita": enlace de Calendly, Google Calendar, WhatsApp, etc.
    appointment: "",

    // "Dirección del consultorio": enlace de Google Maps (Compartir → Copiar enlace)
    location: "",

    // "Chatea conmigo": se arma solo con el número de WhatsApp de abajo.
    // Si prefieres otro enlace, pégalo aquí y tendrá prioridad.
    chat: "",

    // "Conoce mis servicios": página web o PDF.
    // Si es un PDF, súbelo a la carpeta file y escribe: "file/services.pdf"
    services: "",

    // "Conoce más sobre mí": página web, PDF o video
    about: "",

    // "Preguntas frecuentes": página web o PDF
    faq: ""
  },

  /* ----- WHATSAPP ----- */
  whatsapp: {
    // Número con código de país, solo números, sin espacios ni +
    // Ejemplo Colombia: "573001234567"
    number: "",
    // Mensaje que aparece escrito al abrir el chat
    message: "Hola Sonia, vengo de tu tarjeta digital y me gustaría más información."
  },

  /* ----- REDES SOCIALES ----- */
  // Borra la línea de la red que Sonia no tenga.
  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
    youtube: "",
    linkedin: "",
    spotify: ""
  },

  /* ----- DATOS DEL CONTACTO (para "Guarda mi contacto") ----- */
  // Esto es lo que se guarda en el celular de la persona.
  // Lo que dejes vacío ("") no aparece en el contacto.
  contact: {
    firstName: "Sonia",
    lastName: "",
    company: "Momento de Sanar",
    jobTitle: "Psicóloga",
    phone: "",            // con código de país, ejemplo: "+57 300 123 4567"
    email: "",
    website: "https://momentodesanar.klickscreatives.co.uk",
    address: "",          // ejemplo: "Calle 10 # 20-30, Consultorio 201"
    city: "",
    country: "",
    note: "Acompañamiento psicológico para tu bienestar emocional."
  },

  // Nombre del archivo que se descarga (sin espacios ni tildes)
  vcardFileName: "momento-de-sanar.vcf"
};
