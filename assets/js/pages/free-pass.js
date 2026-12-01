/* London free pass preview. No registration data leaves the browser. */
(() => {
  const H = window.HTE;
  const stage = document.querySelector("#fpStage");
  if (!H || !stage) return;

  H.addDict({
    en: {
      "fp.docTitle": "Free Pass · ALZ Health Tourism Expos",
      "fp.breadcrumb": "Breadcrumb", "fp.home": "Home", "fp.visitors": "Visitors",
      "fp.crumb": "Free pass", "fp.eyebrow": "Free on both days",
      "fp.title": "Get your free pass", "fp.lead": "Create your QR pass for quick entry.",
      "fp.flowAria": "Free pass registration", "fp.sideAria": "Expo summary",
      "fp.sideAlt": "ALZ Health Tourism Expo at the QEII Centre", "fp.freeBadge": "Free entry",
      "fp.sideEy": "London 2027", "fp.sideT": "4th London International Health Tourism Expo",
      "fp.sideDate": "Friday 5 – Saturday 6 February 2027", "fp.sideHours": H.data.LONDON_VISIT_HOURS + " both days",
      "fp.perk1": "Meet hospital and clinic representatives in person",
      "fp.perk2": "Bring existing reports or test results if you wish",
      "fp.perk3": "Ask specialists about your options",
      "fp.perk4": "Use your free QR pass for quick entry", "fp.needHelp": "Need help registering?",
      "fp.details": "Ticket and contact details", "fp.visit": "Your visit",
      "fp.tGeneral": "Visitor", "fp.tPro": "Professionals",
      "fp.proNote": "B2B meetings require a separate invitation.",
      "fp.fullName": "Full name", "fp.email": "Email address", "fp.emailHint": "Your ticket is sent to this address when live registration is available.",
      "fp.phone": "Mobile phone", "fp.dialCode": "Country code", "fp.otherCode": "Other code", "fp.localPhone": "Number",
      "fp.phoneError": "Enter a valid mobile number for the selected country code.",
      "fp.quantity": "Tickets", "fp.secondName": "Second attendee’s full name",
      "fp.days": "When will you visit?", "fp.dboth": "Both days", "fp.d1": "Friday 5 February", "fp.d2": "Saturday 6 February",
      "fp.company": "Company or organisation", "fp.companyCategory": "Organisation type (optional)",
      "fp.extra": "Optional visit details", "fp.website": "Website (optional)", "fp.sources": "How did you hear about us?",
      "fp.age": "Age range (optional)", "fp.gender": "Gender (optional)", "fp.branches": "Specialties you are interested in (optional)",
      "fp.select": "Select (optional)", "fp.sendOptions": "Send my QR pass and reminders for this expo",
      "fp.news": "Send me news about future expos", "fp.policy": "Privacy statement", "fp.terms": "Ticket terms",
      "fp.submit": "Create my free QR pass", "fp.sample": "Preview only. No ticket is issued or sent.",
      "fp.result": "Your QR pass preview", "fp.resultNote": "Sample tickets for layout and scanning checks. They are not valid for entry.",
      "fp.dlPdf": "Download preview PDF", "fp.reset": "Start over", "fp.walletNote": "Wallet passes are available when live ticketing is connected.",
      "fp.pdfError": "The preview PDF could not be created. Please try again.",
    },
    tr: {
      "fp.docTitle": "Ücretsiz Bilet · ALZ Sağlık Turizmi Fuarları",
      "fp.breadcrumb": "Sayfa yolu", "fp.home": "Ana sayfa", "fp.visitors": "Ziyaretçiler",
      "fp.crumb": "Ücretsiz bilet", "fp.eyebrow": "İki gün boyunca ücretsiz",
      "fp.title": "Ücretsiz biletinizi alın", "fp.lead": "Hızlı giriş için QR biletinizi oluşturun.",
      "fp.flowAria": "Ücretsiz bilet formu", "fp.sideAria": "Fuar bilgileri",
      "fp.sideAlt": "QEII Centre’da ALZ Sağlık Turizmi Fuarı", "fp.freeBadge": "Ücretsiz giriş",
      "fp.sideEy": "Londra 2027", "fp.sideT": "4. Londra Uluslararası Sağlık Turizmi Fuarı",
      "fp.sideDate": "5 Şubat Cuma – 6 Şubat Cumartesi 2027", "fp.sideHours": "İki gün " + H.data.LONDON_VISIT_HOURS.replaceAll(":", "."),
      "fp.perk1": "Hastane ve klinik temsilcileriyle yüz yüze tanışın",
      "fp.perk2": "Dilerseniz rapor ve tetkiklerinizi yanınızda getirin",
      "fp.perk3": "Uzmanlarla seçenekleriniz hakkında konuşun",
      "fp.perk4": "Ücretsiz QR biletinizle hızlı giriş yapın", "fp.needHelp": "Kayıt için yardım ister misiniz?",
      "fp.details": "Bilet ve iletişim bilgileri", "fp.visit": "Ziyaretiniz",
      "fp.tGeneral": "Ziyaretçi", "fp.tPro": "Profesyoneller",
      "fp.proNote": "B2B görüşmeleri için ayrı davet gerekir.",
      "fp.fullName": "Ad soyad", "fp.email": "E-posta adresi", "fp.emailHint": "Canlı kayıt açıldığında biletiniz bu adrese gönderilir.",
      "fp.phone": "Cep telefonu", "fp.dialCode": "Ülke kodu", "fp.otherCode": "Diğer kod", "fp.localPhone": "Numara",
      "fp.phoneError": "Seçtiğiniz ülke koduna uygun bir cep telefonu numarası girin.",
      "fp.quantity": "Bilet adedi", "fp.secondName": "İkinci kişinin adı ve soyadı",
      "fp.days": "Ne zaman ziyaret edeceksiniz?", "fp.dboth": "İki gün", "fp.d1": "5 Şubat Cuma", "fp.d2": "6 Şubat Cumartesi",
      "fp.company": "Şirket veya kurum", "fp.companyCategory": "Kurum türü (isteğe bağlı)",
      "fp.extra": "İsteğe bağlı ziyaret bilgileri", "fp.website": "Web sitesi (isteğe bağlı)", "fp.sources": "Bizi nereden duydunuz?",
      "fp.age": "Yaş aralığı (isteğe bağlı)", "fp.gender": "Cinsiyet (isteğe bağlı)", "fp.branches": "İlgilendiğiniz branşlar (isteğe bağlı)",
      "fp.select": "Seçiniz (isteğe bağlı)", "fp.sendOptions": "QR biletimi ve bu fuara ait hatırlatmaları gönder",
      "fp.news": "Sonraki fuarlardan haber almak istiyorum", "fp.policy": "Gizlilik bildirimi", "fp.terms": "Bilet koşulları",
      "fp.submit": "Ücretsiz QR biletimi oluştur", "fp.sample": "Önizleme. Bilet düzenlenmez ve gönderim yapılmaz.",
      "fp.result": "QR bilet önizlemeniz", "fp.resultNote": "Tasarım ve okutma kontrolü için örnek bilet. Girişte geçerli değildir.",
      "fp.dlPdf": "Önizleme PDF’ini indir", "fp.reset": "Yeniden başla", "fp.walletNote": "Wallet, canlı bilet servisi bağlandığında kullanılabilir.",
      "fp.pdfError": "Önizleme PDF’i oluşturulamadı. Lütfen tekrar deneyin.",
    },
  });

  const BRANCHES = [
    { id: "dental", en: "Dental Treatments", tr: "Diş Tedavileri" },
    { id: "hair", en: "Hair Transplant", tr: "Saç Ekimi" },
    { id: "plastic", en: "Plastic Surgery & Aesthetics", tr: "Plastik Cerrahi ve Estetik" },
    { id: "derm", en: "Dermatology & Skin Treatments", tr: "Dermatoloji ve Cilt Tedavileri" },
    { id: "bariatric", en: "Weight Loss / Bariatric Surgery", tr: "Obezite / Bariatrik Cerrahi" },
    { id: "ortho", en: "Orthopedics (Bones, Joints, Spine)", tr: "Ortopedi (Kemik, Eklem, Omurga)" },
    { id: "neuro", en: "Neurosurgery & Neurology", tr: "Beyin ve Sinir Cerrahisi & Nöroloji" },
    { id: "eye", en: "Eye Treatments (LASIK, Cataract, Retina)", tr: "Göz Tedavileri (LASIK, Katarakt, Retina)" },
    { id: "ivf", en: "IVF & Fertility Treatments", tr: "Tüp Bebek (IVF) ve Fertilite Tedavileri" },
    { id: "ent", en: "ENT (Ear, Nose, Throat)", tr: "KBB (Kulak, Burun, Boğaz)" },
    { id: "uro", en: "Urology Treatments", tr: "Üroloji Tedavileri" },
    { id: "cardio", en: "Cardiology & Heart Surgery", tr: "Kardiyoloji ve Kalp Cerrahisi" },
    { id: "oncology", en: "Oncology Treatments", tr: "Onkoloji Tedavileri" },
    { id: "transplant", en: "Organ Transplant", tr: "Organ Nakli" },
    { id: "checkup", en: "Check-up & Preventive Health", tr: "Check-up ve Koruyucu Sağlık" },
    { id: "rehab", en: "Rehabilitation & Physiotherapy", tr: "Rehabilitasyon ve Fizyoterapi" },
    { id: "elderly", en: "Elderly Care & Geriatrics", tr: "Yaşlı Bakımı ve Geriatri" },
    { id: "gastro", en: "Gastroenterology & Digestive System", tr: "Gastroenteroloji ve Sindirim Sistemi" },
    { id: "pediatrics", en: "Pediatrics (Children's Health)", tr: "Pediatri (Çocuk Sağlığı)" },
    { id: "psychiatry", en: "Psychiatry & Mental Health", tr: "Psikiyatri ve Ruh Sağlığı" },
    { id: "other", en: "Other", tr: "Diğer" }
  ];

  const AGE_GAPS = [
    { id: "Under 18", en: "Under 18", tr: "18 yaş altı" },
    { id: "18–25", en: "18–25", tr: "18–25" },
    { id: "26–35", en: "26–35", tr: "26–35" },
    { id: "36–45", en: "36–45", tr: "36–45" },
    { id: "46–60", en: "46–60", tr: "46–60" },
    { id: "60+", en: "60+", tr: "60+" }
  ];

  const GENDERS = [
    { id: "Female", en: "Female", tr: "Kadın" },
    { id: "Male", en: "Male", tr: "Erkek" },
    { id: "Prefer not to say", en: "Prefer not to say", tr: "Belirtmek istemiyorum" }
  ];

  const COMPANY_CATEGORIES = [
    { id: "agency", en: "Health Tourism Agency / Facilitator", tr: "Sağlık Turizmi Acentesi / Aracı Kuruluş" },
    { id: "consultancy", en: "Health Tourism Consultancy Company", tr: "Sağlık Turizmi Danışmanlık Şirketi" },
    { id: "hospital", en: "Hospital / Clinic", tr: "Hastane / Klinik" },
    { id: "doctor", en: "Doctor / Healthcare Personnel", tr: "Doktor / Sağlık Personeli" },
    { id: "travel", en: "Travel Agency", tr: "Seyahat Acentesi" },
    { id: "media", en: "Media / PR", tr: "Medya / Halkla İlişkiler (PR)" },
    { id: "marketing", en: "Digital Marketing Agency", tr: "Dijital Pazarlama Ajansı" },
    { id: "government", en: "Government / Association", tr: "Kamu Kurumu / Dernek" },
    { id: "other", en: "Other", tr: "Diğer" }
  ];

  const SOURCES = [
    { id: "social", en: "Instagram / Facebook", tr: "Instagram / Facebook" },
    { id: "search", en: "Google search", tr: "Google araması" },
    { id: "friend", en: "Friend or family", tr: "Arkadaş veya aile" },
    { id: "hospital", en: "A participating hospital or clinic", tr: "Katılımcı hastane veya klinik" },
    { id: "media", en: "TV, radio or press", tr: "TV, radyo veya basın" },
    { id: "past", en: "Previous ALZ expo", tr: "Önceki bir ALZ fuarı" },
    { id: "other", en: "Other", tr: "Diğer" }
  ];

  const phoneRegions = [
    ["GB", "+44"], ["TR", "+90"], ["DE", "+49"], ["NL", "+31"], ["IE", "+353"],
    ["FR", "+33"], ["BE", "+32"], ["CH", "+41"], ["US", "+1"], ["AE", "+971"],
    ["AT", "+43"], ["BG", "+359"], ["CZ", "+420"], ["DK", "+45"], ["ES", "+34"],
    ["FI", "+358"], ["GR", "+30"], ["IT", "+39"], ["NO", "+47"], ["PL", "+48"],
    ["PT", "+351"], ["RO", "+40"], ["SE", "+46"], ["UA", "+380"], ["AZ", "+994"],
    ["KZ", "+7"], ["SA", "+966"], ["AU", "+61"], ["IN", "+91"], ["PK", "+92"]
  ];
  const knownCodes = phoneRegions.map(([, code]) => code).sort((a, b) => b.length - a.length);
  const params = new URLSearchParams(location.search);
  const preferredType = params.get("type") === "professional" ? "pro" : "general";
  const demo = params.get("demo") === "1" || params.get("demo") === "true";
  const defaultValues = { type: preferredType, dial: "+44", quantity: "1", day: "both" };
  let receipt = demo ? { names: ["Sarah Mitchell"], type: preferredType, day: "both" } : null;
  const previewMatrices = [
  [
    "111111101011101111111",
    "100000100110101000001",
    "101110101001001011101",
    "101110100010101011101",
    "101110100010101011101",
    "100000101010001000001",
    "111111101010101111111",
    "000000000001000000000",
    "101000110111100100101",
    "101101001010001111111",
    "000001110000001101101",
    "011010010110100000110",
    "100010111010010101000",
    "000000001001000110010",
    "111111101101111110110",
    "100000100111001110001",
    "101110100101111101001",
    "101110100010000010000",
    "101110101100011101111",
    "100000100000100000001",
    "111111101000011010111"
  ],
  [
    "111111101010101111111",
    "100000100101101000001",
    "101110101101001011101",
    "101110100010101011101",
    "101110100110101011101",
    "100000101010001000001",
    "111111101010101111111",
    "000000000111000000000",
    "101000110101100100101",
    "001010010110001111111",
    "000000110000001101101",
    "110000000110100000110",
    "011011111010010101000",
    "000000001001000110010",
    "111111101001101110110",
    "100000100001000110001",
    "101110100101111101001",
    "101110100100000010000",
    "101110101100011101111",
    "100000100010100000001",
    "111111101110011010111"
  ]
];
  const t = (key) => H.esc(H.t(key));
  const label = (item) => H.esc(H.L(item));
  const field = (name) => stage.querySelector(`[name="${name}"]`);
  const flag = (region) => [...region].map((char) => String.fromCodePoint(0x1f1e6 + char.charCodeAt(0) - 65)).join("");

  function optionList(list, selected) {
    return `<option value="">${t("fp.select")}</option>${list.map((item) =>
      `<option value="${H.esc(item.id)}"${selected === item.id ? " selected" : ""}>${label(item)}</option>`
    ).join("")}`;
  }

  function capture() {
    const form = stage.querySelector("form");
    if (!form) return defaultValues;
    const values = Object.fromEntries(new FormData(form));
    values.branches = new FormData(form).getAll("branches");
    values.extra = form.querySelector("details").open;
    return values;
  }

  function renderForm(values = defaultValues) {
    const value = (name) => H.esc(values[name] || "");
    const checked = (name) => values[name] ? " checked" : "";
    const regionNames = new Intl.DisplayNames([H.lang], { type: "region" });
    const phoneChoices = phoneRegions.map(([iso, code]) => {
      const group = iso === "US" ? `${regionNames.of("US")} / ${regionNames.of("CA")}`
        : iso === "KZ" ? `${regionNames.of("KZ")} / ${regionNames.of("RU")}` : regionNames.of(iso);
      return `<option value="${code}"${values.dial === code ? " selected" : ""}>${flag(iso)} ${code} ${H.esc(group)}</option>`;
    }).join("");
    const type = (id, title, icon) => `<label class="fp-type${values.type === id ? " is-sel" : ""}">
      <input type="radio" name="type" value="${id}"${values.type === id ? " checked" : ""}>
      <span class="ti">${H.svg(icon, "ico")}</span><b>${t(title)}</b>
    </label>`;
    stage.innerHTML = `<form class="form fp-form" id="fpForm">
      <fieldset class="fp-section">
        <legend>${t("fp.details")}</legend>
        <div class="fp-types">${type("general", "fp.tGeneral", "ticket")}${type("pro", "fp.tPro", "briefcase")}</div>
        <p class="fp-pro-note" data-pro hidden>${t("fp.proNote")}</p>
        <div class="fp-fields">
          <label>${t("fp.fullName")} <input name="name" type="text" autocomplete="name" maxlength="120" value="${value("name")}" required></label>
          <label>${t("fp.email")} <input name="email" type="email" autocomplete="email" maxlength="254" value="${value("email")}" required></label>
          <label data-pro hidden>${t("fp.company")} <input name="company" type="text" autocomplete="organization" maxlength="140" value="${value("company")}"></label>
          <label data-pro hidden>${t("fp.companyCategory")} <select name="companyCategory">${optionList(COMPANY_CATEGORIES, values.companyCategory)}</select></label>
        </div>
        <fieldset class="fp-phone">
          <legend>${t("fp.phone")}</legend>
          <div class="fp-phone-row">
            <label>${t("fp.dialCode")}
              <select name="dial" autocomplete="tel-country-code">${phoneChoices}<option value="other"${values.dial === "other" ? " selected" : ""}>${t("fp.otherCode")}</option></select>
            </label>
            <label>${t("fp.localPhone")} <input name="phone" type="tel" inputmode="tel" autocomplete="tel-national" value="${value("phone")}" aria-describedby="fpPhoneError"></label>
            <label class="fp-other-dial" hidden>${t("fp.otherCode")} <input name="otherDial" type="tel" inputmode="numeric" maxlength="4" placeholder="+…" value="${value("otherDial")}"></label>
          </div>
          <p class="fp-phone-error" id="fpPhoneError" role="status" hidden></p>
        </fieldset>
      </fieldset>
      <fieldset class="fp-section">
        <legend>${t("fp.visit")}</legend>
        <div class="fp-fields">
          <label>${t("fp.days")}
            <select name="day">${["both", "d1", "d2"].map((day) => `<option value="${day}"${values.day === day ? " selected" : ""}>${t(day === "both" ? "fp.dboth" : "fp." + day)}</option>`).join("")}</select>
          </label>
          <label>${t("fp.quantity")}
            <select name="quantity"><option value="1">1</option><option value="2"${values.quantity === "2" ? " selected" : ""}>2</option></select>
          </label>
          <label class="fp-second" hidden>${t("fp.secondName")} <input name="secondName" type="text" maxlength="120" value="${value("secondName")}"></label>
        </div>
        <details class="fp-extra"${values.extra ? " open" : ""}>
          <summary>${t("fp.extra")}</summary>
          <div class="fp-fields">
            <label>${t("fp.age")} <select name="age">${optionList(AGE_GAPS, values.age)}</select></label>
            <label>${t("fp.gender")} <select name="gender">${optionList(GENDERS, values.gender)}</select></label>
            <label>${t("fp.sources")} <select name="source">${optionList(SOURCES, values.source)}</select></label>
            <label data-pro hidden>${t("fp.website")} <input name="website" type="url" autocomplete="url" maxlength="240" value="${value("website")}"></label>
          </div>
          <fieldset class="fp-branch-list"><legend>${t("fp.branches")}</legend>
            ${BRANCHES.map((item) => `<label><input name="branches" type="checkbox" value="${H.esc(item.id)}"${values.branches?.includes(item.id) ? " checked" : ""}> ${label(item)}</label>`).join("")}
          </fieldset>
        </details>
        <fieldset class="fp-send-options">
          <legend>${t("fp.sendOptions")}</legend>
          <label><input name="whatsapp" type="checkbox"${checked("whatsapp")}> WhatsApp</label>
          <label><input name="sms" type="checkbox"${checked("sms")}> SMS</label>
        </fieldset>
        <label class="fp-news"><input name="news" type="checkbox"${checked("news")}> ${t("fp.news")}</label>
        <div class="fp-policy"><a href="terms.html">${t("fp.terms")}</a><a href="privacy.html">${t("fp.policy")}</a></div>
        <div class="fp-submit"><button type="submit" class="btn btn-cta">${t("fp.submit")}${H.svg("arrow")}</button>
          <p class="demo-note">${t("fp.sample")}</p>
        </div>
      </fieldset>
    </form>`;
    syncFields();
  }

  function syncFields() {
    const professional = stage.querySelector('[name="type"]:checked')?.value === "pro";
    for (const element of stage.querySelectorAll("[data-pro]")) {
      element.hidden = !professional;
      const input = element.querySelector("input,select");
      if (input) input.disabled = !professional;
    }
    for (const card of stage.querySelectorAll(".fp-type")) card.classList.toggle("is-sel", card.querySelector("input").checked);
    const second = field("quantity").value === "2";
    field("secondName").closest("label").hidden = !second;
    field("secondName").required = second;
    field("secondName").disabled = !second;
    const other = field("dial").value === "other";
    field("otherDial").closest("label").hidden = !other;
    field("otherDial").disabled = !other;
    field("phone").required = field("whatsapp").checked || field("sms").checked;
  }

  function splitPhone() {
    const phone = field("phone");
    const match = phone.value.trim().match(/^(\+|00)([0-9 ()\-.]+)$/);
    if (!match) return;
    const digits = "+" + match[2].replace(/\D/g, "");
    const dial = knownCodes.find((code) => digits.startsWith(code));
    const enteredCode = match[2].match(/^(\d{1,3})\s+\d/)?.[1];
    if (!dial && !enteredCode) return;
    field("dial").value = dial || "other";
    if (!dial) field("otherDial").value = "+" + enteredCode;
    field("dial").dispatchEvent(new Event("change", { bubbles: true }));
    phone.value = digits.slice(dial?.length ?? enteredCode.length + 1);
  }

  function checkPhone() {
    const phone = field("phone");
    const number = phone.value.trim();
    if (!number && !phone.required) return true;
    const dial = field("dial").value === "other"
      ? "+" + field("otherDial").value.replace(/\D/g, "") : field("dial").value;
    const national = number.replace(/\D/g, "").replace(dial === "+44" || dial === "+90" ? /^0/ : /^$/, "");
    return /^\+[1-9]\d{0,2}$/.test(dial) && /^[\d() .-]+$/.test(number)
      && national.length >= 6 && dial.length - 1 + national.length <= 15;
  }

  function qr(name, index) {
    const modules = previewMatrices[index];
    const path = modules.map((row, y) =>
      Array.from(row, (bit, x) => bit === "1" ? `M${x + 4},${y + 4}h1v1h-1z` : "").join("")
    ).join("");
    return `<svg viewBox="0 0 29 29" shape-rendering="crispEdges" role="img" aria-label="QR: ${H.esc(name)}"><rect width="29" height="29" fill="white"/><path d="${path}" fill="#0a1636"/></svg>`;
  }

  function renderReceipt() {
    const title = H.L(H.data.EV.london.edition);
    const type = t(receipt.type === "pro" ? "fp.tPro" : "fp.tGeneral");
    stage.innerHTML = `<div class="fp-result">
      <div class="fp-stage-head"><h3 id="fpResultTitle" tabindex="-1">${t("fp.result")}</h3><p role="status">${t("fp.resultNote")}</p></div>
      ${receipt.names.map((name, index) => `<article class="fp-pass">
        <div><span class="fp-pass-demo">DEMO</span><h4>${H.esc(name)}</h4><p class="fp-pass-venue">${H.esc(title)}</p>
          <p class="fp-pass-venue">${type} · ${t(receipt.day === "both" ? "fp.dboth" : "fp." + receipt.day)}</p>
          <p class="fp-pass-venue">QEII Centre, Westminster · ${H.esc(H.data.LONDON_VISIT_HOURS)}</p>
        </div><div class="fp-qr-box">${qr(name, index)}<span class="fp-qr-code">ALZ-PREVIEW-${index + 1}</span></div>
      </article>`).join("")}
      <div class="fp-done-actions">
        <button class="btn btn-cta" type="button" data-fp-pdf>${t("fp.dlPdf")}</button>
        <button class="btn btn-sec" type="button" data-ics="london" data-visit-day="${receipt.day}">${t("tk.cal")}</button>
        <button class="btn btn-sec" type="button" disabled>Apple Wallet</button>
        <button class="btn btn-sec" type="button" disabled>Google Wallet</button>
        <button class="btn btn-link" type="button" data-fp-reset>${t("fp.reset")}</button>
      </div>
      <p class="demo-note" id="fpResultNote">${t("fp.walletNote")}</p>
    </div>`;
  }

  function downloadPdf() {
    const canvas = document.createElement("canvas");
    canvas.width = 1190;
    canvas.height = 1684;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#101f42";
    ctx.font = "bold 46px sans-serif";
    ctx.fillText(H.t("fp.result"), 95, 110, 1000);
    ctx.font = "27px sans-serif";
    ctx.fillText(H.t("fp.resultNote"), 95, 165, 1000);
    receipt.names.forEach((name, index) => {
      const y = 240 + index * 485;
      ctx.fillStyle = "#101f42";
      ctx.fillRect(95, y, 1000, 365);
      ctx.fillStyle = "white";
      ctx.font = "bold 38px sans-serif";
      ctx.fillText(name, 130, y + 82, 610);
      ctx.font = "28px sans-serif";
      [
        H.L(H.data.EV.london.edition),
        H.t(receipt.type === "pro" ? "fp.tPro" : "fp.tGeneral"),
        H.t(receipt.day === "both" ? "fp.dboth" : "fp." + receipt.day),
        H.t("fp.sideDate"),
        `QEII Centre · ${H.data.LONDON_VISIT_HOURS}`,
        `ALZ-PREVIEW-${index + 1}`
      ].forEach((line, row) => ctx.fillText(line, 130, y + 134 + row * 34, 610));
      ctx.fillRect(758, y + 44, 290, 290);
      ctx.fillStyle = "#101f42";
      previewMatrices[index].forEach((row, i) => {
        [...row].forEach((cell, j) => { if (cell === "1") ctx.fillRect(798 + j * 10, y + 84 + i * 10, 10, 10); });
      });
    });

    canvas.toBlob(async (jpeg) => {
      if (!jpeg) { stage.querySelector("#fpResultNote").textContent = H.t("fp.pdfError"); return; }
      const bytes = new Uint8Array(await jpeg.arrayBuffer());
      const encoder = new TextEncoder();
      const chunks = [];
      const offsets = [0];
      let size = 0;
      function append(part) {
        const data = typeof part === "string" ? encoder.encode(part) : part;
        chunks.push(data);
        size += data.byteLength;
      }
      function object(parts) {
        offsets.push(size);
        append(`${offsets.length - 1} 0 obj\n`);
        parts.forEach(append);
        append("\nendobj\n");
      }
      append("%PDF-1.4\n");
      object(["<< /Type /Catalog /Pages 2 0 R >>"]);
      object(["<< /Type /Pages /Kids [3 0 R] /Count 1 >>"]);
      object(["<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>"]);
      object([`<< /Type /XObject /Subtype /Image /Width 1190 /Height 1684 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bytes.byteLength} >>\nstream\n`, bytes, "\nendstream"]);
      const drawing = "q 595 0 0 842 0 0 cm /Im0 Do Q\n";
      object([`<< /Length ${drawing.length} >>\nstream\n${drawing}endstream`]);
      const crossRef = size;
      append(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
      offsets.slice(1).forEach((offset) => append(`${String(offset).padStart(10, "0")} 00000 n \n`));
      append(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${crossRef}\n%%EOF\n`);
      const url = URL.createObjectURL(new Blob(chunks, { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "alz-london-bilet-onizleme.pdf";
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
    }, "image/jpeg", 0.92);
  }

  stage.addEventListener("change", (event) => {
    if (event.target.name === "phone") splitPhone();
    if (["type", "quantity", "dial", "sms", "whatsapp"].includes(event.target.name)) syncFields();
  });
  stage.addEventListener("input", (event) => {
    if (event.target.name === "phone") splitPhone();
    if (["phone", "dial", "otherDial"].includes(event.target.name)) {
      const error = stage.querySelector("#fpPhoneError");
      error.textContent = "";
      error.hidden = true;
    }
  });
  stage.addEventListener("submit", (event) => {
    event.preventDefault();
    splitPhone();
    if (!checkPhone()) {
      const error = stage.querySelector("#fpPhoneError");
      error.textContent = H.t("fp.phoneError");
      error.hidden = false;
      field("phone").focus();
      return;
    }
    const values = capture();
    const names = [values.name.trim()];
    if (values.quantity === "2") names.push(values.secondName.trim());
    if (names.some((name) => !name)) {
      field(names[0] ? "secondName" : "name").value = "";
      event.target.reportValidity();
      return;
    }
    receipt = { names, type: values.type, day: values.day };
    renderReceipt();
    stage.querySelector("#fpResultTitle").focus();
  });
  stage.addEventListener("click", (event) => {
    if (event.target.closest("[data-fp-pdf]")) downloadPdf();
    if (!event.target.closest("[data-fp-reset]")) return;
    receipt = null;
    if (demo) {
      params.delete("demo");
      const query = params.toString();
      history.replaceState(null, "", location.pathname + (query ? "?" + query : "") + location.hash);
    }
    renderForm();
    field("name").focus();
  });
  H.onLang(() => receipt ? renderReceipt() : renderForm(capture()));
  if (receipt) renderReceipt();
  else renderForm();
})();
