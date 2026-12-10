/* =========================================
   LO PROPIO DE ESTA TARJETA
   Conecta cada botón con su enlace.
   Los enlaces se leen de config.js,
   así que aquí no hace falta cambiar nada.
   ========================================= */


/* ----- Botones principales ----- */
connectButton("btnAppointment", CONFIG.links.appointment);
connectButton("btnLocation", CONFIG.links.location);
connectButton("btnServices", CONFIG.links.services);
connectButton("btnAbout", CONFIG.links.about);
connectButton("btnFaq", CONFIG.links.faq);

// Chat: usa el enlace de "chat" si existe; si no, arma el de WhatsApp
connectButton(
  "btnChat",
  CONFIG.links.chat || whatsappLink(CONFIG.whatsapp.number, CONFIG.whatsapp.message)
);


/* ----- Redes sociales -----
   Cada red tiene su botón con id "btn" + nombre (btnFacebook, btnInstagram…).
   Si una red no está en config.js, su ícono se oculta. */
const socialButtons = {
  facebook: "btnFacebook",
  instagram: "btnInstagram",
  tiktok: "btnTiktok",
  youtube: "btnYoutube",
  linkedin: "btnLinkedin",
  spotify: "btnSpotify"
};

Object.keys(socialButtons).forEach(function (network) {
  const id = socialButtons[network];
  if (network in CONFIG.social) {
    connectButton(id, CONFIG.social[network]);
  } else {
    const button = document.getElementById(id);
    if (button) button.hidden = true;
  }
});


/* ----- Guarda mi contacto -----
   Celular: abre el archivo file/contact.vcf.
   Computadora: abre la ventana con el código QR. */
const vcard = buildVCard(CONFIG.contact);

document.getElementById("btnContact").addEventListener("click", function () {
  if (isMobile()) {
    openVCardFile(CONFIG.vcardFile);
  } else {
    drawQR("qrBox", vcard);
    openModal("qrModal", "btnCloseQr");
  }
});

// Enlace dentro de la ventana para descargar el contacto en la computadora
document.getElementById("btnDownloadVcard").addEventListener("click", function () {
  downloadVCard(vcard, CONFIG.vcardFileName);
});

setupModal("qrModal", "btnCloseQr");


/* ----- Escalar la tarjeta según la pantalla ----- */
function fitCard() {
  scaleCard("card", "stage");
}

fitCard();                                   // apenas carga
window.addEventListener("load", fitCard);    // cuando terminan de cargar las imágenes
window.addEventListener("resize", fitCard);  // si se gira el celular o cambia la ventana
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(fitCard);        // cuando carga la fuente Montserrat
}
