/* Free pass preview. Registration data stays in the browser. */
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
      "fp.sideHours": H.data.LONDON_VISIT_HOURS + " both days",
      "fp.perk1": "Meet hospital and clinic representatives in person",
      "fp.perk2": "Bring existing reports or test results if you wish",
      "fp.perk3": "Ask specialists about your options",
      "fp.perk4": "Use your free QR pass for quick entry", "fp.needHelp": "Need help registering?",
      "fp.details": "Ticket and contact details", "fp.visit": "Your visit",
      "fp.stepFirst": "Step 1 of 2", "fp.stepLast": "Step 2 of 2",
      "fp.next": "Continue", "fp.back": "Back",
      "fp.expo": "Choose your expo", "fp.tGeneral": "General Visitor", "fp.tPro": "Professionals",
      "fp.visitorNote": "For individuals and families who want to explore the expo and meet healthcare providers and specialists. Free entry on both days.",
      "fp.proNote": "For professionals in healthcare and health tourism, organisation representatives and business partners. Free entry on both days. B2B meetings require organiser approval.",
      "fp.firstName": "First name", "fp.lastName": "Last name", "fp.email": "Email address",
      "fp.phone": "Mobile phone", "fp.dialCode": "Country calling code", "fp.otherCode": "Other country", "fp.enterCode": "Enter calling code",
      "fp.phoneRequired": "Enter your mobile number to continue.",
      "fp.phoneError": "Enter a valid mobile number for the selected country code.",
      "fp.quantity": "Tickets", "fp.secondName": "Second attendee’s full name",
      "fp.days": "Visit day", "fp.dboth": "Both days",
      "fp.company": "Company or organisation", "fp.companyCategory": "Organisation type (optional)",
      "fp.website": "Website (optional)", "fp.sources": "How did you hear about us?",
      "fp.age": "Age range", "fp.gender": "Gender", "fp.branches": "What treatments interest you?",
      "fp.optional": "Optional", "fp.branchHint": "Choose as many as you like.", "fp.moreBranches": "See all treatments", "fp.lessBranches": "Show fewer",
      "fp.extra": "Other information", "fp.branchCount": "{count} selected",
      "fp.select": "Select (optional)", "fp.deliveryLink": "Ticket delivery",
      "fp.deliveryInfo": "Choose where ALZ should send your QR pass and visit reminders for this expo. Confirm the channels you want to use.",
      "fp.deliveryNote": "Delivery preference",
      "fp.deliveryEmail": "Email", "fp.deliverySms": "SMS", "fp.deliveryWhatsapp": "WhatsApp",
      "fp.deliveryRequired": "Choose at least one delivery channel.",
      "fp.deliverySelected": "Send my pass and expo reminders via {channels}.",
      "fp.deliveryNeedsPhone": "Add a mobile number to use SMS or WhatsApp.",
      "fp.addPhone": "Add phone number", "fp.editPhone": "Edit phone number",
      "fp.accept": "I accept the ticket terms.",
      "fp.policy": "Privacy", "fp.terms": "Ticket terms",
      "fp.termsEntry": "Entry is free. Your pass is for the expo and visit days you select. Have your QR pass ready at the entrance.",
      "fp.termsTickets": "You can register up to two attendees. Use the name of each person attending. Contact ALZ if your registration details need to change.",
      "fp.termsMeetings": "A Professionals pass gives you expo entry. Scheduled business meetings require separate organiser approval. Arrange consultations directly with the exhibitor.",
      "fp.termsUpdates": "Check the current expo details before travelling. If the date or venue changes, refer to the organiser’s updates. Your statutory rights continue to apply.",
      "fp.privacyAbout": "This notice covers the free-pass form. Enter your name, email address and mobile number to complete the form, along with the name of the second attendee if you request a second pass.",
      "fp.privacyInfo": "This preview uses the information you enter to build the sample QR pass and PDF in your browser. The form does not send your details to ALZ.",
      "fp.privacyOptional": "Age range, gender and treatment interests are optional. In the delivery settings, choose the email, SMS or WhatsApp channels you want to use for this expo.",
      "fp.privacyContact": "For privacy enquiries or requests to access or correct personal data, contact ALZ Grup Uluslararası Fuar Kongre ve Danışmanlık A.Ş.",
      "fp.closeDialog": "Close", "fp.applyDelivery": "Confirm delivery",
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
      "fp.sideHours": "İki gün " + H.data.LONDON_VISIT_HOURS.replaceAll(":", "."),
      "fp.perk1": "Hastane ve klinik temsilcileriyle yüz yüze tanışın",
      "fp.perk2": "Dilerseniz rapor ve tetkiklerinizi yanınızda getirin",
      "fp.perk3": "Uzmanlarla seçenekleriniz hakkında konuşun",
      "fp.perk4": "Ücretsiz QR biletinizle hızlı giriş yapın", "fp.needHelp": "Kayıt için yardım ister misiniz?",
      "fp.details": "Bilet ve iletişim bilgileri", "fp.visit": "Ziyaretiniz",
      "fp.stepFirst": "Adım 1 / 2", "fp.stepLast": "Adım 2 / 2",
      "fp.next": "Devam et", "fp.back": "Geri dön",
      "fp.expo": "Fuarı seçin", "fp.tGeneral": "Genel Ziyaretçi", "fp.tPro": "Profesyoneller",
      "fp.visitorNote": "Bireysel olarak veya ailesiyle fuarı gezmek, sağlık kurumlarını tanımak ve uzmanlarla görüşmek isteyenler için. İki gün ücretsiz giriş.",
      "fp.proNote": "Sağlık ve sağlık turizmi profesyonelleri, kurum temsilcileri ve iş ortakları için. İki gün ücretsiz giriş. B2B görüşmeleri organizatör onayına tabidir.",
      "fp.firstName": "Ad", "fp.lastName": "Soyad", "fp.email": "E-posta adresi",
      "fp.phone": "Cep telefonu", "fp.dialCode": "Ülke alan kodu", "fp.otherCode": "Diğer ülke", "fp.enterCode": "Alan kodunu girin",
      "fp.phoneRequired": "Devam etmek için cep telefonu numaranızı girin.",
      "fp.phoneError": "Seçtiğiniz ülke koduna uygun bir cep telefonu numarası girin.",
      "fp.quantity": "Bilet adedi", "fp.secondName": "İkinci kişinin adı ve soyadı",
      "fp.days": "Ziyaret günü", "fp.dboth": "İki gün",
      "fp.company": "Şirket veya kurum", "fp.companyCategory": "Kurum türü (isteğe bağlı)",
      "fp.website": "Web sitesi (isteğe bağlı)", "fp.sources": "Bizi nereden duydunuz?",
      "fp.age": "Yaş aralığı", "fp.gender": "Cinsiyet", "fp.branches": "Hangi tedavi alanları ilginizi çekiyor?",
      "fp.optional": "İsteğe bağlı", "fp.branchHint": "Birden fazla seçebilirsiniz.", "fp.moreBranches": "Tüm alanları göster", "fp.lessBranches": "Daha az göster",
      "fp.extra": "Diğer bilgiler", "fp.branchCount": "{count} seçili",
      "fp.select": "Seçiniz (isteğe bağlı)", "fp.deliveryLink": "Bilet gönderimi",
      "fp.deliveryInfo": "ALZ’nin bu fuarın QR biletini ve ziyaret hatırlatmalarını nereden göndereceğini seçin. Kullanmak istediğiniz kanalları onaylayın.",
      "fp.deliveryNote": "Gönderim tercihi",
      "fp.deliveryEmail": "E-posta", "fp.deliverySms": "SMS", "fp.deliveryWhatsapp": "WhatsApp",
      "fp.deliveryRequired": "En az bir gönderim kanalı seçin.",
      "fp.deliverySelected": "Biletimin ve fuar hatırlatmalarının {channels} üzerinden gönderilmesini istiyorum.",
      "fp.deliveryNeedsPhone": "SMS veya WhatsApp için cep telefonu numaranızı ekleyin.",
      "fp.addPhone": "Telefon ekle", "fp.editPhone": "Telefonu düzenle",
      "fp.accept": "Bilet koşullarını kabul ediyorum.",
      "fp.policy": "Gizlilik", "fp.terms": "Bilet koşulları",
      "fp.termsEntry": "Giriş ücretsizdir. Biletiniz seçtiğiniz fuar ve ziyaret günleri için geçerlidir. Girişte QR biletinizi hazır bulundurun.",
      "fp.termsTickets": "En fazla iki kişi için kayıt yapabilirsiniz. Katılacak kişilerin ad ve soyadlarını girin. Kayıt bilgileriniz değişirse ALZ ile iletişime geçin.",
      "fp.termsMeetings": "Profesyonel bileti fuara giriş sağlar. Planlı iş görüşmeleri ayrıca organizatör onayı gerektirir. Randevularınızı doğrudan ilgili kurumla planlayın.",
      "fp.termsUpdates": "Yola çıkmadan önce fuarın güncel bilgilerini kontrol edin. Tarih veya yer değişirse organizatörün duyurularını takip edin. Yasal haklarınız saklıdır.",
      "fp.privacyAbout": "Bu bildirim ücretsiz bilet formunu kapsar. Formu tamamlamak için ad, soyad, e-posta adresi ve cep telefonu gerekir. İkinci bir bilet isterseniz katılacak kişinin adını ve soyadını da girersiniz.",
      "fp.privacyInfo": "Bu önizleme, girdiğiniz bilgilerle örnek QR bileti ve PDF’yi tarayıcınızda oluşturur. Form bilgilerinizi ALZ’ye göndermez.",
      "fp.privacyOptional": "Yaş aralığı, cinsiyet ve ilgilendiğiniz tedavi alanları isteğe bağlıdır. Bilet gönderiminde bu fuar için e-posta, SMS veya WhatsApp kanallarını seçebilirsiniz.",
      "fp.privacyContact": "Gizlilikle ilgili sorularınız veya kişisel verilerinize erişim ve düzeltme talepleriniz için ALZ Grup Uluslararası Fuar Kongre ve Danışmanlık A.Ş. ile iletişime geçebilirsiniz.",
      "fp.closeDialog": "Kapat", "fp.applyDelivery": "Gönderimi onayla",
      "fp.submit": "Ücretsiz QR biletimi oluştur", "fp.sample": "Önizleme. Bilet düzenlenmez ve gönderim yapılmaz.",
      "fp.result": "QR bilet önizlemeniz", "fp.resultNote": "Tasarım ve okutma kontrolü için örnek bilet. Girişte geçerli değildir.",
      "fp.dlPdf": "Önizleme PDF’ini indir", "fp.reset": "Yeniden başla", "fp.walletNote": "Wallet, canlı bilet servisi bağlandığında kullanılabilir.",
      "fp.pdfError": "Önizleme PDF’i oluşturulamadı. Lütfen tekrar deneyin.",
    },
  });

  const BRANCHES = [
    { id: "dental", en: "Dental Treatments", tr: "Diş Tedavileri", short: { en: "Dental Care", tr: "Diş Tedavileri" } },
    { id: "hair", en: "Hair Transplant", tr: "Saç Ekimi" },
    { id: "plastic", en: "Plastic Surgery & Aesthetics", tr: "Plastik Cerrahi ve Estetik", short: { en: "Aesthetic Surgery", tr: "Estetik Cerrahi" } },
    { id: "derm", en: "Dermatology & Skin Treatments", tr: "Dermatoloji ve Cilt Tedavileri", short: { en: "Dermatology", tr: "Dermatoloji" } },
    { id: "bariatric", en: "Weight Loss / Bariatric Surgery", tr: "Obezite / Bariatrik Cerrahi" },
    { id: "ortho", en: "Orthopedics (Bones, Joints, Spine)", tr: "Ortopedi (Kemik, Eklem, Omurga)", short: { en: "Orthopaedics", tr: "Ortopedi" } },
    { id: "neuro", en: "Neurosurgery & Neurology", tr: "Beyin ve Sinir Cerrahisi & Nöroloji" },
    { id: "eye", en: "Eye Treatments (LASIK, Cataract, Retina)", tr: "Göz Tedavileri (LASIK, Katarakt, Retina)", short: { en: "Eye Care", tr: "Göz Sağlığı" } },
    { id: "ivf", en: "IVF & Fertility Treatments", tr: "Tüp Bebek (IVF) ve Fertilite Tedavileri", short: { en: "IVF", tr: "Tüp Bebek" } },
    { id: "ent", en: "ENT (Ear, Nose, Throat)", tr: "KBB (Kulak, Burun, Boğaz)" },
    { id: "uro", en: "Urology Treatments", tr: "Üroloji Tedavileri" },
    { id: "cardio", en: "Cardiology & Heart Surgery", tr: "Kardiyoloji ve Kalp Cerrahisi", short: { en: "Cardiology", tr: "Kardiyoloji" } },
    { id: "oncology", en: "Oncology Treatments", tr: "Onkoloji Tedavileri" },
    { id: "transplant", en: "Organ Transplant", tr: "Organ Nakli" },
    { id: "checkup", en: "Check-up & Preventive Health", tr: "Check-up ve Koruyucu Sağlık", short: { en: "Check-up", tr: "Check-up" } },
    { id: "rehab", en: "Rehabilitation & Physiotherapy", tr: "Rehabilitasyon ve Fizyoterapi", short: { en: "Physiotherapy", tr: "Fizyoterapi" } },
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
    { id: "60+", en: "60+", tr: "60+" },
    { id: "other", en: "Other", tr: "Diğer" }
  ];

  const GENDERS = [
    { id: "Female", en: "Female", tr: "Kadın" },
    { id: "Male", en: "Male", tr: "Erkek" },
    { id: "other", en: "Other", tr: "Diğer" },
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

  // The FlagCDN images in ticket-phone-flags.png follow this order, in 15px rows at display size.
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
  const expoIds = ["london", "dus"];
  const preferredExpo = expoIds.includes(params.get("expo")) ? params.get("expo") : "london";
  const branchHighlights = ["dental", "hair", "plastic", "eye", "ortho", "checkup", "derm", "ivf", "cardio", "rehab"];
  const demo = params.get("demo") === "1" || params.get("demo") === "true";
  const defaultValues = { type: preferredType, expo: preferredExpo, dial: preferredExpo === "dus" ? "+49" : "+44", quantity: "1", day: "both" };
  let receipt = demo ? { names: ["Sarah Mitchell"], type: preferredType, expo: preferredExpo, day: "both", preferences: {} } : null;
  let currentStep = 1;
  let deliveryPreference = [];
  let dialEdited = false;
  const previewMatrices = { london: [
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
  ], dus: [
      [
        "111111101111101111111",
        "100000100101001000001",
        "101110100110001011101",
        "101110100111001011101",
        "101110100010101011101",
        "100000100001101000001",
        "111111101010101111111",
        "000000001111100000000",
        "110110100110101000001",
        "111100011100101111010",
        "001100101100000001111",
        "001001011001001011010",
        "010110100110010111000",
        "000000001010100000101",
        "111111100010110100111",
        "100000100010010010001",
        "101110101101100010100",
        "101110101011100001000",
        "101110100101010100111",
        "100000101000100001010",
        "111111101101111100010"
      ],
      [
        "111111101111101111111",
        "100000100101001000001",
        "101110100110001011101",
        "101110100111001011101",
        "101110100010101011101",
        "100000100001101000001",
        "111111101010101111111",
        "000000001111100000000",
        "110110100110101000001",
        "000100000110101111010",
        "111110111100000001111",
        "001011010101001011010",
        "000110111010010111000",
        "000000001000100000101",
        "111111100110110100111",
        "100000100010110010001",
        "101110101010100010100",
        "101110101111100001000",
        "101110100011010100111",
        "100000101100100001010",
        "111111101111111100010"
      ]
  ] };
  const t = (key) => H.esc(H.t(key));
  const label = (item) => H.esc(H.L(item));
  const field = (name) => stage.querySelector(`[name="${name}"]`);
  const checkedValue = (name) => stage.querySelector(`[name="${name}"]:checked`).value;
  const cityName = (expo) => H.L(H.data.CITIES[expo.city].name);
  const policies = [["terms", "fp.terms"], ["privacy", "fp.policy"], ["delivery", "fp.deliveryLink"]];
  const deliveryChannels = { email: "fp.deliveryEmail", sms: "fp.deliverySms", whatsapp: "fp.deliveryWhatsapp" };

  function visitDay(expo, day) {
    if (day === "both") return H.t("fp.dboth");
    const date = day === "d2" ? expo.end : expo.start;
    return new Intl.DateTimeFormat(H.lang === "tr" ? "tr-TR" : "en-GB", {
      weekday: "long", day: "numeric", month: "short", timeZone: "UTC",
    }).format(new Date(date));
  }

  function dayOptions(expo, chosenDay) {
    return ["both", "d1", "d2"].map((day) =>
      `<option value="${day}"${day === chosenDay ? " selected" : ""}>${H.esc(visitDay(expo, day))}</option>`
    ).join("");
  }

  function renderExpoSummary(expo) {
    const london = expo.id === "london";
    const get = (part) => document.querySelector(`[data-fp-summary="${part}"]`);
    const photo = get("photo");
    const source = london ? "assets/media/expo/london-qeii.jpg" : expo.img;
    if (photo.getAttribute("src") !== source) photo.src = source;
    photo.alt = london ? H.t("fp.sideAlt") : H.L(expo.alt);
    const caption = get("photo-note");
    caption.hidden = london;
    caption.textContent = london ? "" : H.L(expo.note);
    get("city").textContent = `${cityName(expo)} ${expo.year}`;
    get("title").textContent = H.L(expo.edition);
    get("date").textContent = H.L(expo.dates);
    const hours = get("hours");
    hours.closest("li").hidden = !london;
    hours.textContent = london ? H.t("fp.sideHours") : "";
    get("venue").textContent = `${expo.venue}, ${expo.addr}`;
  }

  function optionList(list, selected) {
    return `<option value="">${t("fp.select")}</option>${list.map((item) =>
      `<option value="${H.esc(item.id)}"${selected === item.id ? " selected" : ""}>${label(item)}</option>`
    ).join("")}`;
  }

  function capture() {
    const form = stage.querySelector("form");
    if (!form) return defaultValues;
    const data = new FormData(form);
    const values = Object.fromEntries(data);
    values.delivery = deliveryPreference;
    values.branches = data.getAll("branches");
    values.branchesExpanded = form.querySelector("[data-fp-branches]").getAttribute("aria-expanded") === "true";
    return values;
  }

  function policyDialogs() {
    const content = {
      terms: `<p>${t("fp.termsEntry")}</p><p>${t("fp.termsTickets")}</p><p>${t("fp.termsMeetings")}</p><p>${t("fp.termsUpdates")}</p><p class="demo-note">${t("fp.sample")}</p>`,
      privacy: `<p>${t("fp.privacyAbout")}</p><p>${t("fp.privacyInfo")}</p><p>${t("fp.privacyOptional")}</p>
        <p>${t("fp.privacyContact")} <a href="mailto:info@alzgrup.com.tr">info@alzgrup.com.tr</a></p>`,
      delivery: `<p>${t("fp.deliveryInfo")}</p>
        <fieldset class="fp-delivery">
          <legend class="sr">${t("fp.deliveryNote")}</legend>
          ${Object.entries(deliveryChannels).map(([id, key]) => `<label><input type="checkbox" name="delivery" value="${id}"> ${t(key)}</label>`).join("")}
        </fieldset>
        <p class="fp-delivery-summary" id="fpDeliverySummary" role="status"></p>
        <div class="fp-delivery-contact" data-fp-delivery-contact hidden>
          <p data-fp-delivery-needs-phone>${t("fp.deliveryNeedsPhone")}</p>
          <div class="fp-policy"><button type="button" data-fp-phone-edit></button></div>
        </div>
        <p class="demo-note">${t("fp.sample")}</p>`,
    };
    return policies.map(([id, key]) => `<dialog class="fp-policy-dialog" id="fp-policy-${id}" aria-labelledby="fp-policy-title-${id}">
      <div class="fp-dialog-body">
        <div class="fp-dialog-head"><h3 id="fp-policy-title-${id}">${t(key)}</h3>
          <button type="button" class="fp-dialog-x" data-fp-policy-close aria-label="${t("fp.closeDialog")}" autofocus>${H.svg("x")}</button>
        </div>
        ${content[id]}
        <div class="fp-dialog-actions">
          <button type="button" class="btn btn-sec" data-fp-policy-close>${t("fp.closeDialog")}</button>
          ${id === "delivery" ? `<button type="button" class="btn btn-cta" data-fp-delivery-apply aria-describedby="fpDeliverySummary">${t("fp.applyDelivery")}</button>` : ""}
        </div>
      </div>
    </dialog>`).join("");
  }

  function renderForm(previous = defaultValues) {
    const values = { ...defaultValues, ...previous };
    const expo = H.data.EV[values.expo];
    const value = (name) => H.esc(values[name] || "");
    const regionNames = new Intl.DisplayNames([H.lang], { type: "region" });
    const phoneChoices = phoneRegions.map(([iso, code], index) => {
      const group = iso === "US" ? `${regionNames.of("US")} / ${regionNames.of("CA")}`
        : iso === "KZ" ? `${regionNames.of("KZ")} / ${regionNames.of("RU")}` : regionNames.of(iso);
      return `<option value="${code}" data-display-label="${code}" data-flag-offset="${index * -15}px"${values.dial === code ? " selected" : ""}>${H.esc(group)}</option>`;
    }).join("");
    const type = (id, title, description) => `<label class="fp-type">
      <input type="radio" name="type" value="${id}" aria-labelledby="fp-type-${id}" aria-describedby="fp-note-${id}"${values.type === id ? " checked" : ""}>
      <b id="fp-type-${id}">${t(title)}</b>
      <span id="fp-note-${id}">${t(description)}</span>
    </label>`;
    const promo = branchHighlights.map((id) => BRANCHES.find((item) => item.id === id));
    const branches = [...promo, ...BRANCHES.filter((item) => !branchHighlights.includes(item.id))];
    stage.innerHTML = `<form class="form fp-form" id="fpForm" novalidate>
      <p class="fp-progress" tabindex="-1" data-fp-progress><span class="sr"></span><span aria-hidden="true"></span></p>
      <div class="fp-step-panel" data-step="1">
      <fieldset class="fp-section fp-expo-section">
        <legend>${t("fp.expo")}</legend>
        <div class="fp-expo-choices">${expoIds.map((id) => {
          const option = H.data.EV[id];
          return `<label class="fp-expo-choice"><input type="radio" name="expo" value="${id}"${values.expo === id ? " checked" : ""}>
            <b>${H.esc(cityName(option))}</b><span>${label(option.short)} · ${option.year}</span></label>`;
        }).join("")}</div>
      </fieldset>
      <fieldset class="fp-section">
        <legend>${t("fp.details")}</legend>
        <div class="fp-types" role="group" aria-label="${t("fp.details")}">${type("general", "fp.tGeneral", "fp.visitorNote")}${type("pro", "fp.tPro", "fp.proNote")}</div>
        <div class="fp-fields fp-contact-fields">
          <label>${t("fp.firstName")} <input name="firstName" type="text" autocomplete="given-name" maxlength="80" value="${value("firstName")}" required></label>
          <label>${t("fp.lastName")} <input name="lastName" type="text" autocomplete="family-name" maxlength="80" value="${value("lastName")}" required></label>
          <fieldset class="fp-phone">
            <legend>${t("fp.phone")}</legend>
            <div class="fp-phone-row">
              <select name="dial" aria-label="${t("fp.dialCode")}" autocomplete="tel-country-code">${phoneChoices}<option value="other" data-display-label="+…"${values.dial === "other" ? " selected" : ""}>${t("fp.otherCode")}</option></select>
              <input name="phone" type="tel" autocomplete="tel-national" value="${value("phone")}" aria-label="${t("fp.phone")}" aria-describedby="fpPhoneError" required>
              <label class="fp-other-dial" hidden>${t("fp.enterCode")} <input name="otherDial" type="tel" inputmode="numeric" maxlength="4" placeholder="+…" value="${value("otherDial")}"></label>
            </div>
            <p class="fp-phone-error" id="fpPhoneError" role="status" hidden></p>
          </fieldset>
          <label class="fp-contact-email">${t("fp.email")} <input name="email" type="email" autocomplete="email" maxlength="254" value="${value("email")}" required></label>
        </div>
      </fieldset>
      <div class="fp-navigation">
        <button type="submit" class="btn btn-cta">${t("fp.next")}${H.svg("arrow")}</button>
      </div>
      </div>
      <div class="fp-step-panel" data-step="2">
      <fieldset class="fp-section">
        <legend>${t("fp.visit")}</legend>
        <div class="fp-fields fp-visit-fields">
          <label>${t("fp.days")}
            <select name="day">${dayOptions(expo, values.day)}</select>
          </label>
          <label>${t("fp.quantity")}
            <select name="quantity"><option value="1">1</option><option value="2"${values.quantity === "2" ? " selected" : ""}>2</option></select>
          </label>
          <label class="fp-second" hidden>${t("fp.secondName")} <input name="secondName" type="text" maxlength="120" value="${value("secondName")}"></label>
        </div>
        <fieldset class="fp-interests" aria-describedby="fpBranchHint">
          <legend>${t("fp.branches")} <span class="fp-optional">${t("fp.optional")}</span></legend>
          <p id="fpBranchHint">${t("fp.branchHint")}</p>
          <div class="fp-branch-list" id="fpBranches"${values.branchesExpanded ? " data-expanded" : ""}>
            ${branches.map((item) => {
              const selected = values.branches?.includes(item.id);
              return `<label class="fp-branch">
                <input name="branches" type="checkbox" value="${H.esc(item.id)}" aria-label="${label(item)}"${selected ? " checked" : ""}>
                <span class="fp-branch-plus" aria-hidden="true">${H.svg("plus")}</span><span class="fp-branch-check" aria-hidden="true">${H.svg("check")}</span><span>${label(item.short || item)}</span>
              </label>`;
            }).join("")}
          </div>
          <div class="fp-branch-actions">
            <button class="fp-branches-toggle" type="button" data-fp-branches aria-controls="fpBranches" aria-expanded="${Boolean(values.branchesExpanded)}">${t(values.branchesExpanded ? "fp.lessBranches" : "fp.moreBranches")} ${H.svg("chev")}</button>
            <span role="status" class="fp-branch-count" data-fp-branch-count></span>
          </div>
        </fieldset>
        <fieldset class="fp-other-fields">
          <legend>${t("fp.extra")} <span class="fp-optional">${t("fp.optional")}</span></legend>
          <div class="fp-fields fp-about-fields">
            <label>${t("fp.age")} <select name="age">${optionList(AGE_GAPS, values.age)}</select></label>
            <label>${t("fp.gender")} <select name="gender">${optionList(GENDERS, values.gender)}</select></label>
            <label class="fp-source">${t("fp.sources")} <select name="source">${optionList(SOURCES, values.source)}</select></label>
          </div>
          <div class="fp-fields fp-company-fields" data-pro hidden>
            <label>${t("fp.company")} <input name="company" type="text" autocomplete="organization" maxlength="140" value="${value("company")}"></label>
            <label>${t("fp.companyCategory")} <select name="companyCategory">${optionList(COMPANY_CATEGORIES, values.companyCategory)}</select></label>
            <label>${t("fp.website")} <input name="website" type="url" autocomplete="url" maxlength="240" value="${value("website")}"></label>
          </div>
        </fieldset>
        <div class="fp-approval">
          <div class="fp-approval-row">
            <input id="fpTerms" name="terms" type="checkbox" required${values.terms ? " checked" : ""}>
            <div>
              <label for="fpTerms">${t("fp.accept")}</label>
              <div class="fp-policy">
                ${policies.map(([id, key]) => `<button type="button" data-fp-policy aria-haspopup="dialog" aria-controls="fp-policy-${id}">${t(key)}</button>`).join("")}
              </div>
              <small class="fp-channel" data-fp-channel role="status"></small>
            </div>
          </div>
        </div>
        <div class="fp-submit">
          <div class="fp-navigation">
            <button type="button" class="btn btn-sec" data-fp-back>${t("fp.back")}</button>
            <button type="submit" class="btn btn-cta">${t("fp.submit")}${H.svg("arrow")}</button>
          </div>
          <p class="demo-note">${t("fp.sample")}</p>
        </div>
      </fieldset>
      </div>
      ${policyDialogs()}
    </form>`;
    syncFields();
    updateBranchCount();
    updateDeliveryBadge();
    setStep(currentStep);
    renderExpoSummary(expo);
  }

  function syncFields() {
    const professional = stage.querySelector('[name="type"]:checked')?.value === "pro";
    for (const element of stage.querySelectorAll("[data-pro]")) {
      element.hidden = !professional;
      for (const input of element.querySelectorAll("input,select")) input.disabled = !professional;
    }
    const second = field("quantity").value === "2";
    field("secondName").closest("label").hidden = !second;
    field("secondName").required = second;
    field("secondName").disabled = !second;
    const other = field("dial").value === "other";
    field("otherDial").closest("label").hidden = !other;
    field("otherDial").disabled = !other;
  }

  function setStep(step, focus = false) {
    currentStep = step;
    const form = stage.querySelector("#fpForm");
    form.dataset.step = String(step);
    for (const panel of form.querySelectorAll(".fp-step-panel")) {
      panel.hidden = Number(panel.dataset.step) !== step;
    }
    const heading = form.querySelector("[data-fp-progress]");
    heading.firstElementChild.textContent = H.t(step === 1 ? "fp.stepFirst" : "fp.stepLast");
    heading.lastElementChild.textContent = `${step}/2`;
    if (focus) {
      heading.focus({ preventScroll: true });
      stage.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }

  function updateBranchCount() {
    const count = stage.querySelectorAll('[name="branches"]:checked').length;
    stage.querySelector("[data-fp-branch-count]").textContent = count ? H.t("fp.branchCount").replace("{count}", count) : "";
  }

  function splitPhone() {
    const phone = field("phone");
    const match = phone.value.trim().match(/^(\+|00)([0-9 ()\-.]+)$/);
    if (!match) return;
    const digits = "+" + match[2].replace(/\D/g, "");
    const dial = knownCodes.find((code) => digits.startsWith(code));
    const enteredCode = match[2].match(/^(\d{1,3})\s+\d/)?.[1];
    if (!dial && !enteredCode) return;
    const national = digits.slice(dial?.length ?? enteredCode.length + 1);
    if (national.length < 6) return;
    dialEdited = true;
    field("dial").value = dial || "other";
    if (!dial) field("otherDial").value = "+" + enteredCode;
    field("dial").dispatchEvent(new Event("change", { bubbles: true }));
    phone.value = national;
  }

  function checkPhone() {
    const number = field("phone").value.trim();
    const dial = field("dial").value === "other"
      ? "+" + field("otherDial").value.replace(/\D/g, "") : field("dial").value;
    const national = number.replace(/\D/g, "").replace(dial === "+44" || dial === "+90" ? /^0/ : /^$/, "");
    return /^\+[1-9]\d{0,2}$/.test(dial) && /^[\d() .-]+$/.test(number)
      && national.length >= 6 && dial.length - 1 + national.length <= 15;
  }

  function updateExpo() {
    const expo = H.data.EV[checkedValue("expo")];
    const day = field("day");
    day.innerHTML = dayOptions(expo, day.value);
    if (!dialEdited && !field("phone").value.trim()) {
      field("dial").value = expo.id === "dus" ? "+49" : "+44";
      field("dial").dispatchEvent(new Event("change", { bubbles: true }));
    }
    deliveryPreference = [];
    updateDeliveryBadge();
    renderExpoSummary(expo);
  }

  function openPolicy(opener) {
    const dialog = document.getElementById(opener.getAttribute("aria-controls"));
    if (dialog.id === "fp-policy-delivery") {
      for (const option of dialog.querySelectorAll('[name="delivery"]')) {
        option.checked = !deliveryPreference.length || deliveryPreference.includes(option.value);
      }
      updateDeliveryContact(dialog);
    }
    dialog.showModal();
  }

  function updateDeliveryContact(dialog) {
    const contact = dialog.querySelector("[data-fp-delivery-contact]");
    const channels = selectedDeliveryChannels(dialog);
    contact.hidden = channels.every(channel => channel === "email");
    const hasPhone = checkPhone();
    contact.querySelector("[data-fp-delivery-needs-phone]").hidden = hasPhone;
    contact.querySelector("[data-fp-phone-edit]").textContent = H.t(hasPhone ? "fp.editPhone" : "fp.addPhone");
    dialog.querySelector("#fpDeliverySummary").textContent = channels.length
      ? H.t("fp.deliverySelected").replace("{channels}", formatDeliveryChannels(channels)) : H.t("fp.deliveryRequired");
    dialog.querySelector("[data-fp-delivery-apply]").disabled = channels.length === 0;
  }

  function selectedDeliveryChannels(dialog) {
    return Array.from(dialog.querySelectorAll('[name="delivery"]:checked'), option => option.value);
  }

  function formatDeliveryChannels(channels) {
    return new Intl.ListFormat(H.lang).format(channels.map(channel => H.t(deliveryChannels[channel])));
  }

  function applyDelivery(dialog) {
    const channels = selectedDeliveryChannels(dialog);
    if (!channels.length) return;
    if (channels.some(channel => channel !== "email") && !checkPhone()) {
      dialog.querySelector("[data-fp-phone-edit]").focus();
      return;
    }
    deliveryPreference = channels;
    updateDeliveryBadge();
    dialog.close();
  }

  function updateDeliveryBadge() {
    const badge = stage.querySelector("[data-fp-channel]");
    badge.classList.toggle("is-confirmed", deliveryPreference.length > 0);
    badge.textContent = deliveryPreference.length ? formatDeliveryChannels(deliveryPreference) : H.t("fp.deliveryRequired");
  }

  function qrCode(expo, index) {
    return `ALZ-${expo === "dus" ? "DUS-" : ""}PREVIEW-${index + 1}`;
  }

  function qr(name, modules) {
    const path = modules.map((row, y) =>
      Array.from(row, (bit, x) => bit === "1" ? `M${x + 4},${y + 4}h1v1h-1z` : "").join("")
    ).join("");
    return `<svg viewBox="0 0 29 29" shape-rendering="crispEdges" role="img" aria-label="QR: ${H.esc(name)}"><rect width="29" height="29" fill="white"/><path d="${path}" fill="#0a1636"/></svg>`;
  }

  function renderReceipt() {
    const expo = H.data.EV[receipt.expo];
    const title = H.L(expo.edition);
    const hours = expo.id === "london" ? ` · ${H.data.LONDON_VISIT_HOURS}` : "";
    const type = t(receipt.type === "pro" ? "fp.tPro" : "fp.tGeneral");
    renderExpoSummary(expo);
    stage.innerHTML = `<div class="fp-result">
      <div class="fp-stage-head"><h3 id="fpResultTitle" tabindex="-1">${t("fp.result")}</h3><p role="status">${t("fp.resultNote")}</p></div>
      ${receipt.names.map((name, index) => `<article class="fp-pass">
        <div><span class="fp-pass-demo">DEMO</span><h4>${H.esc(name)}</h4><p class="fp-pass-venue">${H.esc(title)}</p>
          <p class="fp-pass-venue">${type} · ${H.esc(visitDay(expo, receipt.day))}</p>
          <p class="fp-pass-venue">${label(expo.dates)}</p>
          <p class="fp-pass-venue">${H.esc(expo.venue + hours)}</p>
        </div><div class="fp-qr-box">${qr(name, previewMatrices[expo.id][index])}<span class="fp-qr-code">${qrCode(expo.id, index)}</span></div>
      </article>`).join("")}
      <div class="fp-done-actions">
        <button class="btn btn-cta" type="button" data-fp-pdf>${t("fp.dlPdf")}</button>
        <button class="btn btn-sec" type="button" data-ics="${expo.id}" data-visit-day="${receipt.day}">${t("tk.cal")}</button>
        <button class="btn btn-sec" type="button" disabled>Apple Wallet</button>
        <button class="btn btn-sec" type="button" disabled>Google Wallet</button>
        <button class="btn btn-link" type="button" data-fp-reset>${t("fp.reset")}</button>
      </div>
      <p class="demo-note" id="fpResultNote">${t("fp.walletNote")}</p>
    </div>`;
  }

  function downloadPdf() {
    const expo = H.data.EV[receipt.expo];
    const hours = expo.id === "london" ? ` · ${H.data.LONDON_VISIT_HOURS}` : "";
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
        H.L(expo.edition),
        H.t(receipt.type === "pro" ? "fp.tPro" : "fp.tGeneral"),
        visitDay(expo, receipt.day),
        H.L(expo.dates),
        expo.venue + hours,
        qrCode(expo.id, index)
      ].forEach((line, row) => ctx.fillText(line, 130, y + 134 + row * 34, 610));
      ctx.fillRect(758, y + 44, 290, 290);
      ctx.fillStyle = "#101f42";
      previewMatrices[expo.id][index].forEach((row, i) => {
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
      link.download = `alz-${expo.id === "dus" ? "duesseldorf" : "london"}-bilet-onizleme.pdf`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
    }, "image/jpeg", 0.92);
  }

  stage.addEventListener("change", (event) => {
    if (event.target.name === "expo") updateExpo();
    if (event.target.name === "branches") updateBranchCount();
    if (event.target.name === "phone") splitPhone();
    if (["type", "quantity", "dial"].includes(event.target.name)) syncFields();
    if (event.target.name === "delivery") updateDeliveryContact(event.target.closest("dialog"));
  });
  stage.addEventListener("input", (event) => {
    if (event.target.name === "phone") splitPhone();
    if (event.target.name === "dial") dialEdited = true;
    if (["phone", "dial", "otherDial"].includes(event.target.name)) {
      stage.querySelector("#fpPhoneError").hidden = true;
      field("phone").removeAttribute("aria-invalid");
      deliveryPreference = deliveryPreference.filter(channel => channel === "email");
      updateDeliveryBadge();
    }
    if (event.target.name === "email") {
      deliveryPreference = deliveryPreference.filter(channel => channel !== "email");
      updateDeliveryBadge();
    }
  });
  stage.addEventListener("submit", (event) => {
    event.preventDefault();
    if (stage.querySelector(".fp-policy-dialog[open]")) return;
    for (const name of currentStep === 1 ? ["firstName", "lastName"] : ["secondName"]) {
      const input = field(name);
      if (!input.disabled) input.value = input.value.trim();
    }
    if (currentStep === 1) field("phone").value = field("phone").value.trim();
    const inputs = event.target.querySelectorAll(".fp-step-panel:not([hidden]) :is(input, select)");
    const invalid = Array.from(inputs).find((input) => input.willValidate && !input.validity.valid);
    if (invalid && invalid.name !== "phone") {
      invalid.reportValidity();
      return;
    }
    if (currentStep === 1) {
      splitPhone();
      const phone = field("phone");
      if (!checkPhone()) {
        const error = stage.querySelector("#fpPhoneError");
        error.textContent = H.t(phone.value ? "fp.phoneError" : "fp.phoneRequired");
        error.hidden = false;
        phone.setAttribute("aria-invalid", "true");
        phone.focus();
        return;
      }
      setStep(2, true);
      return;
    }
    if (!deliveryPreference.length) {
      const opener = stage.querySelector('[aria-controls="fp-policy-delivery"]');
      opener.focus();
      openPolicy(opener);
      return;
    }
    const values = capture();
    const names = [`${values.firstName} ${values.lastName}`];
    if (values.quantity === "2") names.push(values.secondName);
    receipt = {
      names, type: values.type, expo: values.expo, day: values.day,
      preferences: {
        branches: values.branches, age: values.age, gender: values.gender, source: values.source,
        company: values.company, companyCategory: values.companyCategory, website: values.website, delivery: values.delivery,
      },
    };
    renderReceipt();
    stage.querySelector("#fpResultTitle").focus();
  });
  stage.addEventListener("click", (event) => {
    const opener = event.target.closest("[data-fp-policy]");
    if (opener) openPolicy(opener);
    const dialog = event.target.closest(".fp-policy-dialog");
    if (event.target.closest("[data-fp-delivery-apply]")) applyDelivery(dialog);
    if (event.target.closest("[data-fp-phone-edit]")) {
      dialog.close();
      setStep(1, true);
      field("phone").focus();
    }
    if (dialog && (event.target === dialog || event.target.closest("[data-fp-policy-close]"))) dialog.close();
    if (event.target.closest("[data-fp-back]")) setStep(1, true);
    const branchToggle = event.target.closest("[data-fp-branches]");
    if (branchToggle) {
      const expanded = branchToggle.getAttribute("aria-expanded") !== "true";
      branchToggle.setAttribute("aria-expanded", String(expanded));
      branchToggle.innerHTML = `${t(expanded ? "fp.lessBranches" : "fp.moreBranches")} ${H.svg("chev")}`;
      stage.querySelector("#fpBranches").toggleAttribute("data-expanded", expanded);
    }
    if (event.target.closest("[data-fp-pdf]")) downloadPdf();
    if (!event.target.closest("[data-fp-reset]")) return;
    receipt = null;
    currentStep = 1;
    deliveryPreference = [];
    dialEdited = false;
    if (demo) {
      params.delete("demo");
      const query = params.toString();
      history.replaceState(null, "", location.pathname + (query ? "?" + query : "") + location.hash);
    }
    renderForm();
    field("firstName").focus();
  });
  H.onLang(() => receipt ? renderReceipt() : renderForm(capture()));
  if (receipt) renderReceipt();
  else renderForm();
})();
