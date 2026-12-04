/* Free pass registration connected to POST /v1/register (London & Düsseldorf · T08). */
(() => {
  "use strict";

  const H = window.HTE;
  const API = window.HTE_API;
  const stage = document.querySelector("#fpStage");
  if (!H || !API || !stage) return;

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
      "fp.deliveryInfo": "Choose how you want ALZ to send your pass and expo reminders.",
      "fp.deliveryNote": "Delivery preference",
      "fp.deliveryEmail": "Email", "fp.deliverySms": "SMS", "fp.deliveryWhatsapp": "WhatsApp",
      "fp.deliveryRequired": "Choose at least one delivery channel.",
      "fp.deliverySelected": "Send my pass and expo reminders via {channels}.",
      "fp.deliveryNeedsPhone": "Add a mobile number to use SMS or WhatsApp.",
      "fp.addPhone": "Add phone number", "fp.editPhone": "Edit phone number",
      "fp.accept": "I accept the ticket terms.",
      "fp.marketingConsent": "I would like to receive updates about future ALZ expos (optional).",
      "fp.policy": "Privacy", "fp.terms": "Ticket terms",
      "fp.termsEntry": "Entry is free. Your pass is for the expo and visit days you select. Have your QR pass ready at the entrance.",
      "fp.termsTickets": "You can register up to two attendees. Use the name of each person attending. Contact ALZ if your registration details need to change.",
      "fp.termsMeetings": "A Professionals pass gives you expo entry. Scheduled business meetings require separate organiser approval. Arrange consultations directly with the exhibitor.",
      "fp.termsUpdates": "Check the current expo details before travelling. If the date or venue changes, refer to the organiser’s updates. Your statutory rights continue to apply.",
      "fp.privacyAbout": "This notice covers the online free-pass form. We collect your name, email address, mobile number and visit details to issue your pass.",
      "fp.privacyInfo": "Your registration is submitted securely to ALZ International and your pass is delivered via your chosen channels.",
      "fp.privacyOptional": "Optional details such as age range, gender and treatment interests are used only for anonymous event planning statistics.",
      "fp.privacyContact": "For privacy enquiries or requests to access, correct or delete personal data, contact ALZ Grup Uluslararası Fuar Kongre ve Danışmanlık A.Ş.",
      "fp.closeDialog": "Close", "fp.applyDelivery": "Confirm delivery",
      "fp.submit": "Complete registration",
      "fp.submitting": "Submitting…",
      "fp.result": "Registration received",
      "fp.resultNoteLondon": "Check your email — your free QR pass is on its way.",
      "fp.resultNoteDus": "Check your email — your confirmation is on its way, and your entry pass will be sent ahead of the expo.",
      "fp.repeatNotice": "If you have already registered for this expo, your existing registration will be resent to your email; for changes, please contact contact@healthtourismexpos.com.",
      "fp.attendeeLbl": "Registered attendee",
      "fp.secondLbl": "Second attendee",
      "fp.newRegistration": "Register another person",
      "fp.errRequired": "This field is required.",
      "fp.errInvalidValue": "Please check this value.",
      "fp.errInvalidEmail": "Enter a valid email address.",
      "fp.errInvalidWebsite": "Enter a valid website starting with https:// or http://.",
      "fp.errEventUnavailable": "Online registration is not currently available for this expo.",
      "fp.errTerms": "Please accept the ticket terms to continue.",
      "fp.errTurnstileRequired": "Please complete the security check before submitting.",
      "fp.errTurnstileFailed": "Security verification expired or failed. Please complete the check and try again.",
      "fp.errTurnstileConfig": "We could not open the security check. For help with registration, email contact@healthtourismexpos.com.",
      "fp.errRateLimited": "Too many attempts in a short time. Please wait a minute and try again.",
      "fp.errConflict": "Your form details changed since the previous attempt. Please review and click submit again.",
      "fp.errServer": "We could not submit your registration right now. Your details are still filled in above — please try again, or contact contact@healthtourismexpos.com if the problem continues.",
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
      "fp.deliveryInfo": "Biletinizin ve fuar hatırlatmalarının ALZ tarafından hangi kanallarla gönderilmesini istediğinizi seçin.",
      "fp.deliveryNote": "Gönderim tercihi",
      "fp.deliveryEmail": "E-posta", "fp.deliverySms": "SMS", "fp.deliveryWhatsapp": "WhatsApp",
      "fp.deliveryRequired": "En az bir gönderim kanalı seçin.",
      "fp.deliverySelected": "Biletimin ve fuar hatırlatmalarının {channels} üzerinden gönderilmesini istiyorum.",
      "fp.deliveryNeedsPhone": "SMS veya WhatsApp için cep telefonu numaranızı ekleyin.",
      "fp.addPhone": "Telefon ekle", "fp.editPhone": "Telefonu düzenle",
      "fp.accept": "Bilet koşullarını kabul ediyorum.",
      "fp.marketingConsent": "Gelecek ALZ fuarları hakkında duyuru ve haber almak istiyorum (isteğe bağlı).",
      "fp.policy": "Gizlilik", "fp.terms": "Bilet koşulları",
      "fp.termsEntry": "Giriş ücretsizdir. Biletiniz seçtiğiniz fuar ve ziyaret günleri için geçerlidir. Girişte QR biletinizi hazır bulundurun.",
      "fp.termsTickets": "En fazla iki kişi için kayıt yapabilirsiniz. Katılacak kişilerin ad ve soyadlarını girin. Kayıt bilgileriniz değişirse ALZ ile iletişime geçin.",
      "fp.termsMeetings": "Profesyonel bileti fuara giriş sağlar. Planlı iş görüşmeleri ayrıca organizatör onayı gerektirir. Randevularınızı doğrudan ilgili kurumla planlayın.",
      "fp.termsUpdates": "Yola çıkmadan önce fuarın güncel bilgilerini kontrol edin. Tarih veya yer değişirse organizatörün duyurularını takip edin. Yasal haklarınız saklıdır.",
      "fp.privacyAbout": "Bu bildirim çevrimiçi ücretsiz bilet formunu kapsar. Biletinizi oluşturmak için ad, soyad, e-posta, cep telefonu ve ziyaret bilgileriniz alınır.",
      "fp.privacyInfo": "Kaydınız ALZ International’a güvenli biçimde iletilir ve biletiniz seçtiğiniz kanallardan gönderilir.",
      "fp.privacyOptional": "Yaş aralığı, cinsiyet ve tedavi ilgi alanları yalnızca anonim fuar planlama istatistikleri için kullanılır.",
      "fp.privacyContact": "Gizlilikle ilgili sorularınız veya kişisel verilerinize erişim, düzeltme ya da silme talepleriniz için ALZ Grup Uluslararası Fuar Kongre ve Danışmanlık A.Ş. ile iletişime geçebilirsiniz.",
      "fp.closeDialog": "Kapat", "fp.applyDelivery": "Gönderimi onayla",
      "fp.submit": "Kaydı tamamla",
      "fp.submitting": "Gönderiliyor…",
      "fp.result": "Kaydınız alındı",
      "fp.resultNoteLondon": "E-posta adresinizi kontrol edin; ücretsiz QR biletiniz gönderiliyor.",
      "fp.resultNoteDus": "E-posta adresinizi kontrol edin; kayıt onayınız gönderiliyor, giriş biletiniz fuardan önce iletilecektir.",
      "fp.repeatNotice": "Bu fuara daha önce kaydolduysanız mevcut kaydınız e-postanıza yeniden gönderilir; değişiklik için contact@healthtourismexpos.com.",
      "fp.attendeeLbl": "Kayıtlı ziyaretçi",
      "fp.secondLbl": "İkinci ziyaretçi",
      "fp.newRegistration": "Yeni kayıt oluştur",
      "fp.errRequired": "Bu alan zorunludur.",
      "fp.errInvalidValue": "Lütfen bu alanı kontrol edin.",
      "fp.errInvalidEmail": "Geçerli bir e-posta adresi girin.",
      "fp.errInvalidWebsite": "https:// veya http:// ile başlayan geçerli bir web adresi girin.",
      "fp.errEventUnavailable": "Bu fuar için çevrimiçi kayıt şu anda açık değil.",
      "fp.errTerms": "Devam etmek için bilet koşullarını kabul edin.",
      "fp.errTurnstileRequired": "Göndermeden önce güvenlik doğrulamasını tamamlayın.",
      "fp.errTurnstileFailed": "Güvenlik doğrulaması başarısız oldu veya süresi doldu. Lütfen doğrulamayı tamamlayıp yeniden deneyin.",
      "fp.errTurnstileConfig": "Güvenlik doğrulaması açılamadı. Kayıt desteği için contact@healthtourismexpos.com adresine yazabilirsiniz.",
      "fp.errRateLimited": "Kısa sürede çok fazla deneme yapıldı. Lütfen bir dakika bekleyip yeniden deneyin.",
      "fp.errConflict": "Önceki denemeden sonra form bilgileri değişti. Lütfen kontrol edip yeniden gönderin.",
      "fp.errServer": "Kaydınız şu anda gönderilemedi. Girdiğiniz bilgiler yukarıda korunuyor — lütfen yeniden deneyin; sorun sürerse contact@healthtourismexpos.com adresinden bize ulaşın.",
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
    { id: "other", en: "Other", tr: "Diğer" },
  ];

  const AGE_GAPS = [
    { id: "Under 18", en: "Under 18", tr: "18 yaş altı" },
    { id: "18–25", en: "18–25", tr: "18–25" },
    { id: "26–35", en: "26–35", tr: "26–35" },
    { id: "36–45", en: "36–45", tr: "36–45" },
    { id: "46–60", en: "46–60", tr: "46–60" },
    { id: "60+", en: "60+", tr: "60+" },
    { id: "other", en: "Other", tr: "Diğer" },
  ];

  const GENDERS = [
    { id: "Female", en: "Female", tr: "Kadın" },
    { id: "Male", en: "Male", tr: "Erkek" },
    { id: "other", en: "Other", tr: "Diğer" },
    { id: "Prefer not to say", en: "Prefer not to say", tr: "Belirtmek istemiyorum" },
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
    { id: "other", en: "Other", tr: "Diğer" },
  ];

  const SOURCES = [
    { id: "social", en: "Instagram", tr: "Instagram" },
    { id: "search", en: "Google search", tr: "Google araması" },
    { id: "friend", en: "Friend or family", tr: "Arkadaş veya aile" },
    { id: "hospital", en: "A participating hospital or clinic", tr: "Katılımcı hastane veya klinik" },
    { id: "media", en: "TV, radio or press", tr: "TV, radyo veya basın" },
    { id: "past", en: "Previous ALZ expo", tr: "Önceki bir ALZ fuarı" },
    { id: "other", en: "Other", tr: "Diğer" },
  ];

  const phoneRegions = [
    ["GB", "+44"], ["TR", "+90"], ["DE", "+49"], ["NL", "+31"], ["IE", "+353"],
    ["FR", "+33"], ["BE", "+32"], ["CH", "+41"], ["US", "+1"], ["AE", "+971"],
    ["AT", "+43"], ["BG", "+359"], ["CZ", "+420"], ["DK", "+45"], ["ES", "+34"],
    ["FI", "+358"], ["GR", "+30"], ["IT", "+39"], ["NO", "+47"], ["PL", "+48"],
    ["PT", "+351"], ["RO", "+40"], ["SE", "+46"], ["UA", "+380"], ["AZ", "+994"],
    ["KZ", "+7"], ["SA", "+966"], ["AU", "+61"], ["IN", "+91"], ["PK", "+92"],
  ];
  const knownCodes = phoneRegions.map(([, code]) => code).sort((a, b) => b.length - a.length);
  const params = new URLSearchParams(location.search);
  const preferredType = params.get("type") === "professional" ? "pro" : "general";
  const expoIds = ["london", "dus"];
  const preferredExpo = expoIds.includes(params.get("expo")) ? params.get("expo") : "london";
  const branchHighlights = ["dental", "hair", "plastic", "eye", "ortho", "checkup", "derm", "ivf", "cardio", "rehab"];
  const defaultValues = { type: preferredType, expo: preferredExpo, dial: preferredExpo === "dus" ? "+49" : "+44", quantity: "1", day: "both" };

  let submittedSummary = null;
  let currentStep = 1;
  let deliveryPreference = [];
  let dialEdited = false;
  let submitting = false;
  let idempotencyKey = API.newIdempotencyKey();
  let turnstileCtrl = null;
  let turnstileConfigMissing = false;

  const t = (key) => H.esc(H.t(key));
  const label = (item) => H.esc(H.L(item));
  const field = (name) => stage.querySelector(`[name="${name}"]`);
  const checkedValue = (name) => stage.querySelector(`[name="${name}"]:checked`).value;
  const cityName = (expo) => H.L(H.data.CITIES[expo.city].name);
  const policies = [["terms", "fp.terms"], ["privacy", "fp.policy"], ["delivery", "fp.deliveryLink"]];
  const deliveryChannels = { email: "fp.deliveryEmail", sms: "fp.deliverySms", whatsapp: "fp.deliveryWhatsapp" };
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  function visitDay(expo, day) {
    if (day === "both") return H.t("fp.dboth");
    const date = day === "d2" ? expo.end : expo.start;
    return new Intl.DateTimeFormat(H.lang === "tr" ? "tr-TR" : "en-GB", {
      weekday: "long", day: "numeric", month: "short", timeZone: "UTC",
    }).format(new Date(date));
  }

  function dayOptions(expo, chosenDay) {
    return ["both", "d1", "d2"].map((day) =>
      `<option value="${day}"${day === chosenDay ? " selected" : ""}>${H.esc(visitDay(expo, day))}</option>`,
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
      `<option value="${H.esc(item.id)}"${selected === item.id ? " selected" : ""}>${label(item)}</option>`,
    ).join("")}`;
  }

  function capture() {
    const form = stage.querySelector("form");
    if (!form) return defaultValues;
    const data = new FormData(form);
    const values = Object.fromEntries(data);
    values.delivery = deliveryPreference;
    values.branches = data.getAll("branches");
    values.terms = Boolean(form.querySelector('[name="terms"]')?.checked);
    values.marketing = Boolean(form.querySelector('[name="marketing"]')?.checked);
    values.branchesExpanded = form.querySelector("[data-fp-branches]").getAttribute("aria-expanded") === "true";
    return values;
  }

  function clearErrors() {
    stage.querySelectorAll("[data-fp-err]").forEach((el) => {
      el.hidden = true;
      el.textContent = "";
    });
    stage.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute("aria-invalid"));
    const phoneErr = stage.querySelector("#fpPhoneError");
    if (phoneErr) {
      phoneErr.hidden = true;
      phoneErr.textContent = "";
    }
    const alertBox = stage.querySelector("#fpFormAlert");
    if (alertBox) {
      alertBox.hidden = true;
      alertBox.innerHTML = "";
    }
  }

  function setFieldError(name, dictKey) {
    if (name === "phone") {
      const phoneErr = stage.querySelector("#fpPhoneError");
      const phoneInput = field("phone");
      if (phoneErr) {
        phoneErr.textContent = H.t(dictKey);
        phoneErr.hidden = false;
      }
      if (phoneInput) phoneInput.setAttribute("aria-invalid", "true");
      return;
    }
    const errEl = stage.querySelector(`[data-fp-err="${name}"]`);
    if (errEl) {
      errEl.textContent = H.t(dictKey);
      errEl.hidden = false;
    }
    const input = field(name);
    if (input) input.setAttribute("aria-invalid", "true");
  }

  function showFormAlert(dictKey) {
    const alertBox = stage.querySelector("#fpFormAlert");
    if (!alertBox) return;
    const escaped = H.esc(H.t(dictKey)).replace(
      "contact@healthtourismexpos.com",
      '<a href="mailto:contact@healthtourismexpos.com">contact@healthtourismexpos.com</a>',
    );
    alertBox.innerHTML = escaped;
    alertBox.hidden = false;
  }

  function setSubmitting(busy) {
    submitting = busy;
    const btn = stage.querySelector("#fpSubmitBtn");
    if (!btn) return;
    btn.disabled = busy;
    btn.setAttribute("aria-busy", String(busy));
    btn.innerHTML = busy
      ? `<span>${t("fp.submitting")}</span>`
      : `<span>${t("fp.submit")}</span>${H.svg("arrow")}`;
  }

  function unmountTurnstile() {
    if (turnstileCtrl) {
      turnstileCtrl.remove();
      turnstileCtrl = null;
    }
  }

  function mountRegisterTurnstile() {
    unmountTurnstile();
    const slot = stage.querySelector("#fpTurnstile");
    if (!slot) return;
    turnstileConfigMissing = false;
    turnstileCtrl = API.mountTurnstile(slot, {
      action: "register",
      language: H.lang,
      onToken() {
        const err = stage.querySelector('[data-fp-err="turnstile"]');
        if (err) {
          err.hidden = true;
          err.textContent = "";
        }
      },
      onExpired() {
        setFieldError("turnstile", "fp.errTurnstileFailed");
      },
      onError(reason) {
        if (reason === "config_missing") {
          turnstileConfigMissing = true;
          setFieldError("turnstile", "fp.errTurnstileConfig");
        } else {
          setFieldError("turnstile", "fp.errTurnstileFailed");
        }
      },
    });
  }

  function policyDialogs() {
    const content = {
      terms: `<p>${t("fp.termsEntry")}</p><p>${t("fp.termsTickets")}</p><p>${t("fp.termsMeetings")}</p><p>${t("fp.termsUpdates")}</p>`,
      privacy: `<p>${t("fp.privacyAbout")}</p><p>${t("fp.privacyInfo")}</p><p>${t("fp.privacyOptional")}</p>
        <p>${t("fp.privacyContact")} <a href="mailto:contact@healthtourismexpos.com">contact@healthtourismexpos.com</a></p>`,
      delivery: `<p>${t("fp.deliveryInfo")}</p>
        <fieldset class="fp-delivery">
          <legend class="sr">${t("fp.deliveryNote")}</legend>
          ${Object.entries(deliveryChannels).map(([id, key]) => `<label><input type="checkbox" name="delivery" value="${id}"> ${t(key)}</label>`).join("")}
        </fieldset>
        <p class="fp-delivery-summary" id="fpDeliverySummary" role="status"></p>
        <div class="fp-delivery-contact" data-fp-delivery-contact hidden>
          <p data-fp-delivery-needs-phone>${t("fp.deliveryNeedsPhone")}</p>
          <div class="fp-policy"><button type="button" data-fp-phone-edit></button></div>
        </div>`,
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
    unmountTurnstile();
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
        <p class="fp-field-error" data-fp-err="expo" role="status" hidden></p>
      </fieldset>
      <fieldset class="fp-section">
        <legend>${t("fp.details")}</legend>
        <div class="fp-types" role="group" aria-label="${t("fp.details")}">${type("general", "fp.tGeneral", "fp.visitorNote")}${type("pro", "fp.tPro", "fp.proNote")}</div>
        <div class="fp-fields fp-contact-fields">
          <label>${t("fp.firstName")} <input name="firstName" type="text" autocomplete="given-name" maxlength="100" value="${value("firstName")}" required><span class="fp-field-error" data-fp-err="firstName" role="status" hidden></span></label>
          <label>${t("fp.lastName")} <input name="lastName" type="text" autocomplete="family-name" maxlength="100" value="${value("lastName")}" required><span class="fp-field-error" data-fp-err="lastName" role="status" hidden></span></label>
          <fieldset class="fp-phone">
            <legend>${t("fp.phone")}</legend>
            <div class="fp-phone-row">
              <select name="dial" aria-label="${t("fp.dialCode")}" autocomplete="tel-country-code">${phoneChoices}<option value="other" data-display-label="+…"${values.dial === "other" ? " selected" : ""}>${t("fp.otherCode")}</option></select>
              <input name="phone" type="tel" autocomplete="tel-national" value="${value("phone")}" aria-label="${t("fp.phone")}" aria-describedby="fpPhoneError" required>
              <label class="fp-other-dial" hidden>${t("fp.enterCode")} <input name="otherDial" type="tel" inputmode="numeric" maxlength="4" placeholder="+…" value="${value("otherDial")}"></label>
            </div>
            <p class="fp-phone-error" id="fpPhoneError" role="status" hidden></p>
          </fieldset>
          <label class="fp-contact-email">${t("fp.email")} <input name="email" type="email" autocomplete="email" maxlength="254" value="${value("email")}" required><span class="fp-field-error" data-fp-err="email" role="status" hidden></span></label>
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
          <label class="fp-second" hidden>${t("fp.secondName")} <input name="secondName" type="text" maxlength="200" value="${value("secondName")}"><span class="fp-field-error" data-fp-err="secondName" role="status" hidden></span></label>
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
            <label>${t("fp.company")} <input name="company" type="text" autocomplete="organization" maxlength="140" value="${value("company")}"><span class="fp-field-error" data-fp-err="company" role="status" hidden></span></label>
            <label>${t("fp.companyCategory")} <select name="companyCategory">${optionList(COMPANY_CATEGORIES, values.companyCategory)}</select></label>
            <label>${t("fp.website")} <input name="website" type="url" autocomplete="url" maxlength="240" value="${value("website")}"><span class="fp-field-error" data-fp-err="website" role="status" hidden></span></label>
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
              <p class="fp-field-error" data-fp-err="terms" role="status" hidden></p>
              <p class="fp-field-error" data-fp-err="delivery" role="status" hidden></p>
            </div>
          </div>
          <div class="fp-approval-row fp-marketing-row">
            <input id="fpMarketing" name="marketing" type="checkbox"${values.marketing ? " checked" : ""}>
            <label for="fpMarketing">${t("fp.marketingConsent")}</label>
          </div>
        </div>
        <div class="fp-hp" aria-hidden="true" style="position:absolute;left:-10000px;top:auto;width:1px;height:1px;overflow:hidden;">
          <label for="fpTrapRef">Reference code</label>
          <input id="fpTrapRef" name="hp" type="text" value="" tabindex="-1" autocomplete="off" data-lpignore="true" data-1p-ignore="true" aria-hidden="true">
        </div>
        <div class="fp-turnstile-wrap">
          <div id="fpTurnstile" class="fp-turnstile-slot" data-action="register"></div>
          <p class="fp-field-error" data-fp-err="turnstile" role="status" hidden></p>
        </div>
        <p class="fp-form-alert" id="fpFormAlert" role="alert" hidden></p>
        <div class="fp-submit">
          <div class="fp-navigation">
            <button type="button" class="btn btn-sec" data-fp-back>${t("fp.back")}</button>
            <button type="submit" id="fpSubmitBtn" class="btn btn-cta"><span>${t("fp.submit")}</span>${H.svg("arrow")}</button>
          </div>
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
    if (currentStep === 2) mountRegisterTurnstile();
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
    if (step === 2 && !turnstileCtrl) {
      mountRegisterTurnstile();
    }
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

  function resolvedDial(values) {
    return values.dial === "other"
      ? "+" + String(values.otherDial || "").replace(/\D/g, "")
      : values.dial;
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
    contact.hidden = channels.every((channel) => channel === "email");
    const hasPhone = checkPhone();
    contact.querySelector("[data-fp-delivery-needs-phone]").hidden = hasPhone;
    contact.querySelector("[data-fp-phone-edit]").textContent = H.t(hasPhone ? "fp.editPhone" : "fp.addPhone");
    dialog.querySelector("#fpDeliverySummary").textContent = channels.length
      ? H.t("fp.deliverySelected").replace("{channels}", formatDeliveryChannels(channels)) : H.t("fp.deliveryRequired");
    dialog.querySelector("[data-fp-delivery-apply]").disabled = channels.length === 0;
  }

  function selectedDeliveryChannels(dialog) {
    return Array.from(dialog.querySelectorAll('[name="delivery"]:checked'), (option) => option.value);
  }

  function formatDeliveryChannels(channels) {
    return new Intl.ListFormat(H.lang).format(channels.map((channel) => H.t(deliveryChannels[channel])));
  }

  function applyDelivery(dialog) {
    const channels = selectedDeliveryChannels(dialog);
    if (!channels.length) return;
    if (channels.some((channel) => channel !== "email") && !checkPhone()) {
      dialog.querySelector("[data-fp-phone-edit]").focus();
      return;
    }
    deliveryPreference = channels;
    updateDeliveryBadge();
    const err = stage.querySelector('[data-fp-err="delivery"]');
    if (err) {
      err.hidden = true;
      err.textContent = "";
    }
    dialog.close();
  }

  function updateDeliveryBadge() {
    const badge = stage.querySelector("[data-fp-channel]");
    badge.classList.toggle("is-confirmed", deliveryPreference.length > 0);
    badge.textContent = deliveryPreference.length ? formatDeliveryChannels(deliveryPreference) : H.t("fp.deliveryRequired");
  }

  function normalizeWebsite(raw) {
    const trimmed = String(raw || "").trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  }

  function buildRegisterPayload(values, turnstileToken) {
    const dial = resolvedDial(values);
    const payload = {
      event_slug: API.eventSlugs[values.expo] || "london-2027",
      ticket_type: values.type === "pro" ? "professional" : "general",
      visit_day: values.day === "d1" ? "day1" : values.day === "d2" ? "day2" : "both",
      first_name: String(values.firstName || "").trim(),
      last_name: String(values.lastName || "").trim(),
      email: String(values.email || "").trim(),
      phone: { dial, number: String(values.phone || "").trim() },
      delivery: deliveryPreference.slice(),
      branches: Array.isArray(values.branches) ? values.branches : [],
      consent: {
        terms: true,
        marketing: Boolean(values.marketing),
      },
      locale: H.lang === "tr" ? "tr" : "en",
      turnstile_token: turnstileToken,
      idempotency_key: idempotencyKey,
    };
    if (values.quantity === "2" && String(values.secondName || "").trim()) {
      payload.second_name = String(values.secondName).trim();
    }
    if (values.type === "pro") {
      if (String(values.company || "").trim()) payload.company = String(values.company).trim();
      if (String(values.companyCategory || "").trim()) payload.company_category = String(values.companyCategory).trim();
      const site = normalizeWebsite(values.website);
      if (site) payload.website = site;
    }
    if (String(values.source || "").trim()) payload.heard_from = String(values.source).trim();
    if (String(values.gender || "").trim()) payload.gender = String(values.gender).trim();
    if (String(values.age || "").trim()) payload.age_range = String(values.age).trim();
    if (String(values.hp || "").trim()) payload.hp = String(values.hp).slice(0, 200);
    return payload;
  }

  function mapApiError(err) {
    const f = err.field || "";
    const c = err.code || "";
    if (f === "first_name") return { local: "firstName", step: 1, key: c === "required" ? "fp.errRequired" : "fp.errInvalidValue" };
    if (f === "last_name") return { local: "lastName", step: 1, key: c === "required" ? "fp.errRequired" : "fp.errInvalidValue" };
    if (f === "email") return { local: "email", step: 1, key: c === "required" ? "fp.errRequired" : "fp.errInvalidEmail" };
    if (f === "phone" || f.startsWith("phone.")) return { local: "phone", step: 1, key: c === "required" ? "fp.phoneRequired" : "fp.phoneError" };
    if (f === "event_slug") return { local: "expo", step: 1, key: "fp.errEventUnavailable" };
    if (f === "second_name") return { local: "secondName", step: 2, key: c === "required" ? "fp.errRequired" : "fp.errInvalidValue" };
    if (f === "company") return { local: "company", step: 2, key: "fp.errInvalidValue" };
    if (f === "website") return { local: "website", step: 2, key: "fp.errInvalidWebsite" };
    if (f === "delivery") return { local: "delivery", step: 2, key: "fp.deliveryRequired" };
    if (f === "consent" || f === "consent.terms") return { local: "terms", step: 2, key: "fp.errTerms" };
    if (f === "turnstile_token") return { local: "turnstile", step: 2, key: "fp.errTurnstileRequired" };
    return null;
  }

  function renderSuccess() {
    unmountTurnstile();
    const s = submittedSummary;
    const expo = H.data.EV[s.expo];
    const title = H.L(expo.edition);
    const type = H.t(s.type === "pro" ? "fp.tPro" : "fp.tGeneral");
    const day = visitDay(expo, s.day);
    const noteKey = expo.id === "london" ? "fp.resultNoteLondon" : "fp.resultNoteDus";
    const repeatHtml = H.esc(H.t("fp.repeatNotice")).replace(
      "contact@healthtourismexpos.com",
      '<a href="mailto:contact@healthtourismexpos.com">contact@healthtourismexpos.com</a>',
    );
    renderExpoSummary(expo);
    stage.innerHTML = `<div class="fp-result">
      <div class="fp-stage-head">
        <h3 id="fpResultTitle" tabindex="-1">${t("fp.result")}</h3>
        <p>${t(noteKey)}</p>
      </div>
      <article class="fp-pass">
        <div>
          <h4>${H.esc(title)}</h4>
          <p class="fp-pass-venue">${label(expo.dates)} · ${H.esc(expo.venue)}</p>
          <p class="fp-pass-venue">${H.esc(type)} · ${H.esc(day)} · ${t("fp.quantity")}: ${H.esc(s.quantity)}</p>
          <p class="fp-pass-venue">${t("fp.attendeeLbl")}: ${H.esc(s.firstName)} ${H.esc(s.lastName)} (${H.esc(s.email)})</p>
          ${s.secondName ? `<p class="fp-pass-venue">${t("fp.secondLbl")}: ${H.esc(s.secondName)}</p>` : ""}
          <p class="fp-pass-venue">${t("fp.deliveryNote")}: ${H.esc(formatDeliveryChannels(s.delivery))}</p>
        </div>
      </article>
      <p class="fp-repeat-note" role="note">${repeatHtml}</p>
      <div class="fp-done-actions">
        <button class="btn btn-cta" type="button" data-ics="${H.esc(expo.id)}" data-visit-day="${H.esc(s.day)}">${H.svg("calPlus", "ico")}<span>${t("tk.cal")}</span></button>
        <button class="btn btn-sec" type="button" data-fp-new>${t("fp.newRegistration")}</button>
      </div>
    </div>`;
  }

  function validateStep1() {
    clearErrors();
    let firstInvalid = null;
    const firstEl = field("firstName");
    const lastEl = field("lastName");
    const emailEl = field("email");
    const phoneEl = field("phone");

    firstEl.value = firstEl.value.trim();
    lastEl.value = lastEl.value.trim();
    emailEl.value = emailEl.value.trim();
    phoneEl.value = phoneEl.value.trim();

    if (!firstEl.value) {
      setFieldError("firstName", "fp.errRequired");
      firstInvalid ||= firstEl;
    }
    if (!lastEl.value) {
      setFieldError("lastName", "fp.errRequired");
      firstInvalid ||= lastEl;
    }
    splitPhone();
    if (!checkPhone()) {
      setFieldError("phone", phoneEl.value ? "fp.phoneError" : "fp.phoneRequired");
      firstInvalid ||= phoneEl;
    }
    if (!emailEl.value) {
      setFieldError("email", "fp.errRequired");
      firstInvalid ||= emailEl;
    } else if (!emailOk(emailEl.value)) {
      setFieldError("email", "fp.errInvalidEmail");
      firstInvalid ||= emailEl;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  function validateStep2() {
    clearErrors();
    let firstInvalid = null;
    const secondEl = field("secondName");
    if (!secondEl.disabled) {
      secondEl.value = secondEl.value.trim();
      if (!secondEl.value) {
        setFieldError("secondName", "fp.errRequired");
        firstInvalid ||= secondEl;
      }
    }
    const siteEl = field("website");
    if (!siteEl.disabled && siteEl.value.trim()) {
      const normalized = normalizeWebsite(siteEl.value);
      try {
        const parsed = new URL(normalized);
        if (!/^https?:$/.test(parsed.protocol)) throw new Error("proto");
      } catch {
        setFieldError("website", "fp.errInvalidWebsite");
        firstInvalid ||= siteEl;
      }
    }
    const termsEl = field("terms");
    if (!termsEl.checked) {
      setFieldError("terms", "fp.errTerms");
      firstInvalid ||= termsEl;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    if (!deliveryPreference.length) {
      const opener = stage.querySelector('[aria-controls="fp-policy-delivery"]');
      opener.focus();
      openPolicy(opener);
      return false;
    }
    if (turnstileConfigMissing) {
      setFieldError("turnstile", "fp.errTurnstileConfig");
      return false;
    }
    const token = turnstileCtrl ? turnstileCtrl.getToken() : "";
    if (!token) {
      setFieldError("turnstile", "fp.errTurnstileRequired");
      return false;
    }
    return true;
  }

  async function submitToApi() {
    if (submitting) return;
    const values = capture();
    const token = turnstileCtrl ? turnstileCtrl.getToken() : "";
    const payload = buildRegisterPayload(values, token);

    setSubmitting(true);
    const res = await API.postJson("/v1/register", payload);
    setSubmitting(false);

    if (res.status === 202 && res.data && res.data.ok === true) {
      submittedSummary = {
        ...values,
        firstName: payload.first_name,
        lastName: payload.last_name,
        email: payload.email,
        secondName: payload.second_name || "",
        delivery: payload.delivery,
      };
      renderSuccess();
      stage.querySelector("#fpResultTitle")?.focus();
      return;
    }

    if (res.networkError || res.status >= 500) {
      showFormAlert("fp.errServer");
      return;
    }

    if (res.status === 400 && res.data && Array.isArray(res.data.errors)) {
      let targetStep = 2;
      let focusField = null;
      let mappedAny = false;
      for (const err of res.data.errors) {
        const m = mapApiError(err);
        if (!m) continue;
        mappedAny = true;
        setFieldError(m.local, m.key);
        if (m.step === 1) targetStep = 1;
        focusField ||= m.local;
      }
      if (!mappedAny) {
        showFormAlert("fp.errServer");
        return;
      }
      if (targetStep === 1) setStep(1, true);
      if (focusField) field(focusField)?.focus();
      return;
    }

    if (res.status === 403 || (res.data && res.data.code === "turnstile")) {
      setFieldError("turnstile", "fp.errTurnstileFailed");
      turnstileCtrl?.reset();
      return;
    }

    if (res.status === 409 || (res.data && res.data.code === "idempotency_conflict")) {
      idempotencyKey = API.newIdempotencyKey();
      showFormAlert("fp.errConflict");
      turnstileCtrl?.reset();
      return;
    }

    if (res.status === 429 || (res.data && res.data.code === "rate_limited")) {
      showFormAlert("fp.errRateLimited");
      return;
    }

    showFormAlert("fp.errServer");
  }

  stage.addEventListener("change", (event) => {
    if (event.target.name === "expo") updateExpo();
    if (event.target.name === "branches") updateBranchCount();
    if (event.target.name === "phone") splitPhone();
    if (["type", "quantity", "dial"].includes(event.target.name)) syncFields();
    if (event.target.name === "delivery") updateDeliveryContact(event.target.closest("dialog"));
    if (event.target.name === "terms") {
      event.target.removeAttribute("aria-invalid");
      const err = stage.querySelector('[data-fp-err="terms"]');
      if (err) err.hidden = true;
    }
  });

  stage.addEventListener("input", (event) => {
    const name = event.target.name;
    if (name === "phone") splitPhone();
    if (name === "dial") dialEdited = true;
    event.target.removeAttribute("aria-invalid");
    const errEl = stage.querySelector(`[data-fp-err="${name}"]`);
    if (errEl) {
      errEl.hidden = true;
      errEl.textContent = "";
    }
    if (["phone", "dial", "otherDial"].includes(name)) {
      const phoneErr = stage.querySelector("#fpPhoneError");
      if (phoneErr) phoneErr.hidden = true;
      field("phone")?.removeAttribute("aria-invalid");
      deliveryPreference = deliveryPreference.filter((channel) => channel === "email");
      updateDeliveryBadge();
    }
    if (name === "email") {
      deliveryPreference = deliveryPreference.filter((channel) => channel !== "email");
      updateDeliveryBadge();
    }
  });

  stage.addEventListener("submit", (event) => {
    event.preventDefault();
    if (stage.querySelector(".fp-policy-dialog[open]")) return;
    if (currentStep === 1) {
      if (validateStep1()) setStep(2, true);
      return;
    }
    if (!validateStep2()) return;
    void submitToApi();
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
    if (event.target.closest("[data-fp-new]")) {
      submittedSummary = null;
      deliveryPreference = [];
      currentStep = 1;
      idempotencyKey = API.newIdempotencyKey();
      renderForm(defaultValues);
      stage.querySelector("[data-fp-progress]")?.focus();
    }
  });

  H.onLang(() => (submittedSummary ? renderSuccess() : renderForm(capture())));
  renderForm();
})();
