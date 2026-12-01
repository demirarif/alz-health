(() => {
  "use strict";

  const { addDict, onLang, t } = window.HTE;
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
      "contact.ankaraPhone": "+90 312 219 02 00",
      "contact.emailValue": "info@alzgrup.com.tr",
      "contact.whatsapp": "Chat on WhatsApp",
      "contact.demo": "This is a demo form. It checks your entries in the browser. Use the email link for a reply.",
      "contact.name": "Name",
      "contact.email": "Email address",
      "contact.phone": "Phone (optional)",
      "contact.topic": "Topic",
      "contact.general": "General enquiry",
      "contact.visitor": "Visiting the expo",
      "contact.exhibit": "Exhibiting",
      "contact.b2b": "B2B",
      "contact.body": "Your message",
      "contact.submit": "Submit demo",
      "contact.nameError": "Enter your name.",
      "contact.emailError": "Enter a valid email address.",
      "contact.messageError": "Enter a message.",
      "contact.success": "Demo validation succeeded. Your entries stayed in this browser.",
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
      "contact.ankaraPhone": "+90 312 219 02 00",
      "contact.emailValue": "info@alzgrup.com.tr",
      "contact.whatsapp": "WhatsApp’tan yazın",
      "contact.demo": "Bu demo formu bilgilerinizi tarayıcıda doğrular. Yanıt almak için e-posta bağlantısını kullanın.",
      "contact.name": "Ad soyad",
      "contact.email": "E-posta adresi",
      "contact.phone": "Telefon (isteğe bağlı)",
      "contact.topic": "Konu",
      "contact.general": "Genel bilgi",
      "contact.visitor": "Fuar ziyareti",
      "contact.exhibit": "Standlı katılım",
      "contact.b2b": "B2B",
      "contact.body": "Mesajınız",
      "contact.submit": "Demo formunu gönder",
      "contact.nameError": "Adınızı ve soyadınızı girin.",
      "contact.emailError": "Geçerli bir e-posta adresi girin.",
      "contact.messageError": "Mesajınızı girin.",
      "contact.success": "Demo formu doğrulandı. Bilgileriniz bu tarayıcıda kaldı.",
      "contact.whatsappMessage": "Merhaba! Sağlık Turizmi Fuarları hakkında bir sorum var."
    }
  });

  const form = document.querySelector("#contactForm");
  const status = document.querySelector("#contactStatus");
  const whatsApp = document.querySelector("#contactWhatsApp");
  const requiredFields = ["name", "email", "message"].map((name) => form.elements.namedItem(name));

  function renderLinks() {
    for (const link of document.querySelectorAll("[data-contact-map]")) {
      const address = t(`contact.${link.dataset.contactMap}Address`);
      link.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    }
    const sharedWhatsApp = document.querySelector(".wa-fab[data-wa], .site-actions [data-wa], [data-wa]");
    const baseHref = sharedWhatsApp?.href && !sharedWhatsApp.href.endsWith("wa.me/")
      ? sharedWhatsApp.href
      : "https://wa.me/903122190200";
    try {
      const url = new URL(baseHref);
      url.searchParams.set("text", t("contact.whatsappMessage"));
      whatsApp.href = url.href;
    } catch {
      whatsApp.href = `https://wa.me/903122190200?text=${encodeURIComponent(t("contact.whatsappMessage"))}`;
    }
  }

  function showStatus(key) {
    status.dataset.i18n = key;
    status.textContent = t(key);
    status.classList.toggle("is-error", key.endsWith("Error"));
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = requiredFields.filter((field) => !field.validity.valid || !field.value.trim());
    requiredFields.forEach((field) => field.removeAttribute("aria-invalid"));
    if (invalid.length) {
      invalid.forEach((field) => field.setAttribute("aria-invalid", "true"));
      showStatus(`contact.${invalid[0].name}Error`);
      invalid[0].focus();
      return;
    }
    form.reset();
    showStatus("contact.success");
  });

  form.addEventListener("input", ({ target }) => {
    target.removeAttribute("aria-invalid");
    status.removeAttribute("data-i18n");
    status.textContent = "";
  });

  onLang(renderLinks);
  renderLinks();
})();
