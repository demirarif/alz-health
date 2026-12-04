/* contact.html · Contact page connected to POST /v1/contact (T08). */
(() => {
  "use strict";

  const H = window.HTE;
  const API = window.HTE_API;
  const form = document.querySelector("#contactForm");
  if (!H || !API || !form) return;

  const { addDict, esc, onLang, t } = H;
  const CONTACT_WA = "https://wa.me/447426975794";

  addDict({
    en: {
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
      "contact.ankaraAddress": "Dumlupınar Bulvarı No: 6, Armada İş Merkezi A Blok No: 5, 06560 Söğütözü, Ankara, Türkiye",
      "contact.directions": "Directions",
      "contact.ankaraDirections": "Directions to the Ankara office",
      "contact.channels": "Phone, email and WhatsApp",
      "contact.emailValue": "contact@healthtourismexpos.com",
      "contact.whatsapp": "Chat on WhatsApp",
      "contact.formHint": "Send your message directly to our team and we will get back to you.",
      "contact.name": "Name",
      "contact.email": "Email address",
      "contact.phone": "Phone number",
      "contact.topic": "Topic",
      "contact.general": "General enquiry",
      "contact.visitor": "Visiting the expo",
      "contact.exhibit": "Exhibiting",
      "contact.b2b": "B2B",
      "contact.body": "Your message",
      "contact.submit": "Send message",
      "contact.submitting": "Sending…",
      "contact.nameError": "Enter your full name.",
      "contact.emailError": "Enter a valid email address.",
      "contact.phoneError": "Enter a valid phone number (include country code if outside UK/Türkiye).",
      "contact.messageError": "Enter your message.",
      "contact.turnstileRequired": "Please complete the security check before sending.",
      "contact.turnstileFailed": "Security verification expired or failed. Please complete the check and try again.",
      "contact.turnstileConfig": "We could not open the security check. Please email contact@healthtourismexpos.com directly.",
      "contact.rateLimited": "Too many messages sent in a short time. Please wait a minute and try again.",
      "contact.conflict": "Your message details changed since the previous attempt. Please click send again.",
      "contact.serverError": "We could not send your message right now. Your details are still filled in above — please try again, or email contact@healthtourismexpos.com if the issue persists.",
      "contact.sent": "Thank you — your message has been received. Our team will get back to you shortly.",
      "contact.whatsappMessage": "Hello! I have a question about Health Tourism Expos.",
    },
    tr: {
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
      "contact.ankaraAddress": "Dumlupınar Bulvarı No: 6, Armada İş Merkezi A Blok No: 5, 06560 Söğütözü, Ankara, Türkiye",
      "contact.directions": "Yol tarifi",
      "contact.ankaraDirections": "Ankara ofisine yol tarifi",
      "contact.channels": "Telefon, e-posta ve WhatsApp",
      "contact.emailValue": "contact@healthtourismexpos.com",
      "contact.whatsapp": "WhatsApp’tan yazın",
      "contact.formHint": "Mesajınızı doğrudan ekibimize iletin; en kısa sürede size dönüş yapacağız.",
      "contact.name": "Ad soyad",
      "contact.email": "E-posta adresi",
      "contact.phone": "Telefon numarası",
      "contact.topic": "Konu",
      "contact.general": "Genel bilgi",
      "contact.visitor": "Fuar ziyareti",
      "contact.exhibit": "Standlı katılım",
      "contact.b2b": "B2B",
      "contact.body": "Mesajınız",
      "contact.submit": "Mesaj gönder",
      "contact.submitting": "Gönderiliyor…",
      "contact.nameError": "Adınızı ve soyadınızı girin.",
      "contact.emailError": "Geçerli bir e-posta adresi girin.",
      "contact.phoneError": "Geçerli bir telefon numarası girin (yurt dışı numaralar için ülke koduyla).",
      "contact.messageError": "Mesajınızı girin.",
      "contact.turnstileRequired": "Göndermeden önce güvenlik doğrulamasını tamamlayın.",
      "contact.turnstileFailed": "Güvenlik doğrulaması başarısız oldu veya süresi doldu. Lütfen doğrulamayı tamamlayıp yeniden deneyin.",
      "contact.turnstileConfig": "Güvenlik doğrulaması açılamadı. Doğrudan contact@healthtourismexpos.com adresine yazabilirsiniz.",
      "contact.rateLimited": "Kısa sürede çok fazla mesaj gönderildi. Lütfen bir dakika bekleyip yeniden deneyin.",
      "contact.conflict": "Önceki denemeden sonra mesaj bilgileri değişti. Lütfen yeniden göndermeyi deneyin.",
      "contact.serverError": "Mesajınız şu anda gönderilemedi. Bilgileriniz yukarıda korunuyor — lütfen yeniden deneyin; sorun sürerse contact@healthtourismexpos.com adresinden bize ulaşın.",
      "contact.sent": "Teşekkürler — mesajınız alındı. Ekibimiz en kısa sürede size dönüş yapacaktır.",
      "contact.whatsappMessage": "Merhaba! Sağlık Turizmi Fuarları hakkında bir sorum var.",
    },
  });

  const statusEl = document.querySelector("#contactStatus");
  const submitBtn = document.querySelector("#contactSubmitBtn");
  const turnstileSlot = document.querySelector("#contactTurnstile");
  const whatsApp = document.querySelector("#contactWhatsApp");
  const fieldNames = ["name", "email", "phone", "message"];
  const fields = Object.fromEntries(fieldNames.map((n) => [n, form.elements.namedItem(n)]));
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const phoneOk = (v) => /^\+?[0-9()][0-9\s().-]{4,29}$/.test(v) && v.replace(/\D/g, "").length >= 7;

  let idempotencyKey = API.newIdempotencyKey();
  let submitting = false;
  let turnstileCtrl = null;
  let turnstileConfigMissing = false;
  let statusState = null; // { key, kind: 'success' | 'error' }

  function renderLinks() {
    for (const link of document.querySelectorAll("[data-contact-map]")) {
      const address = t(`contact.${link.dataset.contactMap}Address`);
      link.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    }
    if (whatsApp) {
      whatsApp.href = `${CONTACT_WA}?text=${encodeURIComponent(t("contact.whatsappMessage"))}`;
    }
  }

  function setStatus(key, kind) {
    statusState = key ? { key, kind } : null;
    statusEl.classList.remove("is-success", "is-error");
    if (!key) {
      statusEl.innerHTML = "";
      return;
    }
    statusEl.classList.add(kind === "success" ? "is-success" : "is-error");
    statusEl.innerHTML = esc(t(key)).replace(
      "contact@healthtourismexpos.com",
      '<a href="mailto:contact@healthtourismexpos.com">contact@healthtourismexpos.com</a>',
    );
  }

  function setFieldError(name, dictKey) {
    const errEl = form.querySelector(`[data-contact-err="${name}"]`);
    if (errEl) {
      errEl.textContent = dictKey ? t(dictKey) : "";
      errEl.hidden = !dictKey;
    }
    const input = fields[name];
    if (input) {
      if (dictKey) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
  }

  function clearAllErrors() {
    for (const n of [...fieldNames, "turnstile"]) setFieldError(n, "");
    setStatus("", "error");
  }

  function setSubmitting(busy) {
    submitting = busy;
    submitBtn.disabled = busy;
    submitBtn.setAttribute("aria-busy", String(busy));
    const span = submitBtn.querySelector("span");
    if (span) span.textContent = t(busy ? "contact.submitting" : "contact.submit");
  }

  function mountContactTurnstile() {
    if (turnstileCtrl) {
      turnstileCtrl.remove();
      turnstileCtrl = null;
    }
    if (!turnstileSlot) return;
    turnstileConfigMissing = false;
    turnstileCtrl = API.mountTurnstile(turnstileSlot, {
      action: "contact",
      language: H.lang,
      onToken() {
        setFieldError("turnstile", "");
      },
      onExpired() {
        setFieldError("turnstile", "contact.turnstileFailed");
      },
      onError(reason) {
        if (reason === "config_missing") {
          turnstileConfigMissing = true;
          setFieldError("turnstile", "contact.turnstileConfig");
        } else {
          setFieldError("turnstile", "contact.turnstileFailed");
        }
      },
    });
  }

  function validateClient() {
    clearAllErrors();
    let firstInvalid = null;

    const nameVal = fields.name.value.trim();
    const emailVal = fields.email.value.trim();
    const phoneVal = fields.phone.value.trim();
    const msgVal = fields.message.value.trim();

    if (!nameVal) {
      setFieldError("name", "contact.nameError");
      firstInvalid ||= fields.name;
    }
    if (!emailVal || !emailOk(emailVal)) {
      setFieldError("email", "contact.emailError");
      firstInvalid ||= fields.email;
    }
    if (!phoneVal || !phoneOk(phoneVal)) {
      setFieldError("phone", "contact.phoneError");
      firstInvalid ||= fields.phone;
    }
    if (!msgVal) {
      setFieldError("message", "contact.messageError");
      firstInvalid ||= fields.message;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }

    if (turnstileConfigMissing) {
      setFieldError("turnstile", "contact.turnstileConfig");
      return false;
    }
    const token = turnstileCtrl ? turnstileCtrl.getToken() : "";
    if (!token) {
      setFieldError("turnstile", "contact.turnstileRequired");
      return false;
    }
    return true;
  }

  async function submitContact() {
    if (submitting) return;
    const topic = form.elements.namedItem("topic").value;
    const hpField = form.elements.namedItem("hp");
    const hpVal = hpField && typeof hpField.value === "string" ? hpField.value : "";
    const payload = {
      kind: API.contactKinds[topic] || "general",
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      phone: fields.phone.value.trim(),
      message: fields.message.value.trim(),
      locale: H.lang === "tr" ? "tr" : "en",
      turnstile_token: turnstileCtrl ? turnstileCtrl.getToken() : "",
      idempotency_key: idempotencyKey,
    };
    if (hpVal.trim()) payload.hp = hpVal.slice(0, 200);

    setSubmitting(true);
    const res = await API.postJson("/v1/contact", payload);
    setSubmitting(false);

    if (res.status === 202 && res.data && res.data.ok === true) {
      form.reset();
      idempotencyKey = API.newIdempotencyKey();
      turnstileCtrl?.reset();
      setStatus("contact.sent", "success");
      return;
    }

    if (res.networkError || res.status >= 500) {
      setStatus("contact.serverError", "error");
      return;
    }

    if (res.status === 400 && res.data && Array.isArray(res.data.errors)) {
      let firstEl = null;
      let mappedAny = false;
      for (const err of res.data.errors) {
        if (err.field === "name") {
          setFieldError("name", "contact.nameError");
          firstEl ||= fields.name;
          mappedAny = true;
        } else if (err.field === "email") {
          setFieldError("email", "contact.emailError");
          firstEl ||= fields.email;
          mappedAny = true;
        } else if (err.field === "phone") {
          setFieldError("phone", "contact.phoneError");
          firstEl ||= fields.phone;
          mappedAny = true;
        } else if (err.field === "message") {
          setFieldError("message", "contact.messageError");
          firstEl ||= fields.message;
          mappedAny = true;
        } else if (err.field === "turnstile_token") {
          setFieldError("turnstile", "contact.turnstileRequired");
          mappedAny = true;
        }
      }
      if (!mappedAny) {
        setStatus("contact.serverError", "error");
        return;
      }
      firstEl?.focus();
      return;
    }

    if (res.status === 403 || (res.data && res.data.code === "turnstile")) {
      setFieldError("turnstile", "contact.turnstileFailed");
      turnstileCtrl?.reset();
      return;
    }

    if (res.status === 409 || (res.data && res.data.code === "idempotency_conflict")) {
      idempotencyKey = API.newIdempotencyKey();
      setStatus("contact.conflict", "error");
      turnstileCtrl?.reset();
      return;
    }

    if (res.status === 429 || (res.data && res.data.code === "rate_limited")) {
      setStatus("contact.rateLimited", "error");
      return;
    }

    setStatus("contact.serverError", "error");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateClient()) return;
    void submitContact();
  });

  form.addEventListener("input", ({ target }) => {
    if (target && target.name) {
      setFieldError(target.name, "");
    }
    if (statusState && statusState.kind === "error") {
      setStatus("", "error");
    }
  });

  onLang(() => {
    renderLinks();
    if (statusState) setStatus(statusState.key, statusState.kind);
    mountContactTurnstile();
  });

  renderLinks();
  mountContactTurnstile();
})();
