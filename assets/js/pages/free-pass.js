/* free-pass.html · 3-step Visitor Pass registration (old RSVP + PDF p.24–27 aligned) + QR Demo (Gemini · M16-g) */
(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s, r = document) => r.querySelector(s);

  H.addDict({
    en: {
      "fp.docTitle": "Free Visitor Pass · ALZ Health Tourism Expos",
      "fp.breadcrumb": "Breadcrumb",
      "fp.home": "Home",
      "fp.visitors": "Visitors",
      "fp.crumb": "Free Visitor Pass",
      "fp.eyebrow": "Free entry · QR pass",
      "fp.title": "Get your free visitor pass",
      "fp.lead": "Register in three quick steps for the 4th London International Health Tourism Expo (5–6 February 2027, QEII Centre, Westminster). Your QR pass appears right away.",
      "fp.flowAria": "Visitor pass registration steps",
      "fp.stepperAria": "Registration progress",
      "fp.sideAria": "Expo summary",
      "fp.sideAlt": "ALZ Health Tourism Expo banner at the QEII Centre entrance in London",
      "fp.freeBadge": "Free entry",
      "fp.sideEy": "London 2027",
      "fp.sideT": "4th London International Health Tourism Expo",
      "fp.sideDate": "Friday 5 – Saturday 6 February 2027",
      "fp.sideHours": "11:00–18:00 both days",
      "fp.perk1": "Meet accredited hospitals face to face",
      "fp.perk2": "Bring reports & ask for written plans",
      "fp.perk3": "QR pass ready to show at the entrance",
      "fp.needHelp": "Need help registering?",
      "fp.st1": "Your details",
      "fp.st2": "Visit & interests",
      "fp.st3": "Review & confirm",
      "fp.s1t": "Step 1 · Your details",
      "fp.s1s": "Takes under 2 minutes. Entry is free for both ticket types across both expo days.",
      "fp.ticketType": "Ticket type *",
      "fp.tGeneral": "General Visitor",
      "fp.tGeneralS": "Patients, families & public · Expo & conference access",
      "fp.tPro": "General Professional",
      "fp.tProS": "Industry & healthcare visitors · Expo & conference access",
      "fp.fullName": "Full name *",
      "fp.fullNamePh": "Sarah Mitchell",
      "fp.email": "Email address *",
      "fp.emailPh": "sarah.mitchell@example.com",
      "fp.mobile": "Mobile number (required) *",
      "fp.mobilePh": "+44 7700 900123",
      "fp.country": "Country (optional)",
      "fp.chooseCountry": "Select a country (optional)",
      "fp.ageGap": "Age gap (optional)",
      "fp.agePh": "Select age range (optional)",
      "fp.gender": "Gender (optional)",
      "fp.genderPh": "Select gender (optional)",
      "fp.companyCat": "Company category (optional)",
      "fp.companyCatPh": "Select category (optional)",
      "fp.website": "Website (optional)",
      "fp.websitePh": "https://example.com",
      "fp.proNote": "Includes access to the Expo & Conference areas. Pre-arranged B2B lounge meetings require separate organiser approval.",
      "fp.waOpt": "Send my QR pass and expo reminders on WhatsApp (optional)",
      "fp.errReq": "Please complete this field.",
      "fp.errEmail": "Please enter a valid email address.",
      "fp.errPhone": "Please enter a valid mobile number (at least 7 digits).",
      "fp.errConsent": "Please accept the terms to generate your pass.",
      "fp.next": "Continue",
      "fp.back": "Back",
      "fp.s2t": "Step 2 · Visit & interests",
      "fp.s2s": "All preferences below are optional and help us guide you to relevant exhibitors on arrival.",
      "fp.branchLbl": "Branches interested (optional — select any)",
      "fp.dayLbl": "Which day will you attend? (optional)",
      "fp.d1": "Fri 5 Feb",
      "fp.d1s": "11:00–18:00",
      "fp.d2": "Sat 6 Feb",
      "fp.d2s": "11:00–18:00",
      "fp.dboth": "Both days",
      "fp.dboths": "5 & 6 Feb · 11:00–18:00",
      "fp.guests": "Ticket quantity (optional)",
      "fp.g1": "1 ticket (just me)",
      "fp.g2": "2 tickets",
      "fp.g3": "3 tickets",
      "fp.g4": "4 or more",
      "fp.langLbl": "Preferred language (optional)",
      "fp.hearLbl": "How did you hear about us? (optional)",
      "fp.hearPh": "Select an option (optional)",
      "fp.s3t": "Step 3 · Review & confirm",
      "fp.s3s": "Please check your details before generating your free QR pass.",
      "fp.edit": "Edit",
      "fp.revDetails": "Your details",
      "fp.revVisit": "Your visit",
      "fp.noneSelected": "Open to all branches",
      "fp.yes": "Yes",
      "fp.no": "No",
      "fp.passRow": "London 2027 Free Pass",
      "fp.free": "FREE",
      "fp.consentPre": "I agree to the",
      "fp.terms": "Terms & Conditions",
      "fp.and": "and",
      "fp.privacy": "Privacy Policy",
      "fp.newsOpt": "Send me monthly updates about upcoming ALZ expos (optional)",
      "fp.submit": "Get my free pass",
      "fp.demoNote": "Demo preview: no personal data is transmitted to a server.",
      "fp.doneTitle": "You're all set, {name}!",
      "fp.doneSub": "Show this QR pass on your phone or printed at the QEII Centre entrance.",
      "fp.passTag": "Visitor Pass",
      "fp.passName": "Attendee",
      "fp.passType": "Ticket type",
      "fp.passDates": "Valid days",
      "fp.passHours": "Hours",
      "fp.dlPdf": "Download / Print PDF (demo)",
      "fp.another": "Register another pass",
      "fp.demoBanner": "Sample QR Visitor Pass preview — form skipped with example attendee details.",
      "fp.demoOwn": "Register with my own details",
      "fp.nextTreat": "Explore 16 treatments",
      "fp.nextExh": "Browse exhibitors"
    },
    tr: {
      "fp.docTitle": "Ücretsiz Ziyaretçi Bileti · ALZ Health Tourism Expos",
      "fp.breadcrumb": "Sayfa yolu",
      "fp.home": "Anasayfa",
      "fp.visitors": "Ziyaretçiler",
      "fp.crumb": "Ücretsiz Ziyaretçi Bileti",
      "fp.eyebrow": "Ücretsiz giriş · QR bilet",
      "fp.title": "Ücretsiz ziyaretçi biletinizi alın",
      "fp.lead": "4. Londra Uluslararası Sağlık Turizmi Fuarı (5–6 Şubat 2027, QEII Centre, Westminster) için üç kısa adımda kayıt olun. QR biletiniz hemen ekranda oluşur.",
      "fp.flowAria": "Ziyaretçi bileti kayıt adımları",
      "fp.stepperAria": "Kayıt ilerleme durumu",
      "fp.sideAria": "Fuar özeti",
      "fp.sideAlt": "Londra QEII Centre girişinde ALZ Sağlık Turizmi Fuarı afişi",
      "fp.freeBadge": "Ücretsiz giriş",
      "fp.sideEy": "Londra 2027",
      "fp.sideT": "4. Londra Uluslararası Sağlık Turizmi Fuarı",
      "fp.sideDate": "5 Şubat Cuma – 6 Şubat Cumartesi 2027",
      "fp.sideHours": "İki gün 11:00–18:00",
      "fp.perk1": "Akredite hastanelerle yüz yüze görüşün",
      "fp.perk2": "Raporlarınızı getirin, yazılı plan alın",
      "fp.perk3": "Girişte gösterilecek QR bilet anında hazır",
      "fp.needHelp": "Kayıt sırasında yardıma mı ihtiyacınız var?",
      "fp.st1": "Bilgileriniz",
      "fp.st2": "Ziyaret ve ilgi alanları",
      "fp.st3": "Gözden geçir ve onayla",
      "fp.s1t": "1. Adım · Bilgileriniz",
      "fp.s1s": "2 dakikadan kısa sürer. Giriş her iki bilet türü için de iki gün boyunca ücretsizdir.",
      "fp.ticketType": "Bilet türü *",
      "fp.tGeneral": "Genel Ziyaretçi",
      "fp.tGeneralS": "Hastalar, aileler ve genel ziyaretçiler · Fuar ve konferans erişimi",
      "fp.tPro": "Genel Profesyonel",
      "fp.tProS": "Sektör ve sağlık alanı ziyaretçileri · Fuar ve konferans erişimi",
      "fp.fullName": "Ad soyad *",
      "fp.fullNamePh": "Sarah Mitchell",
      "fp.email": "E-posta adresi *",
      "fp.emailPh": "sarah.mitchell@example.com",
      "fp.mobile": "Cep telefonu (zorunlu) *",
      "fp.mobilePh": "+90 532 000 00 00",
      "fp.country": "Ülke (isteğe bağlı)",
      "fp.chooseCountry": "Ülke seçin (isteğe bağlı)",
      "fp.ageGap": "Yaş aralığı (isteğe bağlı)",
      "fp.agePh": "Yaş aralığı seçin (isteğe bağlı)",
      "fp.gender": "Cinsiyet (isteğe bağlı)",
      "fp.genderPh": "Cinsiyet seçin (isteğe bağlı)",
      "fp.companyCat": "Şirket kategorisi (isteğe bağlı)",
      "fp.companyCatPh": "Kategori seçin (isteğe bağlı)",
      "fp.website": "Web sitesi (isteğe bağlı)",
      "fp.websitePh": "https://ornek.com",
      "fp.proNote": "Fuar ve konferans alanlarına giriş dahildir. Planlı B2B salon görüşmeleri organizatör onayına tabidir.",
      "fp.waOpt": "QR biletimin ve fuar hatırlatmalarının WhatsApp'tan gönderilmesine onay veriyorum (isteğe bağlı)",
      "fp.errReq": "Lütfen bu alanı doldurun.",
      "fp.errEmail": "Lütfen geçerli bir e-posta adresi girin.",
      "fp.errPhone": "Lütfen geçerli bir cep telefonu numarası girin (en az 7 rakam).",
      "fp.errConsent": "Biletinizi oluşturmak için koşulları onaylayın.",
      "fp.next": "Devam et",
      "fp.back": "Geri",
      "fp.s2t": "2. Adım · Ziyaret ve ilgi alanları",
      "fp.s2s": "Aşağıdaki tüm tercihler isteğe bağlıdır; geldiğinizde doğru katılımcılara yönlendirilmenizi kolaylaştırır.",
      "fp.branchLbl": "İlgilenilen branşlar (isteğe bağlı — birden fazla seçebilirsiniz)",
      "fp.dayLbl": "Hangi gün katılacaksınız? (isteğe bağlı)",
      "fp.d1": "5 Şubat Cuma",
      "fp.d1s": "11:00–18:00",
      "fp.d2": "6 Şubat Cumartesi",
      "fp.d2s": "11:00–18:00",
      "fp.dboth": "İki gün de",
      "fp.dboths": "5 ve 6 Şubat · 11:00–18:00",
      "fp.guests": "Bilet adedi (isteğe bağlı)",
      "fp.g1": "1 bilet (yalnızca ben)",
      "fp.g2": "2 bilet",
      "fp.g3": "3 bilet",
      "fp.g4": "4 ve üzeri",
      "fp.langLbl": "Tercih edilen dil (isteğe bağlı)",
      "fp.hearLbl": "Bizi nereden duydunuz? (isteğe bağlı)",
      "fp.hearPh": "Bir seçenek belirleyin (isteğe bağlı)",
      "fp.s3t": "3. Adım · Gözden geçir ve onayla",
      "fp.s3s": "Ücretsiz QR biletinizi oluşturmadan önce bilgilerinizi kontrol edin.",
      "fp.edit": "Düzenle",
      "fp.revDetails": "Kişisel bilgiler",
      "fp.revVisit": "Ziyaret tercihleri",
      "fp.noneSelected": "Tüm branşlara açık",
      "fp.yes": "Evet",
      "fp.no": "Hayır",
      "fp.passRow": "Londra 2027 Ücretsiz Bilet",
      "fp.free": "ÜCRETSİZ",
      "fp.consentPre": "Onaylıyorum:",
      "fp.terms": "Kullanım Koşulları",
      "fp.and": "ve",
      "fp.privacy": "Gizlilik Politikası",
      "fp.newsOpt": "Yaklaşan ALZ fuarları hakkında aylık bülten almak istiyorum (isteğe bağlı)",
      "fp.submit": "Ücretsiz biletimi oluştur",
      "fp.demoNote": "Demo önizleme: sunucuya kişisel veri gönderilmez.",
      "fp.doneTitle": "Hazırsınız, {name}!",
      "fp.doneSub": "Bu QR bileti QEII Centre girişinde telefonunuzdan veya çıktısıyla gösterebilirsiniz.",
      "fp.passTag": "Ziyaretçi Bileti",
      "fp.passName": "Katılımcı",
      "fp.passType": "Bilet türü",
      "fp.passDates": "Geçerli günler",
      "fp.passHours": "Saatler",
      "fp.dlPdf": "PDF indir / yazdır (demo)",
      "fp.another": "Yeni bilet oluştur",
      "fp.demoBanner": "Örnek QR Ziyaretçi Bileti önizlemesi — form örnek katılımcı bilgileriyle atlandı.",
      "fp.demoOwn": "Kendi bilgilerimle kayıt ol",
      "fp.nextTreat": "16 tedaviyi inceleyin",
      "fp.nextExh": "Katılımcıları görün"
    }
  });

  /* Exact verbatim 21 "Branches interested" options from old Event Tickets RSVP (BULGU.md §1) */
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

  /* Exact verbatim "Age gap" options from old RSVP */
  const AGE_GAPS = [
    { id: "Under 18", en: "Under 18", tr: "18 yaş altı" },
    { id: "18–25", en: "18–25", tr: "18–25" },
    { id: "26–35", en: "26–35", tr: "26–35" },
    { id: "36–45", en: "36–45", tr: "36–45" },
    { id: "46–60", en: "46–60", tr: "46–60" },
    { id: "60+", en: "60+", tr: "60+" }
  ];

  /* Exact verbatim "Gender" options from old RSVP */
  const GENDERS = [
    { id: "Female", en: "Female", tr: "Kadın" },
    { id: "Male", en: "Male", tr: "Erkek" },
    { id: "Prefer not to say", en: "Prefer not to say", tr: "Belirtmek istemiyorum" }
  ];

  /* Exact verbatim 10 "Company category" options from old Professional Visitors RSVP */
  const COMPANY_CATEGORIES = [
    { id: "agency", en: "Health Tourism Agency / Facilitator", tr: "Sağlık Turizmi Acentesi / Aracı Kuruluş" },
    { id: "consultancy", en: "Health Tourism Consultancy Company", tr: "Sağlık Turizmi Danışmanlık Şirketi" },
    { id: "hospital", en: "Hospital / Clinic", tr: "Hastane / Klinik" },
    { id: "doctor", en: "Doctor / Healthcare Personnel", tr: "Doktor / Sağlık Personeli" },
    { id: "insurance", en: "Insurance Company", tr: "Sigorta Şirketi" },
    { id: "travel", en: "Travel Agency", tr: "Seyahat Acentesi" },
    { id: "media", en: "Media / PR", tr: "Medya / Halkla İlişkiler (PR)" },
    { id: "marketing", en: "Digital Marketing Agency", tr: "Dijital Pazarlama Ajansı" },
    { id: "government", en: "Government / Association", tr: "Kamu Kurumu / Dernek" },
    { id: "other", en: "Other", tr: "Diğer" }
  ];

  const COUNTRIES = [
    ["United Kingdom", "Birleşik Krallık"], ["Türkiye", "Türkiye"], ["Germany", "Almanya"],
    ["Netherlands", "Hollanda"], ["Ireland", "İrlanda"], ["France", "Fransa"],
    ["Belgium", "Belçika"], ["Switzerland", "İsviçre"], ["United Arab Emirates", "Birleşik Arap Emirlikleri"],
    ["United States", "Amerika Birleşik Devletleri"], ["Other", "Diğer"]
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

  const urlParams = new URLSearchParams(window.location.search);
  const startDemo = urlParams.get("demo") === "1" || urlParams.get("demo") === "true";

  const state = {
    step: startDemo ? 4 : 1,
    isDemo: startDemo,
    type: "general",
    name: startDemo ? "Sarah Mitchell" : "",
    email: startDemo ? "sarah.mitchell@example.com" : "",
    mobile: startDemo ? "+44 7700 900123" : "",
    country: startDemo ? "United Kingdom" : "",
    ageGap: "",
    gender: "",
    companyCategory: "",
    website: "",
    waOk: true,
    branches: startDemo ? ["dental", "plastic"] : [],
    day: "both",
    guests: "1",
    prefLang: H.lang === "tr" ? "tr" : "en",
    hear: "",
    consent: startDemo,
    news: false,
    code: startDemo ? "ALZ-LDN27-48213" : "",
    errs: {}
  };

  function typeLabel(tp) {
    return tp === "pro" ? H.t("fp.tPro") : H.t("fp.tGeneral");
  }

  function dayLabel(d) {
    if (d === "d1") return H.t("fp.d1");
    if (d === "d2") return H.t("fp.d2");
    return H.t("fp.dboth");
  }

  function optLabel(list, id, tr) {
    const found = list.find((item) => item.id === id);
    return found ? (tr ? found.tr : found.en) : "—";
  }

  /* Deterministic crisp SVG QR matrix (25x25 with standard finder patterns) */
  function makeQrSvg(seedStr) {
    const N = 25;
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const rand = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
    const cells = Array.from({ length: N }, () => Array(N).fill(0));
    const finder = (ox, oy) => {
      for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
        const border = x === 0 || x === 6 || y === 0 || y === 6;
        const inner = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        cells[oy + y][ox + x] = (border || inner) ? 1 : 0;
      }
    };
    finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const inFinder = (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);
      if (inFinder) continue;
      if (x === 6 || y === 6) cells[y][x] = (x + y) % 2 === 0 ? 1 : 0;
      else cells[y][x] = rand() > 0.46 ? 1 : 0;
    }
    let rects = "";
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (cells[y][x]) rects += `<rect x="${x + 2}" y="${y + 2}" width="1" height="1"/>`;
    }
    return `<svg viewBox="0 0 ${N + 4} ${N + 4}" shape-rendering="crispEdges" role="img" aria-label="QR Pass ${H.esc(seedStr)}"><rect width="${N + 4}" height="${N + 4}" fill="#FFFFFF"/><g fill="#0A1636">${rects}</g></svg>`;
  }

  function renderStepper() {
    const items = [
      { n: 1, t: H.t("fp.st1") },
      { n: 2, t: H.t("fp.st2") },
      { n: 3, t: H.t("fp.st3") }
    ];
    $("#fpStepper").innerHTML = items.map((it) => {
      const done = state.step > it.n;
      const act = state.step === it.n;
      return `<li class="fp-step${act ? " is-active" : ""}${done ? " is-done" : ""}">
        <span class="num">${done ? H.svg("check", "gl") : it.n}</span>
        <span>${H.esc(it.t)}</span>
      </li>`;
    }).join("");
  }

  function renderStage() {
    renderStepper();
    const box = $("#fpStage");
    const tr = H.lang === "tr";

    if (state.step === 1) {
      const e = state.errs;
      const countryOpts = COUNTRIES.map(([en, trn]) => {
        const lbl = tr ? trn : en;
        return `<option value="${H.esc(en)}"${state.country === en ? " selected" : ""}>${H.esc(lbl)}</option>`;
      }).join("");

      const ageOpts = AGE_GAPS.map((a) =>
        `<option value="${H.esc(a.id)}"${state.ageGap === a.id ? " selected" : ""}>${H.esc(tr ? a.tr : a.en)}</option>`
      ).join("");

      const genderOpts = GENDERS.map((g) =>
        `<option value="${H.esc(g.id)}"${state.gender === g.id ? " selected" : ""}>${H.esc(tr ? g.tr : g.en)}</option>`
      ).join("");

      const compCatOpts = COMPANY_CATEGORIES.map((c) =>
        `<option value="${H.esc(c.id)}"${state.companyCategory === c.id ? " selected" : ""}>${H.esc(tr ? c.tr : c.en)}</option>`
      ).join("");

      box.innerHTML = `
        <div class="fp-stage-head">
          <h3>${H.esc(H.t("fp.s1t"))}</h3>
          <p>${H.esc(H.t("fp.s1s"))}</p>
        </div>
        <form class="form" id="fpForm1" novalidate>
          <div>
            <span class="fp-label">${H.esc(H.t("fp.ticketType"))}</span>
            <div class="fp-types" role="radiogroup" aria-label="${H.esc(H.t("fp.ticketType"))}">
              ${[
          { id: "general", i: "users", t: H.t("fp.tGeneral"), s: H.t("fp.tGeneralS") },
          { id: "pro", i: "briefcase", t: H.t("fp.tPro"), s: H.t("fp.tProS") }
        ].map((tp) => `
                <label class="fp-type${state.type === tp.id ? " is-sel" : ""}">
                  <input type="radio" name="ticketType" value="${tp.id}"${state.type === tp.id ? " checked" : ""}>
                  <span class="ti">${H.svg(tp.i, "ico")}</span>
                  <b>${H.esc(tp.t)}</b>
                  <span>${H.esc(tp.s)}</span>
                </label>`).join("")}
            </div>
          </div>

          <div class="f-row">
            <label class="field${e.name ? " err" : ""}">
              <span>${H.esc(H.t("fp.fullName"))}</span>
              <input name="name" type="text" autocomplete="name" required placeholder="${H.esc(H.t("fp.fullNamePh"))}" value="${H.esc(state.name)}">
              ${e.name ? `<small>${H.esc(e.name)}</small>` : ""}
            </label>
            <label class="field${e.email ? " err" : ""}">
              <span>${H.esc(H.t("fp.email"))}</span>
              <input name="email" type="email" autocomplete="email" required placeholder="${H.esc(H.t("fp.emailPh"))}" value="${H.esc(state.email)}">
              ${e.email ? `<small>${H.esc(e.email)}</small>` : ""}
            </label>
          </div>

          <div class="f-row">
            <label class="field${e.mobile ? " err" : ""}">
              <span>${H.esc(H.t("fp.mobile"))}</span>
              <input name="mobile" type="tel" inputmode="tel" autocomplete="tel" required placeholder="${H.esc(H.t("fp.mobilePh"))}" value="${H.esc(state.mobile)}">
              ${e.mobile ? `<small>${H.esc(e.mobile)}</small>` : ""}
            </label>
            <label class="field">
              <span>${H.esc(H.t("fp.country"))}</span>
              <select name="country">
                <option value="">${H.esc(H.t("fp.chooseCountry"))}</option>
                ${countryOpts}
              </select>
            </label>
          </div>

          ${state.type === "general" ? `
          <div class="f-row">
            <label class="field">
              <span>${H.esc(H.t("fp.ageGap"))}</span>
              <select name="ageGap">
                <option value="">${H.esc(H.t("fp.agePh"))}</option>
                ${ageOpts}
              </select>
            </label>
            <label class="field">
              <span>${H.esc(H.t("fp.gender"))}</span>
              <select name="gender">
                <option value="">${H.esc(H.t("fp.genderPh"))}</option>
                ${genderOpts}
              </select>
            </label>
          </div>` : `
          <div class="f-row">
            <label class="field">
              <span>${H.esc(H.t("fp.companyCat"))}</span>
              <select name="companyCategory">
                <option value="">${H.esc(H.t("fp.companyCatPh"))}</option>
                ${compCatOpts}
              </select>
            </label>
            <label class="field">
              <span>${H.esc(H.t("fp.website"))}</span>
              <input name="website" type="url" autocomplete="url" placeholder="${H.esc(H.t("fp.websitePh"))}" value="${H.esc(state.website)}">
            </label>
          </div>
          <p class="fp-pro-note">${H.esc(H.t("fp.proNote"))}</p>`}

          <label class="fp-wa-opt">
            <input type="checkbox" name="waOk"${state.waOk ? " checked" : ""}>
            <span>${H.esc(H.t("fp.waOpt"))}</span>
          </label>

          <div class="fp-nav fp-nav-end">
            <button class="btn btn-cta" type="submit"><span>${H.esc(H.t("fp.next"))}</span>${H.svg("arrow", "gl")}</button>
          </div>
        </form>`;
      return;
    }

    if (state.step === 2) {
      box.innerHTML = `
        <div class="fp-stage-head">
          <h3>${H.esc(H.t("fp.s2t"))}</h3>
          <p>${H.esc(H.t("fp.s2s"))}</p>
        </div>
        <form class="form" id="fpForm2" novalidate>
          ${state.type === "general" ? `
          <div>
            <span class="fp-label">${H.esc(H.t("fp.branchLbl"))}</span>
            <div class="fp-chips">${BRANCHES.map((br) => {
        const on = state.branches.includes(br.id);
        return `<button type="button" class="fp-chip" data-fpbranch="${H.esc(br.id)}" aria-pressed="${on}"><span>${H.esc(tr ? br.tr : br.en)}</span></button>`;
      }).join("")}</div>
          </div>` : ""}

          <div>
            <span class="fp-label">${H.esc(H.t("fp.dayLbl"))}</span>
            <div class="fp-days">
              ${[
          { id: "d1", t: H.t("fp.d1"), s: H.t("fp.d1s") },
          { id: "d2", t: H.t("fp.d2"), s: H.t("fp.d2s") },
          { id: "both", t: H.t("fp.dboth"), s: H.t("fp.dboths") }
        ].map((d) => `<button type="button" class="fp-day" data-fpday="${d.id}" aria-pressed="${state.day === d.id}"><b>${H.esc(d.t)}</b><span>${H.esc(d.s)}</span></button>`).join("")}
            </div>
          </div>

          <div class="f-row">
            <label class="field">
              <span>${H.esc(H.t("fp.guests"))}</span>
              <select name="guests">
                ${[["1", H.t("fp.g1")], ["2", H.t("fp.g2")], ["3", H.t("fp.g3")], ["4+", H.t("fp.g4")]].map(([v, l]) =>
          `<option value="${v}"${state.guests === v ? " selected" : ""}>${H.esc(l)}</option>`
        ).join("")}
              </select>
            </label>
            <label class="field">
              <span>${H.esc(H.t("fp.langLbl"))}</span>
              <select name="prefLang">
                <option value="en"${state.prefLang === "en" ? " selected" : ""}>English</option>
                <option value="tr"${state.prefLang === "tr" ? " selected" : ""}>Türkçe</option>
              </select>
            </label>
          </div>

          <label class="field">
            <span>${H.esc(H.t("fp.hearLbl"))}</span>
            <select name="hear">
              <option value="">${H.esc(H.t("fp.hearPh"))}</option>
              ${SOURCES.map((s) => `<option value="${s.id}"${state.hear === s.id ? " selected" : ""}>${H.esc(tr ? s.tr : s.en)}</option>`).join("")}
            </select>
          </label>

          <div class="fp-nav">
            <button class="btn btn-sec" type="button" data-fpgoto="1">${H.svg("chevl", "gl")}<span>${H.esc(H.t("fp.back"))}</span></button>
            <button class="btn btn-cta" type="submit"><span>${H.esc(H.t("fp.next"))}</span>${H.svg("arrow", "gl")}</button>
          </div>
        </form>`;
      return;
    }

    if (state.step === 3) {
      const branchNames = state.branches.length
        ? state.branches.map((id) => optLabel(BRANCHES, id, tr)).join(", ")
        : H.t("fp.noneSelected");
      const hearTxt = optLabel(SOURCES, state.hear, tr);
      const countryPair = COUNTRIES.find((c) => c[0] === state.country);
      const countryTxt = state.country ? (countryPair ? (tr ? countryPair[1] : countryPair[0]) : state.country) : "—";
      const stripOpt = (s) => s.replace(/\s*\([^)]*\)\s*\*?$/, "").replace(/\s*\*$/, "");

      box.innerHTML = `
        <div class="fp-stage-head">
          <h3>${H.esc(H.t("fp.s3t"))}</h3>
          <p>${H.esc(H.t("fp.s3s"))}</p>
        </div>
        <form class="form" id="fpForm3" novalidate>
          <div class="fp-review-box">
            <div class="fp-review-head">
              <h4>${H.esc(H.t("fp.revDetails"))}</h4>
              <button class="btn-link" type="button" data-fpgoto="1">${H.esc(H.t("fp.edit"))}</button>
            </div>
            <dl class="fp-dl">
              <div><dt>${H.esc(stripOpt(H.t("fp.ticketType")))}</dt><dd>${H.esc(typeLabel(state.type))}</dd></div>
              <div><dt>${H.esc(H.t("fp.passName"))}</dt><dd>${H.esc(state.name)}</dd></div>
              <div><dt>${H.esc(stripOpt(H.t("fp.email")))}</dt><dd>${H.esc(state.email)}</dd></div>
              <div><dt>${H.esc(stripOpt(H.t("fp.mobile")))}</dt><dd>${H.esc(state.mobile)}</dd></div>
              <div><dt>${H.esc(stripOpt(H.t("fp.country")))}</dt><dd>${H.esc(countryTxt)}</dd></div>
              ${state.type === "general" ? `
                <div><dt>${H.esc(stripOpt(H.t("fp.ageGap")))}</dt><dd>${H.esc(optLabel(AGE_GAPS, state.ageGap, tr))}</dd></div>
                <div><dt>${H.esc(stripOpt(H.t("fp.gender")))}</dt><dd>${H.esc(optLabel(GENDERS, state.gender, tr))}</dd></div>
              ` : `
                <div><dt>${H.esc(stripOpt(H.t("fp.companyCat")))}</dt><dd>${H.esc(optLabel(COMPANY_CATEGORIES, state.companyCategory, tr))}</dd></div>
                <div><dt>${H.esc(stripOpt(H.t("fp.website")))}</dt><dd>${H.esc(state.website || "—")}</dd></div>
              `}
              <div><dt>WhatsApp</dt><dd>${H.esc(state.waOk ? H.t("fp.yes") : H.t("fp.no"))}</dd></div>
            </dl>
          </div>

          <div class="fp-review-box">
            <div class="fp-review-head">
              <h4>${H.esc(H.t("fp.revVisit"))}</h4>
              <button class="btn-link" type="button" data-fpgoto="2">${H.esc(H.t("fp.edit"))}</button>
            </div>
            <dl class="fp-dl">
              <div><dt>${H.esc(stripOpt(H.t("fp.dayLbl")))}</dt><dd>${H.esc(dayLabel(state.day))}</dd></div>
              <div><dt>${H.esc(stripOpt(H.t("fp.guests")))}</dt><dd>${H.esc(state.guests)}</dd></div>
              ${state.type === "general" ? `
                <div><dt>${H.esc(stripOpt(H.t("fp.branchLbl")))}</dt><dd>${H.esc(branchNames)}</dd></div>
              ` : ""}
              <div><dt>${H.esc(stripOpt(H.t("fp.langLbl")))}</dt><dd>${H.esc(state.prefLang === "tr" ? "Türkçe" : "English")}</dd></div>
              <div><dt>${H.esc(stripOpt(H.t("fp.hearLbl")))}</dt><dd>${H.esc(hearTxt)}</dd></div>
            </dl>
          </div>

          <div class="fp-free-bar">
            <span>${H.esc(H.t("fp.passRow"))} · ${H.esc(state.guests)}</span>
            <b>${H.esc(H.t("fp.free"))}</b>
          </div>

          <label class="consent${state.errs.consent ? " err" : ""}">
            <input type="checkbox" name="consent"${state.consent ? " checked" : ""}>
            <span>${H.esc(H.t("fp.consentPre"))} <a href="terms.html" target="_blank" rel="noopener">${H.esc(H.t("fp.terms"))}</a> ${H.esc(H.t("fp.and"))} <a href="privacy.html" target="_blank" rel="noopener">${H.esc(H.t("fp.privacy"))}</a>.</span>
            ${state.errs.consent ? `<small>${H.esc(state.errs.consent)}</small>` : ""}
          </label>

          <label class="consent">
            <input type="checkbox" name="news"${state.news ? " checked" : ""}>
            <span>${H.esc(H.t("fp.newsOpt"))}</span>
          </label>

          <p class="demo-note">${H.esc(H.t("fp.demoNote"))}</p>

          <div class="fp-nav">
            <button class="btn btn-sec" type="button" data-fpgoto="2">${H.svg("chevl", "gl")}<span>${H.esc(H.t("fp.back"))}</span></button>
            <button class="btn btn-cta" type="submit"><span>${H.esc(H.t("fp.submit"))}</span>${H.svg("arrow", "gl")}</button>
          </div>
        </form>`;
      return;
    }

    /* Step 4 · Confirmation QR Ticket */
    const firstWord = (state.name || "Guest").trim().split(/\s+/)[0];
    const doneHeading = H.t("fp.doneTitle").replace("{name}", firstWord);
    box.innerHTML = `
      ${state.isDemo ? `
      <div class="fp-demo-banner" role="status">
        <span class="fp-demo-pill">DEMO</span>
        <span>${H.esc(H.t("fp.demoBanner"))}</span>
      </div>` : ""}

      <div class="fp-done-top">
        <span class="fp-done-tick">${H.svg("check", "gl")}</span>
        <div class="fp-stage-head">
          <h3>${H.esc(doneHeading)}</h3>
          <p>${H.esc(H.t("fp.doneSub"))}</p>
        </div>
      </div>

      <div class="fp-pass" id="fpTicketCard">
        <div>
          <div class="fp-pass-brand">
            <img src="assets/media/brand/alz-hte-logo-white.png" alt="ALZ Health Tourism Expos" width="173" height="46">
            <span class="fp-pass-tags">
              ${state.isDemo ? `<span class="fp-pass-demo">DEMO</span>` : ""}
              <span class="fp-pass-tag">${H.esc(H.t("fp.passTag"))}</span>
            </span>
          </div>
          <h4>${H.esc(H.t("fp.sideT"))}</h4>
          <p class="fp-pass-venue">QEII Centre · Broad Sanctuary, Westminster, London SW1P 3EE</p>
          <div class="fp-pass-meta">
            <div><small>${H.esc(H.t("fp.passName"))}</small><strong>${H.esc(state.name)}</strong></div>
            <div><small>${H.esc(H.t("fp.passType"))}</small><strong>${H.esc(typeLabel(state.type))}</strong></div>
            <div><small>${H.esc(H.t("fp.passDates"))}</small><strong>${H.esc(dayLabel(state.day))}</strong></div>
            <div><small>${H.esc(H.t("fp.passHours"))}</small><strong>11:00–18:00 GMT</strong></div>
          </div>
        </div>
        <div class="fp-qr-box">
          ${makeQrSvg(state.code)}
          <span class="fp-qr-code">${H.esc(state.code)}</span>
        </div>
      </div>

      <div class="fp-done-actions">
        <button class="btn btn-cta" type="button" data-ics="london">${H.svg("calPlus", "ico")}<span>${H.esc(H.t("tk.cal"))}</span></button>
        <button class="btn btn-sec" type="button" id="fpPrintBtn">${H.svg("ticket", "ico")}<span>${H.esc(H.t("fp.dlPdf"))}</span></button>
        <button class="btn btn-sec" type="button" id="fpResetBtn"><span>${H.esc(H.t(state.isDemo ? "fp.demoOwn" : "fp.another"))}</span></button>
      </div>

      <div class="fp-next-links">
        <a class="btn-link" href="treatments.html"><span>${H.esc(H.t("fp.nextTreat"))}</span>${H.svg("arrow", "gl")}</a>
        <a class="btn-link" href="exhibitors.html"><span>${H.esc(H.t("fp.nextExh"))}</span>${H.svg("arrow", "gl")}</a>
      </div>`;
  }

  function readStep1(form) {
    const fd = new FormData(form);
    state.type = String(fd.get("ticketType") || state.type);
    state.name = String(fd.get("name") || "").trim();
    state.email = String(fd.get("email") || "").trim();
    state.mobile = String(fd.get("mobile") || "").trim();
    state.country = String(fd.get("country") || "").trim();
    if (form.querySelector('[name="ageGap"]')) state.ageGap = String(fd.get("ageGap") || "");
    if (form.querySelector('[name="gender"]')) state.gender = String(fd.get("gender") || "");
    if (form.querySelector('[name="companyCategory"]')) state.companyCategory = String(fd.get("companyCategory") || "");
    if (form.querySelector('[name="website"]')) state.website = String(fd.get("website") || "").trim();
    state.waOk = form.querySelector('[name="waOk"]')?.checked ?? true;
  }

  function readStep2(form) {
    const fd = new FormData(form);
    state.guests = String(fd.get("guests") || "1");
    state.prefLang = String(fd.get("prefLang") || "en");
    state.hear = String(fd.get("hear") || "");
  }

  function scrollFlowTop() {
    const el = $(".fp-layout");
    if (!el) return;
    const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 108);
    window.scrollTo({ top: y, behavior: "smooth" });
  }

  document.addEventListener("change", (e) => {
    if (e.target.name === "ticketType") {
      const form = $("#fpForm1");
      if (form) readStep1(form);
      state.type = e.target.value;
      renderStage();
    }
  });

  document.addEventListener("click", (e) => {
    const br = e.target.closest("[data-fpbranch]");
    if (br) {
      const id = br.dataset.fpbranch;
      const i = state.branches.indexOf(id);
      if (i >= 0) state.branches.splice(i, 1); else state.branches.push(id);
      br.setAttribute("aria-pressed", String(i < 0));
      return;
    }
    const dy = e.target.closest("[data-fpday]");
    if (dy) {
      state.day = dy.dataset.fpday;
      document.querySelectorAll("[data-fpday]").forEach((b) => b.setAttribute("aria-pressed", String(b === dy)));
      return;
    }
    const go = e.target.closest("[data-fpgoto]");
    if (go) {
      const f2 = $("#fpForm2"); if (f2) readStep2(f2);
      state.errs = {};
      state.step = +go.dataset.fpgoto;
      renderStage();
      scrollFlowTop();
      return;
    }
    if (e.target.closest("#fpPrintBtn")) {
      window.print();
      return;
    }
    if (e.target.closest("#fpResetBtn")) {
      state.step = 1; state.isDemo = false; state.type = "general";
      state.name = ""; state.email = ""; state.mobile = ""; state.country = "";
      state.ageGap = ""; state.gender = ""; state.companyCategory = ""; state.website = "";
      state.branches = []; state.day = "both"; state.guests = "1"; state.hear = "";
      state.consent = false; state.news = false; state.errs = {};
      if (window.location.search.includes("demo=")) {
        const cleanUrl = window.location.pathname + window.location.hash;
        window.history.replaceState(null, "", cleanUrl);
      }
      renderStage();
      scrollFlowTop();
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id === "fpForm1") {
      e.preventDefault();
      readStep1(e.target);
      const errs = {};
      if (!state.name) errs.name = H.t("fp.errReq");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) errs.email = H.t("fp.errEmail");
      const digits = state.mobile.replace(/\D/g, "");
      if (digits.length < 7) errs.mobile = H.t("fp.errPhone");
      state.errs = errs;
      if (Object.keys(errs).length) { renderStage(); return; }
      state.step = 2;
      renderStage();
      scrollFlowTop();
      return;
    }
    if (e.target.id === "fpForm2") {
      e.preventDefault();
      readStep2(e.target);
      state.errs = {};
      state.step = 3;
      renderStage();
      scrollFlowTop();
      return;
    }
    if (e.target.id === "fpForm3") {
      e.preventDefault();
      state.consent = !!e.target.querySelector('[name="consent"]')?.checked;
      state.news = !!e.target.querySelector('[name="news"]')?.checked;
      if (!state.consent) {
        state.errs = { consent: H.t("fp.errConsent") };
        renderStage();
        return;
      }
      state.errs = {};
      const num = String(10000 + Math.abs((state.email + state.name).split("").reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 7)) % 89999);
      state.code = `ALZ-LDN27-${num}`;
      state.step = 4;
      renderStage();
      scrollFlowTop();
    }
  });

  renderStage();
  H.onLang(renderStage);
})();
