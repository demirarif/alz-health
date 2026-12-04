/* Self-service registration management page (T25).
 * Reads the signed 60-day HMAC token ONLY from location.hash (#<token>) so it never touches query strings,
 * and sends it via Authorization: Bearer header to GET/PATCH /v1/registrations/self & POST .../cancel.
 */
(() => {
  "use strict";

  const H = window.HTE;
  const API = window.HTE_API;
  const root = document.getElementById("mrRoot");
  if (!H || !API || !root) return;

  const DIAL_CODES = ["+44", "+90", "+49", "+31", "+33", "+1", "+971", "+994", "+7"];
  const BRANCH_KEYS = [
    "Dental",
    "Hair Transplant",
    "Aesthetic Surgery",
    "Ophthalmology",
    "Orthopedics",
    "Oncology",
    "Cardiology",
    "Check-up",
    "IVF",
    "Bariatric",
  ];

  H.addDict({
    en: {
      "mr.docTitle": "Manage My Registration · ALZ Health Tourism Expos",
      "mr.crumb": "Manage registration",
      "mr.eyebrow": "Visitor self-service",
      "mr.title": "Manage my registration",
      "mr.lead": "Update your visitor details, pass type, visit day, or second attendee — or cancel your registration if your plans change.",
      "mr.loading": "Loading your registration…",
      "mr.missingTitle": "Management link required",
      "mr.missingBody": "Open the personal 'Manage my registration' link from your confirmation email to edit or cancel your pass.",
      "mr.invalidTitle": "Link is invalid or expired",
      "mr.invalidBody": "This management link is invalid or has expired after 60 days. Submit the free pass form with the same email to receive a fresh link, or write to contact@healthtourismexpos.com.",
      "mr.active": "Active registration",
      "mr.cancelled": "Cancelled registration",
      "mr.cancelledNotice": "This registration has been cancelled. If you cancelled it yourself, you can re-submit the free pass form with your email to request a reactivation link.",
      "mr.staffCancelledNotice": "This registration has been cancelled by the organiser. Please write to contact@healthtourismexpos.com if you need assistance.",
      "mr.email": "Email address (cannot be changed)",
      "mr.emailNote": "Email address cannot be changed. If you entered the wrong email address, please register again with the correct email.",
      "mr.firstName": "First name",
      "mr.lastName": "Last name",
      "mr.phone": "Phone number",
      "mr.ticketType": "Pass type",
      "mr.typeGeneral": "Visitor (Free)",
      "mr.typePro": "Healthcare / B2B Professional",
      "mr.visitDay": "Planned visit day",
      "mr.day1": "Day 1",
      "mr.day2": "Day 2",
      "mr.dayBoth": "Both days",
      "mr.secondToggle": "Bringing a second attendee (issues a separate QR pass)",
      "mr.secondName": "Second attendee full name",
      "mr.company": "Company / Clinic (optional)",
      "mr.category": "Organisation category",
      "mr.catNone": "Select category",
      "mr.catHospital": "Hospital",
      "mr.catClinic": "Clinic",
      "mr.catAgency": "Agency / Facilitator",
      "mr.catWellness": "Wellness",
      "mr.catOther": "Other",
      "mr.website": "Website (optional)",
      "mr.branches": "Interested specialties",
      "mr.delivery": "Pass delivery channels",
      "mr.chEmail": "Email",
      "mr.chWhatsapp": "WhatsApp",
      "mr.chSms": "SMS",
      "mr.marketing": "Receive expo reminders and future city announcements",
      "mr.editsLeft": "Daily edits remaining: {n} / 10",
      "mr.saveBtn": "Save changes",
      "mr.savingBtn": "Saving…",
      "mr.savedOk": "Your registration details have been updated.",
      "mr.savedWithMail": "Your registration was updated and a fresh confirmation email with your current QR pass(es) has been queued.",
      "mr.cancelBtn": "Cancel my registration",
      "mr.cancelConfirmText": "Are you sure you want to cancel your registration and deactivate your QR pass(es)?",
      "mr.cancelConfirmYes": "Yes, cancel registration",
      "mr.cancelConfirmNo": "Keep registration",
      "mr.cancelledSuccess": "Your registration has been cancelled.",
      "mr.errLimit": "You have reached today's 10-edit limit for this registration. Please try again tomorrow.",
      "mr.errValidation": "Please check your name, phone number, website URL, and selected delivery channels.",
      "mr.errServer": "Could not update your registration right now. Please try again or contact contact@healthtourismexpos.com.",
      "mr.goRegister": "Go to registration form",
    },
    tr: {
      "mr.docTitle": "Kaydımı Düzenle · ALZ Sağlık Turizmi Fuarları",
      "mr.crumb": "Kaydımı düzenle",
      "mr.eyebrow": "Ziyaretçi işlem alanı",
      "mr.title": "Kaydımı düzenle",
      "mr.lead": "Kişisel bilgilerinizi, bilet türünüzü, ziyaret gününüzü veya ikinci ziyaretçinizi güncelleyin; planınız değiştiyse kaydınızı iptal edin.",
      "mr.loading": "Kayıt bilgileriniz yükleniyor…",
      "mr.missingTitle": "Yönetim bağlantısı gerekli",
      "mr.missingBody": "Kaydınızı düzenlemek veya iptal etmek için onay e-postanızdaki 'Kaydımı düzenle' bağlantısını açın.",
      "mr.invalidTitle": "Bağlantı geçersiz veya süresi dolmuş",
      "mr.invalidBody": "Bu bağlantı geçersiz ya da 60 günlük süresi dolmuş. Aynı e-posta ile ücretsiz bilet formunu tekrar göndererek yeni bağlantı alabilir veya contact@healthtourismexpos.com adresine yazabilirsiniz.",
      "mr.active": "Aktif kayıt",
      "mr.cancelled": "İptal edilmiş kayıt",
      "mr.cancelledNotice": "Bu kayıt iptal edildi. Kaydı kendiniz iptal ettiyseniz aynı e-posta ile kayıt formunu göndererek yeniden etkinleştirme bağlantısı isteyebilirsiniz.",
      "mr.staffCancelledNotice": "Bu kayıt organizatör tarafından iptal edilmiştir. Yardım için lütfen contact@healthtourismexpos.com adresine yazın.",
      "mr.email": "E-posta adresi (değiştirilemez)",
      "mr.emailNote": "E-posta adresi değiştirilemez. Yanlış e-posta yazdıysanız doğru e-postayla yeniden kaydolun.",
      "mr.firstName": "Ad",
      "mr.lastName": "Soyad",
      "mr.phone": "Telefon numarası",
      "mr.ticketType": "Bilet türü",
      "mr.typeGeneral": "Ziyaretçi (Ücretsiz)",
      "mr.typePro": "Sağlık / B2B Profesyoneli",
      "mr.visitDay": "Planlanan ziyaret günü",
      "mr.day1": "1. gün",
      "mr.day2": "2. gün",
      "mr.dayBoth": "İki gün",
      "mr.secondToggle": "İkinci ziyaretçi ekle (ayrı QR bilet üretilir)",
      "mr.secondName": "İkinci ziyaretçi ad soyad",
      "mr.company": "Şirket / Klinik (isteğe bağlı)",
      "mr.category": "Kurum kategorisi",
      "mr.catNone": "Kategori seçin",
      "mr.catHospital": "Hastane",
      "mr.catClinic": "Klinik",
      "mr.catAgency": "Acente",
      "mr.catWellness": "Wellness",
      "mr.catOther": "Diğer",
      "mr.website": "Web sitesi (isteğe bağlı)",
      "mr.branches": "İlgilendiğiniz branşlar",
      "mr.delivery": "Bilet teslimat kanalları",
      "mr.chEmail": "E-posta",
      "mr.chWhatsapp": "WhatsApp",
      "mr.chSms": "SMS",
      "mr.marketing": "Fuar hatırlatmaları ve yeni şehir duyurularını almak istiyorum",
      "mr.editsLeft": "Bugün kalan değişiklik hakkı: {n} / 10",
      "mr.saveBtn": "Değişiklikleri kaydet",
      "mr.savingBtn": "Kaydediliyor…",
      "mr.savedOk": "Kayıt bilgileriniz güncellendi.",
      "mr.savedWithMail": "Kaydınız güncellendi; güncel QR biletlerinizle yeni onay e-postası gönderime alındı.",
      "mr.cancelBtn": "Kaydımı iptal et",
      "mr.cancelConfirmText": "Kaydınızı iptal etmek ve QR biletlerinizi devre dışı bırakmak istediğinizden emin misiniz?",
      "mr.cancelConfirmYes": "Evet, kaydımı iptal et",
      "mr.cancelConfirmNo": "Kaydı koru",
      "mr.cancelledSuccess": "Kaydınız iptal edildi.",
      "mr.errLimit": "Bu kayıt için günlük 10 değişiklik sınırına ulaştınız. Lütfen yarın tekrar deneyin.",
      "mr.errValidation": "Lütfen ad, soyad, telefon, web sitesi ve en az bir teslimat kanalını kontrol edin.",
      "mr.errServer": "Kaydınız şu anda güncellenemedi. Lütfen tekrar deneyin veya contact@healthtourismexpos.com adresine ulaşın.",
      "mr.goRegister": "Kayıt formuna git",
    },
  });

  const t = (k, vars) => {
    let s = H.t(k);
    if (vars) {
      for (const [key, val] of Object.entries(vars)) s = s.replace(`{${key}}`, String(val));
    }
    return s;
  };
  const esc = (s) => H.esc(String(s ?? ""));

  function splitE164(raw) {
    const clean = String(raw || "").trim();
    const sorted = DIAL_CODES.slice().sort((a, b) => b.length - a.length);
    for (const dial of sorted) {
      if (clean.startsWith(dial)) {
        return { dial, number: clean.slice(dial.length).trim() };
      }
    }
    const m = clean.match(/^(\+\d{1,3})(\d+)$/);
    if (m) return { dial: m[1], number: m[2] };
    return { dial: "+44", number: clean.replace(/^\+/, "") };
  }

  let token = decodeURIComponent(location.hash.replace(/^#/, "").trim());
  let state = null;
  let errorCard = null; // { titleKey, bodyKey } | null
  let banner = null; // { kind: 'success'|'error', text: string }
  let showCancelConfirm = false;
  let busy = false;

  function captureFormToState() {
    if (!state) return;
    const form = root.querySelector("#mrForm");
    if (!form) return;
    const fd = new FormData(form);
    const hasSecondBox = root.querySelector("#mrHasSecond");
    const dial = String(fd.get("dial") || "+44");
    const number = String(fd.get("phone_number") || "").trim();
    state = {
      ...state,
      profile: {
        ...state.profile,
        first_name: String(fd.get("first_name") || "").trim(),
        last_name: String(fd.get("last_name") || "").trim(),
        phone_e164: `${dial}${number}`,
        company: String(fd.get("company") || "").trim(),
        company_category: String(fd.get("company_category") || "").trim(),
        website: String(fd.get("website") || "").trim(),
        marketing: Boolean(root.querySelector("#mrMarketing")?.checked),
      },
      registration: {
        ...state.registration,
        ticket_type: String(fd.get("ticket_type") || "general"),
        visit_day: String(fd.get("visit_day") || "both"),
        second_name: hasSecondBox?.checked ? String(fd.get("second_name") || "").trim() : "",
        branches: fd.getAll("branches").map(String),
        delivery: fd.getAll("delivery").map(String),
      },
    };
  }

  async function apiRequest(path, method = "GET", body = null) {
    const url = `${API.baseUrl}${path}`;
    const headers = { Authorization: `Bearer ${token}` };
    if (body !== null) headers["Content-Type"] = "application/json";
    try {
      const res = await fetch(url, {
        method,
        headers,
        body: body !== null ? JSON.stringify(body) : undefined,
      });
      let data = null;
      try { data = await res.json(); } catch { data = null; }
      return { status: res.status, ok: res.ok, data };
    } catch {
      return { status: 0, ok: false, data: null };
    }
  }

  function renderErrorCard(titleKey, bodyKey) {
    errorCard = { titleKey, bodyKey };
    document.title = t("mr.docTitle");
    root.innerHTML = `<div class="pg-card mr-card">
      <h2>${esc(t(titleKey))}</h2>
      <p class="mr-note" style="margin:10px 0 18px 0;">${esc(t(bodyKey))}</p>
      <a class="btn btn-cta" href="/free-pass"><span>${esc(t("mr.goRegister"))}</span></a>
    </div>`;
  }

  function renderForm() {
    if (!state) return;
    errorCard = null;
    document.title = t("mr.docTitle");
    const evName = H.L({ en: state.event.name_en, tr: state.event.name_tr });
    const isCancelled = state.status === "cancelled";
    const { dial, number } = splitE164(state.profile.phone_e164);
    const hasSecond = Boolean(state.registration.second_name);
    const dialOpts = DIAL_CODES.includes(dial) ? DIAL_CODES : [dial, ...DIAL_CODES];
    const branchesSet = new Set(state.registration.branches || []);
    const deliverySet = new Set(state.registration.delivery || ["email"]);
    const cancelledNoticeKey =
      state.cancelled_by === "staff" ? "mr.staffCancelledNotice" : "mr.cancelledNotice";

    root.innerHTML = `<div class="pg-card mr-card">
      <div class="mr-head">
        <div>
          <span class="mr-event-badge">${esc(evName)}</span>
          <h2 style="margin:0;">${esc(state.profile.first_name)} ${esc(state.profile.last_name)}</h2>
          <p class="mr-note">${esc(t("mr.editsLeft", { n: state.edits_remaining_today }))}</p>
        </div>
        <span class="mr-status-pill ${isCancelled ? "is-cancelled" : "is-active"}">${esc(t(isCancelled ? "mr.cancelled" : "mr.active"))}</span>
      </div>

      ${banner ? `<div class="mr-banner ${banner.kind === "success" ? "is-success" : "is-error"}" role="${banner.kind === "error" ? "alert" : "status"}">${esc(banner.text)}</div>` : ""}

      ${isCancelled ? `<div class="mr-banner is-error" role="status">${esc(t(cancelledNoticeKey))}</div>
        <a class="btn btn-cta" href="/free-pass"><span>${esc(t("mr.goRegister"))}</span></a>` : `
      <form id="mrForm" novalidate>
        <div class="mr-grid">
          <div class="mr-field is-full">
            <label for="mrEmail">${esc(t("mr.email"))}</label>
            <input id="mrEmail" type="email" value="${esc(state.email)}" readonly>
            <p class="mr-email-note">${esc(t("mr.emailNote"))}</p>
          </div>

          <div class="mr-field">
            <label for="mrFirst">${esc(t("mr.firstName"))}</label>
            <input id="mrFirst" name="first_name" type="text" maxlength="100" required value="${esc(state.profile.first_name)}">
          </div>
          <div class="mr-field">
            <label for="mrLast">${esc(t("mr.lastName"))}</label>
            <input id="mrLast" name="last_name" type="text" maxlength="100" required value="${esc(state.profile.last_name)}">
          </div>

          <div class="mr-field is-full">
            <label for="mrPhone">${esc(t("mr.phone"))}</label>
            <div class="mr-phone-row">
              <select id="mrDial" name="dial" aria-label="Dial code">
                ${dialOpts.map((c) => `<option value="${esc(c)}" ${c === dial ? "selected" : ""}>${esc(c)}</option>`).join("")}
              </select>
              <input id="mrPhone" name="phone_number" type="tel" required value="${esc(number)}">
            </div>
          </div>

          <div class="mr-field">
            <label for="mrTicketType">${esc(t("mr.ticketType"))}</label>
            <select id="mrTicketType" name="ticket_type">
              <option value="general" ${state.registration.ticket_type === "general" ? "selected" : ""}>${esc(t("mr.typeGeneral"))}</option>
              <option value="professional" ${state.registration.ticket_type === "professional" ? "selected" : ""}>${esc(t("mr.typePro"))}</option>
            </select>
          </div>

          <div class="mr-field">
            <label for="mrVisitDay">${esc(t("mr.visitDay"))}</label>
            <select id="mrVisitDay" name="visit_day">
              <option value="day1" ${state.registration.visit_day === "day1" ? "selected" : ""}>${esc(t("mr.day1"))}</option>
              <option value="day2" ${state.registration.visit_day === "day2" ? "selected" : ""}>${esc(t("mr.day2"))}</option>
              <option value="both" ${state.registration.visit_day === "both" ? "selected" : ""}>${esc(t("mr.dayBoth"))}</option>
            </select>
          </div>

          <div class="mr-field is-full">
            <label class="mr-check">
              <input id="mrHasSecond" type="checkbox" ${hasSecond ? "checked" : ""}>
              <span>${esc(t("mr.secondToggle"))}</span>
            </label>
          </div>

          <div class="mr-field is-full" id="mrSecondWrap" ${hasSecond ? "" : "hidden"}>
            <label for="mrSecondName">${esc(t("mr.secondName"))}</label>
            <input id="mrSecondName" name="second_name" type="text" maxlength="200" value="${esc(state.registration.second_name)}">
          </div>

          <div class="mr-field">
            <label for="mrCompany">${esc(t("mr.company"))}</label>
            <input id="mrCompany" name="company" type="text" maxlength="140" value="${esc(state.profile.company)}">
          </div>

          <div class="mr-field">
            <label for="mrCategory">${esc(t("mr.category"))}</label>
            <select id="mrCategory" name="company_category">
              <option value="">${esc(t("mr.catNone"))}</option>
              <option value="hospital" ${state.profile.company_category === "hospital" ? "selected" : ""}>${esc(t("mr.catHospital"))}</option>
              <option value="clinic" ${state.profile.company_category === "clinic" ? "selected" : ""}>${esc(t("mr.catClinic"))}</option>
              <option value="agency" ${state.profile.company_category === "agency" ? "selected" : ""}>${esc(t("mr.catAgency"))}</option>
              <option value="wellness" ${state.profile.company_category === "wellness" ? "selected" : ""}>${esc(t("mr.catWellness"))}</option>
              <option value="other" ${state.profile.company_category === "other" ? "selected" : ""}>${esc(t("mr.catOther"))}</option>
            </select>
          </div>

          <div class="mr-field is-full">
            <label for="mrWebsite">${esc(t("mr.website"))}</label>
            <input id="mrWebsite" name="website" type="url" maxlength="240" placeholder="https://" value="${esc(state.profile.website)}">
          </div>

          <div class="mr-field is-full">
            <span class="mr-group-label">${esc(t("mr.branches"))}</span>
            <div class="mr-chips">
              ${BRANCH_KEYS.map((b) => `<label class="mr-check"><input type="checkbox" name="branches" value="${esc(b)}" ${branchesSet.has(b) ? "checked" : ""}><span>${esc(b)}</span></label>`).join("")}
            </div>
          </div>

          <div class="mr-field is-full">
            <span class="mr-group-label">${esc(t("mr.delivery"))}</span>
            <div class="mr-chips">
              <label class="mr-check"><input type="checkbox" name="delivery" value="email" ${deliverySet.has("email") ? "checked" : ""}><span>${esc(t("mr.chEmail"))}</span></label>
              <label class="mr-check"><input type="checkbox" name="delivery" value="whatsapp" ${deliverySet.has("whatsapp") ? "checked" : ""}><span>${esc(t("mr.chWhatsapp"))}</span></label>
              <label class="mr-check"><input type="checkbox" name="delivery" value="sms" ${deliverySet.has("sms") ? "checked" : ""}><span>${esc(t("mr.chSms"))}</span></label>
            </div>
          </div>

          <div class="mr-field is-full">
            <label class="mr-check">
              <input id="mrMarketing" name="marketing" type="checkbox" ${state.profile.marketing ? "checked" : ""}>
              <span>${esc(t("mr.marketing"))}</span>
            </label>
          </div>
        </div>

        <div class="mr-actions">
          <button type="button" id="mrCancelBtn" class="mr-danger-btn" ${busy ? "disabled" : ""}>${esc(t("mr.cancelBtn"))}</button>
          <button type="submit" id="mrSaveBtn" class="btn btn-cta" ${busy || state.edits_remaining_today <= 0 ? "disabled" : ""}><span>${esc(t(busy ? "mr.savingBtn" : "mr.saveBtn"))}</span></button>
        </div>

        ${showCancelConfirm ? `<div class="mr-cancel-confirm" role="alertdialog" aria-label="${esc(t("mr.cancelBtn"))}">
          <p>${esc(t("mr.cancelConfirmText"))}</p>
          <div class="mr-cancel-confirm-row">
            <button type="button" id="mrCancelYes" class="mr-danger-btn" ${busy ? "disabled" : ""}>${esc(t("mr.cancelConfirmYes"))}</button>
            <button type="button" id="mrCancelNo" class="btn btn-sec" ${busy ? "disabled" : ""}>${esc(t("mr.cancelConfirmNo"))}</button>
          </div>
        </div>` : ""}
      </form>`}
    </div>`;

    const form = root.querySelector("#mrForm");
    if (!form) return;

    const hasSecondBox = root.querySelector("#mrHasSecond");
    const secondWrap = root.querySelector("#mrSecondWrap");
    hasSecondBox?.addEventListener("change", () => {
      if (secondWrap) secondWrap.hidden = !hasSecondBox.checked;
      if (!hasSecondBox.checked) {
        const inp = root.querySelector("#mrSecondName");
        if (inp) inp.value = "";
      }
    });

    root.querySelector("#mrCancelBtn")?.addEventListener("click", () => {
      captureFormToState();
      showCancelConfirm = true;
      renderForm();
    });

    root.querySelector("#mrCancelNo")?.addEventListener("click", () => {
      captureFormToState();
      showCancelConfirm = false;
      renderForm();
    });

    root.querySelector("#mrCancelYes")?.addEventListener("click", async () => {
      if (busy) return;
      captureFormToState();
      busy = true;
      renderForm();
      const res = await apiRequest("/v1/registrations/self/cancel", "POST", {});
      busy = false;
      if (res.ok) {
        showCancelConfirm = false;
        state.status = "cancelled";
        state.cancelled_by = "person";
        banner = { kind: "success", text: t("mr.cancelledSuccess") };
      } else {
        banner = { kind: "error", text: t("mr.errServer") };
      }
      renderForm();
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (busy) return;
      captureFormToState();
      const fd = new FormData(form);
      const delivery = fd.getAll("delivery").map(String);
      const branches = fd.getAll("branches").map(String);
      let website = String(fd.get("website") || "").trim();
      if (website && !/^https?:\/\//i.test(website)) website = `https://${website}`;

      const payload = {
        first_name: String(fd.get("first_name") || "").trim(),
        last_name: String(fd.get("last_name") || "").trim(),
        phone: {
          dial: String(fd.get("dial") || "+44"),
          number: String(fd.get("phone_number") || "").trim(),
        },
        ticket_type: String(fd.get("ticket_type") || "general"),
        visit_day: String(fd.get("visit_day") || "both"),
        second_name: hasSecondBox?.checked ? String(fd.get("second_name") || "").trim() : null,
        company: String(fd.get("company") || "").trim() || null,
        company_category: String(fd.get("company_category") || "").trim() || null,
        website: website || null,
        branches,
        delivery,
        marketing: Boolean(root.querySelector("#mrMarketing")?.checked),
      };

      if (!payload.first_name || !payload.last_name || !payload.phone.number || delivery.length === 0) {
        banner = { kind: "error", text: t("mr.errValidation") };
        renderForm();
        return;
      }

      busy = true;
      banner = null;
      renderForm();
      const res = await apiRequest("/v1/registrations/self", "PATCH", payload);
      busy = false;

      if (res.ok && res.data) {
        await loadRegistration(
          res.data.email_queued ? t("mr.savedWithMail") : t("mr.savedOk"),
        );
        return;
      }
      if (res.status === 429) {
        banner = { kind: "error", text: t("mr.errLimit") };
      } else if (res.status === 400) {
        banner = { kind: "error", text: t("mr.errValidation") };
      } else if (res.status === 401) {
        renderErrorCard("mr.invalidTitle", "mr.invalidBody");
        return;
      } else {
        banner = { kind: "error", text: t("mr.errServer") };
      }
      renderForm();
    });
  }

  async function loadRegistration(successMessage = null) {
    if (!token) {
      renderErrorCard("mr.missingTitle", "mr.missingBody");
      return;
    }
    const res = await apiRequest("/v1/registrations/self", "GET");
    if (res.ok && res.data) {
      state = res.data;
      if (successMessage) banner = { kind: "success", text: successMessage };
      renderForm();
      return;
    }
    if (res.status === 401 || res.status === 404) {
      renderErrorCard("mr.invalidTitle", "mr.invalidBody");
      return;
    }
    banner = { kind: "error", text: t("mr.errServer") };
    renderErrorCard("mr.invalidTitle", "mr.errServer");
  }

  H.onLang(() => {
    if (state) {
      captureFormToState();
      renderForm();
    } else if (errorCard) {
      renderErrorCard(errorCard.titleKey, errorCard.bodyKey);
    }
  });

  window.addEventListener("hashchange", () => {
    token = decodeURIComponent(location.hash.replace(/^#/, "").trim());
    state = null;
    banner = null;
    showCancelConfirm = false;
    void loadRegistration();
  });

  void loadRegistration();
})();
