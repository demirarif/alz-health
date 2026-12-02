/* visitors.html · Visitors page (Gemini · ALZ Revizyon 1 Ara 2026) */
(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s) => document.querySelector(s);

  H.addDict({
    en: {
      "visitors.docTitle": "Visitors · ALZ Health Tourism Expos",
      "visitors.breadcrumb": "Breadcrumb",
      "visitors.home": "Home",
      "visitors.crumb": "Visitors",
      "visitors.eyebrow": "For visitors",
      "visitors.title": "Meet international healthcare providers face to face in London",
      "visitors.lead": "Meet international hospitals, clinics and health centres under one roof at the QEII Centre across dentistry, aesthetic and plastic surgery, hair transplant, eye care, oncology, orthopaedics, obesity surgery, IVF, cardiology and more. Speak with specialists face to face, bring your medical reports if you wish and explore your options — entry is completely free.",
      "visitors.ctaPass": "Get your free pass",
      "visitors.ctaVisitorPass": "Get your free visitor pass",
      "visitors.factsAria": "Expo key details",
      "visitors.fDate": "5–6 February 2027",
      "visitors.fHours": "11:00–18:00 both days",
      "visitors.fVenue": "QEII Centre, Westminster",
      "visitors.fFree": "Free Visitor Pass",
      "visitors.whyEy": "Why attend",
      "visitors.whyT": "Clear answers before you travel for treatment",
      "visitors.whyL": "Instead of guessing from websites, meet international hospitals, clinics and health centres from Türkiye and around the world face to face across Friday and Saturday.",
      "visitors.doEy": "Your visit in London",
      "visitors.doT": "Explore healthcare options in London",
      "visitors.doL": "Meet representatives from healthcare providers from Türkiye and worldwide, learn about treatment options and compare proposals face to face.",
      "visitors.browseTreat": "Browse treatments",
      "visitors.browseExh": "See exhibitors",
      "visitors.imgAlt": "Visitors speaking with healthcare specialists at the London Health Tourism Expo",
      "visitors.capT": "30,000+ visitors welcomed",
      "visitors.capS": "8,000+ treatment agreements across 19 expos in Europe and Asia.",
      "visitors.progEy": "Programme",
      "visitors.progT": "Two full days at the QEII Centre",
      "visitors.progL": "All times are London local time. Visit the expo floor between 11:00 and 18:00 on either day with your free QR pass. B2B sessions are open to exhibitors with stands and invited professionals only.",
      "visitors.venueEy": "Venue & getting there",
      "visitors.venueT": "QEII Centre, Broad Sanctuary, Westminster",
      "visitors.venueL": "Right across from Westminster Abbey and Parliament Square, a 4-minute walk from St. James’s Park and a 5-minute walk from Westminster Underground station.",
      "visitors.venueAlt": "Health Tourism Expo flags outside Westminster Abbey next to the QEII Centre",
      "visitors.venueHours": "Friday 5 & Saturday 6 February 2027 · 11:00–18:00",
      "visitors.exploreLondon": "Explore London 2027",
      "visitors.faqEy": "Visitor FAQ",
      "visitors.faqT": "Common questions before you come",
      "visitors.faqL": "Still unsure about passes, medical reports or bringing family? Write to us on WhatsApp any time.",
      "visitors.allFaq": "All frequently asked questions",
      "visitors.ctaT": "Get your free pass in around 1 minute",
      "visitors.ctaL": "Instant QR pass for both expo days. Bring family members — each adult gets a free pass."
    },
    tr: {
      "visitors.docTitle": "Ziyaretçiler · ALZ Health Tourism Expos",
      "visitors.breadcrumb": "Sayfa yolu",
      "visitors.home": "Anasayfa",
      "visitors.crumb": "Ziyaretçiler",
      "visitors.eyebrow": "Ziyaretçiler için",
      "visitors.title": "Uluslararası sağlık kuruluşlarıyla Londra’da yüz yüze görüşün",
      "visitors.lead": "Ağız ve diş sağlığı, estetik ve plastik cerrahi, saç ekimi, göz hastalıkları, onkoloji, ortopedi, obezite cerrahisi, tüp bebek, kardiyoloji ve daha birçok branşta uluslararası sağlık kuruluşlarıyla QEII Centre’da tek çatı altında buluşun. Uzmanlarla yüz yüze görüşün, dilerseniz rapor ve tetkiklerinizi yanınızda getirin ve tedavi seçeneklerinizi değerlendirin. Fuara giriş tamamen ücretsizdir.",
      "visitors.ctaPass": "Ücretsiz biletinizi alın",
      "visitors.ctaVisitorPass": "Ücretsiz ziyaretçi biletinizi alın",
      "visitors.factsAria": "Fuar temel bilgileri",
      "visitors.fDate": "5–6 Şubat 2027",
      "visitors.fHours": "İki gün 11:00–18:00",
      "visitors.fVenue": "QEII Centre, Westminster",
      "visitors.fFree": "Ücretsiz Ziyaretçi Bileti",
      "visitors.whyEy": "Neden katılmalısınız",
      "visitors.whyT": "Tedavi için yola çıkmadan net yanıtlar alın",
      "visitors.whyL": "İnternetten tahmin yürütmek yerine, Türkiye’den ve dünyanın dört bir yanından uluslararası hastane, klinik ve sağlık merkezleriyle cuma ve cumartesi olmak üzere iki gün boyunca yüz yüze görüşün.",
      "visitors.doEy": "Londra ziyaretiniz",
      "visitors.doT": "Londra’da sağlık seçeneklerini keşfedin",
      "visitors.doL": "Türkiye’den ve uluslararası sağlık kuruluşlarından temsilcilerle tanışın, tedavi seçeneklerini öğrenin ve sunulan teklifleri yüz yüze karşılaştırın.",
      "visitors.browseTreat": "Tedavileri inceleyin",
      "visitors.browseExh": "Katılımcıları görün",
      "visitors.imgAlt": "Londra Sağlık Turizmi Fuarı’nda uzmanlarla görüşen ziyaretçiler",
      "visitors.capT": "30.000+ ziyaretçi",
      "visitors.capS": "Avrupa ve Asya’da düzenlenen 19 fuarda 8.000+ tedavi anlaşması.",
      "visitors.progEy": "Program",
      "visitors.progT": "QEII Centre’da iki tam gün",
      "visitors.progL": "Tüm saatler Londra yerel saatidir. Ücretsiz QR biletinizle her iki gün 11:00–18:00 arasında fuar alanını ziyaret edebilirsiniz. B2B oturumları yalnızca standlı katılımcılara ve davetli sektör profesyonellerine açıktır.",
      "visitors.venueEy": "Mekân ve ulaşım",
      "visitors.venueT": "QEII Centre, Broad Sanctuary, Westminster",
      "visitors.venueL": "Westminster Abbey ve Parliament Square’in hemen karşısında; St. James’s Park’a 4 dk, Westminster metro istasyonuna 5 dk yürüme mesafesinde.",
      "visitors.venueAlt": "QEII Centre yanındaki Westminster Abbey önünde Sağlık Turizmi Fuarı bayrakları",
      "visitors.venueHours": "5 Şubat Cuma & 6 Şubat Cumartesi 2027 · 11:00–18:00",
      "visitors.exploreLondon": "Londra 2027 detayları",
      "visitors.faqEy": "Ziyaretçi SSS",
      "visitors.faqT": "Gelmeden önce sık sorulanlar",
      "visitors.faqL": "Bilet, tıbbi raporlar veya ailenizle katılım hakkında sorunuz mu var? WhatsApp’tan dilediğiniz zaman yazın.",
      "visitors.allFaq": "Tüm sık sorulan sorular",
      "visitors.ctaT": "Ücretsiz biletinizi yaklaşık 1 dakikada alın",
      "visitors.ctaL": "İki gün geçerli anında QR bilet. Ailenizle gelebilirsiniz — her yetişkin ücretsiz bilet alabilir."
    }
  });

  const WHY = [
    { i: "users",
      t: { en: "Face-to-face consultations", tr: "Yüz yüze ön görüşme" },
      d: { en: "Speak directly with specialists and medical coordinators about your options — no intermediaries.", tr: "Aracı olmadan doğrudan uzmanlar ve sağlık kuruluşu temsilcileriyle seçeneklerinizi konuşun." } },
    { i: "badge",
      t: { en: "Plan your care", tr: "Tedavinizi planlayın" },
      d: { en: "Bring recent MRI scans, X-rays or test results in print or on your phone if you wish. Ask specialists about treatment options, estimated timelines and costs.", tr: "Dilerseniz mevcut MR, röntgen ve tetkiklerinizi ilgili sağlık kuruluşlarının uzmanlarıyla paylaşın. Size uygun tedavi seçenekleri, tahmini süreç ve maliyetler hakkında bilgi alın." } },
    { i: "accredited",
      t: { en: "International healthcare providers", tr: "Uluslararası sağlık kuruluşları" },
      d: { en: "Meet leading hospitals, specialist clinics and health centres at an expo organised under licence from the Ministry of Trade of Türkiye.", tr: "T.C. Ticaret Bakanlığı tarafından yetkilendirilmiş fuarda önde gelen hastaneler, uzman klinikler ve sağlık merkezleriyle tanışın." } },
    { i: "packages",
      t: { en: "Treatment packages & guidance", tr: "Tedavi paketleri ve rehberlik" },
      d: { en: "Ask directly about treatment packages, transfers, recovery periods and follow-up support after you return home.", tr: "Tedavi paketleri, transfer, iyileşme süreci ve ülkenize döndükten sonra sunulan takip hizmetleri hakkında ilk elden bilgi alın." } }
  ];

  function getBenefits() {
    const specCount = (H.data.SPECS || []).length;
    const specLabel = specCount >= 20
      ? { en: "20+ medical specialties under one roof", tr: "20+ sağlık branşı tek çatı altında" }
      : { en: `${specCount} medical specialties represented at the expo`, tr: `${specCount} sağlık branşında hastane ve klinikler` };
    return [
      { en: "Free visitor registration with instant QR pass", tr: "Ücretsiz ziyaretçi kaydı ve hızlı QR bilet" },
      specLabel,
      { en: "One-to-one meetings with hospitals, clinics and specialists", tr: "Hastane, klinik ve uzmanlarla birebir görüşme" },
      { en: "Compare treatment options, timelines and cost estimates", tr: "Tedavi seçeneklerini ve tahmini maliyetleri karşılaştırma" }
    ];
  }

  const TRANSPORT = [
    {
      i: "metro",
      t: { en: "Underground (Tube)", tr: "Metro (Tube)" },
      items: [
        { en: "St. James’s Park – 4 min", tr: "St. James’s Park – 4 dk" },
        { en: "Westminster – 5 min", tr: "Westminster – 5 dk" },
        { en: "Victoria – 14 min", tr: "Victoria – 14 dk" }
      ],
      note: { en: "Walking distance", tr: "Yürüme mesafesi" }
    },
    {
      i: "train",
      t: { en: "Train Stations", tr: "Tren İstasyonları" },
      items: [
        { en: "Charing Cross – 12 min", tr: "Charing Cross – 12 dk" },
        { en: "Victoria – 14 min", tr: "Victoria – 14 dk" },
        { en: "Waterloo – 18 min", tr: "Waterloo – 18 dk" }
      ],
      note: { en: "Walking distance", tr: "Yürüme mesafesi" }
    },
    {
      i: "plane",
      t: { en: "Airports", tr: "Havalimanları" },
      items: [
        { en: "London City – 26 min", tr: "London City – 26 dk" },
        { en: "Gatwick – 44 min", tr: "Gatwick – 44 dk" },
        { en: "Heathrow – 47 min", tr: "Heathrow – 47 dk" },
        { en: "Luton – 47 min", tr: "Luton – 47 dk" },
        { en: "Stansted – 65 min", tr: "Stansted – 65 dk" }
      ],
      note: { en: "Estimated travel time", tr: "Tahmini ulaşım süresi" }
    }
  ];

  let openFaq = 0;

  function renderFaq() {
    const list = (H.data.FAQ || []).slice(0, 5);
    const root = $("#visFaqList");
    if (!root) return;
    root.innerHTML = list.map((item, idx) => {
      const open = idx === openFaq;
      return `<div class="acc-i${open ? " is-open" : ""}">
        <button class="acc-q" type="button" aria-expanded="${open}" data-vfaq="${idx}">
          <span>${H.esc(H.L(item.q))}</span>
          <span class="pm" aria-hidden="true">${open ? H.svg("minus", "gl") : H.svg("plus", "gl")}</span>
        </button>
        <div class="acc-a" ${open ? "" : "hidden"}><p>${H.esc(H.L(item.a))}</p></div>
      </div>`;
    }).join("");
  }

  function renderProgramme() {
    const prog = H.data.PROGRAMME || [];
    const root = $("#visProgGrid");
    if (!root) return;
    root.innerHTML = prog.map((day, idx) => {
      const dayText = H.L(day.day) || "";
      const parts = dayText.split(" · ");
      const badge = parts[0] || (H.lang === "tr" ? `${idx + 1}. Gün` : `Day ${idx + 1}`);
      const dateTitle = parts.slice(1).join(" · ") || dayText;
      return `<article class="pg-card vis-day">
        <div class="vis-day-head">
          <h3>${H.esc(dateTitle)}</h3>
          <span class="vis-day-badge">${H.esc(badge)}</span>
        </div>
        <ul class="vis-slots">${(day.items || []).map((sl) =>
          `<li><b>${H.esc(sl.time || "")}</b><div><strong>${H.esc(H.L(sl.t))}</strong>${sl.s ? `<span>${H.esc(H.L(sl.s))}</span>` : ""}</div></li>`
        ).join("")}</ul>
      </article>`;
    }).join("");
  }

  function render() {
    $("#visWhyGrid").innerHTML = WHY.map((w) =>
      `<article class="pg-card who"><span class="ic">${H.svg(w.i, "ico")}</span><h3>${H.esc(H.L(w.t))}</h3><p>${H.esc(H.L(w.d))}</p></article>`
    ).join("");

    $("#visSteps").innerHTML = getBenefits().map((b) =>
      `<li><span class="chk" aria-hidden="true">${H.svg("check", "ico")}</span><span>${H.esc(H.L(b))}</span></li>`
    ).join("");

    renderProgramme();

    $("#visTransport").innerHTML = TRANSPORT.map((tr) =>
      `<article class="pg-card vis-tr-card">
        <span class="tr-ic" aria-hidden="true">${H.svg(tr.i, "ico")}</span>
        <h3>${H.esc(H.L(tr.t))}</h3>
        <ul class="tr-list">${tr.items.map((row) => `<li>${H.esc(H.L(row))}</li>`).join("")}</ul>
        <p class="tr-note">${H.esc(H.L(tr.note))}</p>
      </article>`
    ).join("");

    renderFaq();
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-vfaq]");
    if (!btn) return;
    const idx = +btn.dataset.vfaq;
    openFaq = openFaq === idx ? -1 : idx;
    renderFaq();
  });

  render();
  H.onLang(render);
})();
