/* contact.html · Contact page (Gemini · ALZ 2. PDF Revizyon 2 Ara 2026) */
(() => {
  "use strict";

  const { addDict, onLang, t, emailDraft } = window.HTE;
  const CONTACT_WA = "https://wa.me/31621343021";

  addDict({
    "en": {
      "contact.docTitle": "Contact · ALZ International",
      "contact.breadcrumb": "Breadcrumb",
      "contact.home": "Home",
      "contact.title": "Contact",
      "contact.crumb": "Contact",
      "contact.eyebrow": "ALZ International",
      "contact.lead": "Contact the ALZ International team about visiting, exhibiting or taking part in B2B.",
      "contact.message": "Write to us",
      "contact.faq": "Frequently asked questions",
      "contact.detailsAria": "Contact information and form",
      "contact.offices": "Our office",
      "contact.company": "ALZ Grup Uluslararası Fuar Kongre ve Danışmanlık A.Ş.",
      "contact.ankara": "Ankara Headquarters",
      "contact.ankaraAddress": "Dumlupınar Bulvarı No: 6, Armada İş Merkezi, 6th floor, Söğütözü, Ankara, Türkiye",
      "contact.directions": "Directions",
      "contact.ankaraDirections": "Directions to the Ankara office",
      "contact.channels": "Phone, email and WhatsApp",
      "contact.euPhone": "+31 6 21343021",
      "contact.ankaraPhone": "+90 312 219 02 00",
      "contact.emailValue": "info@alzgrup.com.tr",
      "contact.whatsapp": "Chat on WhatsApp",
      "contact.formHint": "Write your message here, then send it from your email app.",
      "contact.name": "Name",
      "contact.email": "Email address",
      "contact.phone": "Phone number",
      "contact.topic": "Topic",
      "contact.general": "General enquiry",
      "contact.visitor": "Visiting the expo",
      "contact.exhibit": "Exhibiting",
      "contact.b2b": "B2B",
      "contact.body": "Your message",
      "contact.submit": "Prepare email", "contact.openDraft": "Open email app",
      "contact.nameError": "Enter your name.",
      "contact.emailError": "Enter a valid email address.",
      "contact.phoneError": "Enter a valid phone number.",
      "contact.messageError": "Enter a message.",
      "contact.draftReady": "Your email is ready to send.",
      "contact.whatsappMessage": "Hello! I have a question about Health Tourism Expos."
    },
    "tr": {
      "contact.docTitle": "İletişim · ALZ International",
      "contact.breadcrumb": "Sayfa yolu",
      "contact.home": "Ana sayfa",
      "contact.title": "İletişim",
      "contact.crumb": "İletişim",
      "contact.eyebrow": "ALZ International",
      "contact.lead": "Ziyaret, standlı katılım veya B2B hakkında ALZ International ekibiyle iletişime geçin.",
      "contact.message": "Bize yazın",
      "contact.faq": "Sıkça sorulan sorular",
      "contact.detailsAria": "İletişim bilgileri ve formu",
      "contact.offices": "Ofisimiz",
      "contact.company": "ALZ Grup Uluslararası Fuar Kongre ve Danışmanlık A.Ş.",
      "contact.ankara": "Ankara Merkez Ofis",
      "contact.ankaraAddress": "Dumlupınar Bulvarı No: 6, Armada İş Merkezi, Kat: 6, Söğütözü, Ankara, Türkiye",
      "contact.directions": "Yol tarifi",
      "contact.ankaraDirections": "Ankara ofisine yol tarifi",
      "contact.channels": "Telefon, e-posta ve WhatsApp",
      "contact.euPhone": "+31 6 21343021",
      "contact.ankaraPhone": "+90 312 219 02 00",
      "contact.emailValue": "info@alzgrup.com.tr",
      "contact.whatsapp": "WhatsApp’tan yazın",
      "contact.formHint": "Mesajınızı buraya yazın, ardından e-posta uygulamanızdan gönderin.",
      "contact.name": "Ad soyad",
      "contact.email": "E-posta adresi",
      "contact.phone": "Telefon numarası",
      "contact.topic": "Konu",
      "contact.general": "Genel bilgi",
      "contact.visitor": "Fuar ziyareti",
      "contact.exhibit": "Standlı katılım",
      "contact.b2b": "B2B",
      "contact.body": "Mesajınız",
      "contact.submit": "E-postayı hazırla", "contact.openDraft": "E-posta uygulamasını aç",
      "contact.nameError": "Adınızı ve soyadınızı girin.",
      "contact.emailError": "Geçerli bir e-posta adresi girin.",
      "contact.phoneError": "Geçerli bir telefon numarası girin.",
      "contact.messageError": "Mesajınızı girin.",
      "contact.draftReady": "E-postanız gönderilmeye hazır.",
      "contact.whatsappMessage": "Merhaba! Sağlık Turizmi Fuarları hakkında bir sorum var."
    }
  });

  const form = document.querySelector("#contactForm");
  const status = document.querySelector("#contactStatus");
  const draft = document.querySelector("#contactDraft");
  const whatsApp = document.querySelector("#contactWhatsApp");
  const requiredFields = ["name", "email", "phone", "message"].map((name) => form.elements.namedItem(name));
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const phoneOk = (v) => v.replace(/\D/g, "").length >= 7;

  function renderLinks() {
    for (const link of document.querySelectorAll("[data-contact-map]")) {
      const address = t(`contact.${link.dataset.contactMap}Address`);
      link.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    }
    whatsApp.href = `${CONTACT_WA}?text=${encodeURIComponent(t("contact.whatsappMessage"))}`;
  }

  function showStatus(key) {
    status.dataset.i18n = key;
    status.textContent = t(key);
    status.classList.toggle("is-error", key.endsWith("Error"));
  }

  function isFieldInvalid(field) {
    const val = field.value.trim();
    if (!val || !field.validity.valid) return true;
    if (field.name === "email" && !emailOk(val)) return true;
    if (field.name === "phone" && !phoneOk(val)) return true;
    return false;
  }

  function draftHref() {
    const fields = form.elements;
    const topic = t(`contact.${fields.topic.value}`);
    const lines = requiredFields.slice(0, 3).map((field) => `${t(`contact.${field.name}`)}: ${field.value.trim()}`);
    return emailDraft(`ALZ · ${topic}`, [...lines, "", fields.message.value.trim()]);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = requiredFields.filter(isFieldInvalid);
    requiredFields.forEach((field) => field.removeAttribute("aria-invalid"));
    if (invalid.length) {
      invalid.forEach((field) => field.setAttribute("aria-invalid", "true"));
      showStatus(`contact.${invalid[0].name}Error`);
      invalid[0].focus();
      return;
    }
    draft.href = draftHref();
    draft.hidden = false;
    showStatus("contact.draftReady");
  });

  form.addEventListener("input", ({ target }) => {
    target.removeAttribute("aria-invalid");
    draft.hidden = true;
    status.removeAttribute("data-i18n");
    status.textContent = "";
  });

  onLang(() => {
    renderLinks();
    if (!draft.hidden) draft.href = draftHref();
  });
  renderLinks();
})();
