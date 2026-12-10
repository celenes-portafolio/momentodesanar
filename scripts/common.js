/* =========================================
   FUNCIONES COMPARTIDAS
   Funciones que sirven para cualquier tarjeta.
   Puedes copiar este archivo tal cual a tus
   próximos proyectos.
   ========================================= */


/* ----- ¿Es un celular o tablet? ----- */
function isMobile() {
  const ua = navigator.userAgent;
  // El iPad nuevo se presenta como "Mac", por eso se revisa si tiene pantalla táctil
  const isIpad = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  return /Android|iPhone|iPad|iPod/i.test(ua) || isIpad;
}

/* ----- ¿Es un iPhone o iPad? ----- */
function isIOS() {
  const ua = navigator.userAgent;
  const isIpad = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  return /iPhone|iPad|iPod/i.test(ua) || isIpad;
}


/* ----- Abrir un enlace -----
   Los enlaces de internet se abren en una pestaña nueva.
   Los de teléfono, correo o archivos locales, en la misma. */
function openLink(url) {
  const isWeb = /^https?:\/\//i.test(url);
  if (isWeb) {
    window.open(url, "_blank", "noopener");
  } else {
    window.location.href = url;
  }
}


/* ----- Conectar un botón con su enlace -----
   id:  el id del botón en el HTML (por ejemplo "btnFaq")
   url: el enlace que viene de config.js
   Si el enlace está vacío, muestra "Enlace pendiente". */
function connectButton(id, url) {
  const button = document.getElementById(id);
  if (!button) {
    console.warn("No encontré el botón con id: " + id);
    return;
  }
  button.addEventListener("click", function () {
    if (url) {
      openLink(url);
    } else {
      showToast("Enlace pendiente");
    }
  });
}


/* ----- Mensajito temporal en la parte de abajo ----- */
let toastTimer;
function showToast(text) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2200);
}


/* ----- Armar el enlace de WhatsApp ----- */
function whatsappLink(number, message) {
  const cleanNumber = String(number || "").replace(/\D/g, "");
  if (!cleanNumber) return "";
  return "https://wa.me/" + cleanNumber + "?text=" + encodeURIComponent(message || "");
}


/* =========================================
   ESCALAR LA TARJETA
   Mide la pantalla y agranda o achica la tarjeta
   para que se vea completa, sin hacer scroll.
   - En celular: ocupa todo el ancho.
   - En computadora: tamaño normal (360 px),
     y solo se achica si la ventana es muy bajita.
   ========================================= */
function scaleCard(cardId, stageId) {
  const card = document.getElementById(cardId);
  const stage = document.getElementById(stageId);
  if (!card || !stage) return;

  const cardWidth = card.offsetWidth;    // 360
  const cardHeight = card.offsetHeight;  // alto real de la tarjeta
  const screenW = window.innerWidth;
  const screenH = window.innerHeight;
  const phoneSize = screenW <= 500;      // el mismo límite que el CSS

  let scale;
  if (phoneSize) {
    // Celular: llenar el ancho, pero sin pasarse del alto
    scale = Math.min(screenW / cardWidth, screenH / cardHeight);
  } else {
    // Computadora: dejar un margen alrededor y nunca agrandar
    scale = Math.min(1, (screenH - 48) / cardHeight, (screenW - 32) / cardWidth);
  }

  card.style.transform = "scale(" + scale + ")";
  stage.style.width = cardWidth * scale + "px";
  stage.style.height = cardHeight * scale + "px";
}


/* =========================================
   CONTACTO (vCard)
   ========================================= */

/* Limpia el texto para que no rompa el archivo .vcf */
function vcardText(value) {
  return String(value || "")
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/* Arma el texto de la vCard con los datos de config.js */
function buildVCard(c) {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:" + vcardText(c.lastName) + ";" + vcardText(c.firstName) + ";;;",
    "FN:" + vcardText([c.firstName, c.lastName].filter(Boolean).join(" "))
  ];
  if (c.company) lines.push("ORG:" + vcardText(c.company));
  if (c.jobTitle) lines.push("TITLE:" + vcardText(c.jobTitle));
  if (c.phone) lines.push("TEL;TYPE=CELL:" + c.phone.replace(/[^\d+]/g, ""));
  if (c.email) lines.push("EMAIL;TYPE=INTERNET:" + c.email);
  if (c.website) lines.push("URL:" + c.website);
  if (c.address || c.city || c.country) {
    lines.push("ADR;TYPE=WORK:;;" + vcardText(c.address) + ";" + vcardText(c.city) + ";;;" + vcardText(c.country));
  }
  if (c.note) lines.push("NOTE:" + vcardText(c.note));
  lines.push("END:VCARD");
  return lines.join("\r\n");
}

/* Abre el archivo .vcf real que está en la carpeta file (para celular)
   - iPhone: se abre la ficha del contacto con "Crear contacto nuevo".
   - Android: se descarga el archivo y la persona lo toca para guardarlo
     (Android no deja abrir Contactos directo desde una página web). */
function openVCardFile(path) {
  window.location.href = path;
}

/* Arma y descarga la vCard con los datos de config.js (para computadora) */
function downloadVCard(vcard, fileName) {
  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName || "contacto.vcf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}


/* =========================================
   CÓDIGO QR
   Usa la librería scripts/qrcode.js para dibujar el QR.
   ========================================= */
function drawQR(boxId, text) {
  const box = document.getElementById(boxId);
  if (!box || typeof qrcode === "undefined") return;
  qrcode.stringToBytes = qrcode.stringToBytesFuncs["UTF-8"]; // para que las tildes salgan bien
  const qr = qrcode(0, "M");   // 0 = tamaño automático, M = corrección media
  qr.addData(text, "Byte");
  qr.make();
  box.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
}


/* =========================================
   VENTANA (modal)
   Se abre, se cierra con la X, con la tecla Esc
   o tocando afuera de la ventana.
   ========================================= */
let lastFocus = null;

function openModal(modalId, focusId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  lastFocus = document.activeElement;
  modal.hidden = false;
  const focusEl = document.getElementById(focusId);
  if (focusEl) focusEl.focus();
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.hidden = true;
  if (lastFocus) lastFocus.focus();   // el teclado vuelve al botón que abrió la ventana
}

function setupModal(modalId, closeId) {
  const modal = document.getElementById(modalId);
  const closeBtn = document.getElementById(closeId);
  if (!modal) return;
  if (closeBtn) closeBtn.addEventListener("click", function () { closeModal(modalId); });
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal(modalId);   // clic afuera de la caja
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal(modalId);
  });
}
