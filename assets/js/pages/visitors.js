/* visitors.html · General Visitors / Potential Patients (Gemini · G1) */
(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s) => document.querySelector(s);

  H.addDict({
    en: {
      "visitors.docTitle": "Visitors · ALZ Health Tourism Expos",
      "visitors.breadcrumb": "Breadcrumb",
      "visitors.home": "Home",
      "visitors.crumb": "Visitors",
      "visitors.eyebrow": "London 2027 · Free entry",
      "visitors.title": "Meet accredited hospitals face to face in London",
      "visitors.lead": "Compare dental, aesthetic, hair, eye, oncology and surgical treatments under one roof at the QEII Centre. Speak directly with hospital teams, bring your recent reports and receive written treatment plans — entry is completely free.",
      "visitors.ctaPass": "Get your free pass",
      "visitors.factsAria": "Expo key details",
      "visitors.fDate": "5–6 February 2027",
      "visitors.fHours": "11:00–18:00 both days",
      "visitors.fVenue": "QEII Centre, Westminster",
      "visitors.fFree": "Free Visitor Pass",
      "visitors.whyEy": "Why attend",
      "visitors.whyT": "Clear answers before you travel for treatment",
      "visitors.whyL": "Instead of guessing from websites, speak face to face with internationally accredited hospitals, clinics and health centres from Türkiye and worldwide in one calm weekend.",
      "visitors.doEy": "Your visit, step by step",
      "visitors.doT": "What you can do on the expo floor",
      "visitors.doL": "Whether you are planning a specific procedure or exploring options for a family member, you stay in full control of every conversation.",
      "visitors.browseTreat": "Browse treatments",
      "visitors.browseExh": "See exhibitors",
      "visitors.imgAlt": "Visitors speaking with hospital teams at the London Health Tourism Expo",
      "visitors.capT": "20,000+ visitors welcomed since 2022",
      "visitors.capS": "5,000+ treatment agreements reached across 19 expos in Europe and Asia.",
      "visitors.progEy": "London 2027 programme",
      "visitors.progT": "Two full days at the QEII Centre",
      "visitors.progL": "Walk in at any time between 11:00 and 18:00 on either day with your free QR pass.",
      "visitors.venueEy": "Venue & getting there",
      "visitors.venueT": "QEII Centre, Broad Sanctuary, Westminster",
      "visitors.venueL": "Right across from Westminster Abbey and Parliament Square, a short walk from Westminster and St James's Park Underground stations.",
      "visitors.venueAlt": "Health Tourism Expo flags outside Westminster Abbey next to the QEII Centre",
      "visitors.venueHours": "Friday 5 & Saturday 6 February 2027 · 11:00–18:00",
      "visitors.exploreLondon": "Explore London 2027",
      "visitors.faqEy": "Visitor FAQ",
      "visitors.faqT": "Common questions before you come",
      "visitors.faqL": "Still unsure about tickets, medical records or bringing family? Write to us on WhatsApp any time.",
      "visitors.allFaq": "All frequently asked questions",
      "visitors.ctaT": "Get your free London 2027 pass in under 2 minutes",
      "visitors.ctaL": "Instant QR pass for both expo days. Bring family members — each adult gets a free pass."
    },
    tr: {
      "visitors.docTitle": "Ziyaretçiler · ALZ Health Tourism Expos",
      "visitors.breadcrumb": "Sayfa yolu",
      "visitors.home": "Anasayfa",
      "visitors.crumb": "Ziyaretçiler",
      "visitors.eyebrow": "Londra 2027 · Ücretsiz giriş",
      "visitors.title": "Akredite hastanelerle Londra'da yüz yüze görüşün",
      "visitors.lead": "Diş, estetik, saç ekimi, göz, onkoloji ve cerrahi tedavileri QEII Centre'da tek çatı altında karşılaştırın. Hastane ekipleriyle doğrudan konuşun, raporlarınızı getirin ve yazılı tedavi planları alın — giriş tamamen ücretsizdir.",
      "visitors.ctaPass": "Ücretsiz biletinizi alın",
      "visitors.factsAria": "Fuar temel bilgileri",
      "visitors.fDate": "5–6 Şubat 2027",
      "visitors.fHours": "İki gün 11:00–18:00",
      "visitors.fVenue": "QEII Centre, Westminster",
      "visitors.fFree": "Ücretsiz Ziyaretçi Bileti",
      "visitors.whyEy": "Neden katılmalısınız",
      "visitors.whyT": "Tedavi için yola çıkmadan net yanıtlar alın",
      "visitors.whyL": "İnternetten tahmin yürütmek yerine Türkiye'den ve dünyadan uluslararası akreditasyonlu hastane, klinik ve sağlık merkezleriyle hafta sonunda yüz yüze görüşün.",
      "visitors.doEy": "Adım adım ziyaretiniz",
      "visitors.doT": "Fuar alanında neler yapabilirsiniz",
      "visitors.doL": "Kendiniz ya da bir yakınınız için tedavi seçeneklerini araştırırken tüm görüşmelerde kontrol tamamen sizde olur.",
      "visitors.browseTreat": "Tedavileri inceleyin",
      "visitors.browseExh": "Katılımcıları görün",
      "visitors.imgAlt": "Londra Sağlık Turizmi Fuarı'nda hastane ekipleriyle görüşen ziyaretçiler",
      "visitors.capT": "2022'den beri 20.000+ ziyaretçi",
      "visitors.capS": "Avrupa ve Asya'da düzenlenen 19 fuarda 5.000+ tedavi anlaşması.",
      "visitors.progEy": "Londra 2027 programı",
      "visitors.progT": "QEII Centre'da iki tam gün",
      "visitors.progL": "Ücretsiz QR biletinizle her iki gün 11:00–18:00 arasında dilediğiniz saatte giriş yapabilirsiniz.",
      "visitors.venueEy": "Mekân ve ulaşım",
      "visitors.venueT": "QEII Centre, Broad Sanctuary, Westminster",
      "visitors.venueL": "Westminster Abbey ve Parliament Square'in hemen karşısında; Westminster ve St James's Park metro duraklarına birkaç dakikalık yürüyüş mesafesinde.",
      "visitors.venueAlt": "QEII Centre yanındaki Westminster Abbey önünde Sağlık Turizmi Fuarı bayrakları",
      "visitors.venueHours": "5 Şubat Cuma & 6 Şubat Cumartesi 2027 · 11:00–18:00",
      "visitors.exploreLondon": "Londra 2027 detayları",
      "visitors.faqEy": "Ziyaretçi SSS",
      "visitors.faqT": "Gelmeden önce sık sorulanlar",
      "visitors.faqL": "Bilet, tıbbi raporlar veya ailenizle katılım hakkında sorunuz mu var? WhatsApp'tan dilediğiniz zaman yazın.",
      "visitors.allFaq": "Tüm sık sorulan sorular",
      "visitors.ctaT": "Ücretsiz Londra 2027 biletinizi 2 dakikada alın",
      "visitors.ctaL": "İki gün geçerli anında QR bilet. Ailenizle gelebilirsiniz — her yetişkin ücretsiz bilet alabilir."
    }
  });

  const WHY = [
    { i: "users",
      t: { en: "Face-to-face consultations", tr: "Yüz yüze ön görüşme" },
      d: { en: "Speak directly with hospital teams and medical coordinators about your specific case — no intermediaries.", tr: "Aracı olmadan doğrudan hastane ekipleri ve hasta koordinatörleriyle kendi durumunuz hakkında konuşun." } },
    { i: "badge",
      t: { en: "Written treatment plans", tr: "Yazılı tedavi planları" },
      d: { en: "Bring recent X-rays, scans or lab reports on paper or phone to compare clear timelines and transparent cost estimates.", tr: "Güncel röntgen, MR veya tetkik raporlarınızı getirin; net tedavi sürelerini ve şeffaf maliyetleri karşılaştırın." } },
    { i: "accredited",
      t: { en: "Accredited healthcare providers", tr: "Akredite sağlık kurumları" },
      d: { en: "Meet leading hospitals, specialist clinics and thermal health centres at an expo licensed by the Ministry of Trade of Türkiye.", tr: "T.C. Ticaret Bakanlığı lisanslı fuarda önde gelen hastaneler, uzman klinikler ve sağlık merkezleriyle tanışın." } },
    { i: "packages",
      t: { en: "Expo-only packages & guidance", tr: "Fuara özel paketler ve rehberlik" },
      d: { en: "Ask about all-inclusive treatment packages, flight and airport transfers, recovery stays and post-treatment follow-up.", tr: "Her şey dahil tedavi paketleri, transfer, iyileşme süreci ve tedavi sonrası takip hakkında ilk elden bilgi alın." } }
  ];

  const STEPS = [
    { n: "1",
      t: { en: "Register for your free QR pass", tr: "Ücretsiz QR biletinizi alın" },
      d: { en: "Complete the short form online and show your QR code at the QEII Centre entrance to skip the desk queue.", tr: "Kısa online kaydı tamamlayın; QEII Centre girişinde QR kodunuzu gösterip beklemeden girin." } },
    { n: "2",
      t: { en: "Meet hospitals across 16 specialties", tr: "16 branşta hastanelerle görüşün" },
      d: { en: "Walk the exhibition floor at your own pace. Talk to dental, hair, aesthetic, eye, orthopaedic, oncology and check-up teams.", tr: "Fuar alanını kendi temponuzda gezin. Diş, saç ekimi, estetik, göz, ortopedi, onkoloji ve check-up ekipleriyle görüşün." } },
    { n: "3",
      t: { en: "Compare written plans with zero obligation", tr: "Yükümlülük olmadan planları karşılaştırın" },
      d: { en: "Take home written proposals from multiple hospitals and decide calmly with your family when you are ready.", tr: "Birden fazla hastaneden yazılı teklif alın; hazır olduğunuzda ailenizle sakin bir şekilde karar verin." } }
  ];

  /* Short 2-day programme per PDF p.7 ALZ note: Day 1 Opening Ceremony + B2B + Expo; Day 2 B2B + Expo */
  const DAYS = [
    {
      badge: { en: "Day 1", tr: "1. Gün" },
      date: { en: "Friday, 5 February 2027", tr: "5 Şubat 2027 Cuma" },
      slots: [
        { time: "11:00–12:00", t: { en: "Opening Ceremony", tr: "Açılış Töreni" }, s: { en: "Official welcome with supporting institutions and healthcare leaders.", tr: "Destekçi kurumlar ve sağlık sektörü temsilcileriyle resmi açılış." } },
        { time: "11:00–18:00", t: { en: "Expo Floor", tr: "Fuar Alanı" }, s: { en: "Open all day for visitors to meet hospitals and clinics face to face.", tr: "Ziyaretçilerin hastane ve kliniklerle yüz yüze görüşmesi için gün boyu açık." } },
        { time: "11:00–18:00", t: { en: "B2B Programme", tr: "B2B Programı" }, s: { en: "Dedicated business-meetings zone running in parallel inside the venue.", tr: "Fuar alanında eş zamanlı yürüyen profesyonel B2B görüşme alanı." } }
      ]
    },
    {
      badge: { en: "Day 2", tr: "2. Gün" },
      date: { en: "Saturday, 6 February 2027", tr: "6 Şubat 2027 Cumartesi" },
      slots: [
        { time: "10:15–19:00", t: { en: "B2B Programme", tr: "B2B Programı" }, s: { en: "Pre-arranged industry meetings in the separate B2B lounge.", tr: "Ayrı B2B alanında önceden planlanan sektör görüşmeleri." } },
        { time: "11:00–18:00", t: { en: "Expo Floor", tr: "Fuar Alanı" }, s: { en: "Full second day for patients and families to revisit hospitals and compare plans.", tr: "Hasta ve ailelerin hastanelerle tekrar görüşüp planları karşılaştırması için tam gün açık." } }
      ]
    }
  ];

  const TRANSPORT = [
    { i: "pin",
      t: { en: "By Underground (Tube)", tr: "Metro (Tube) ile" },
      d: { en: "Westminster Station (Jubilee, Circle & District lines — 4 min walk) and St James's Park Station (Circle & District — 5 min walk).", tr: "Westminster İstasyonu (Jubilee, Circle, District — 4 dk yürüyüş) ve St James's Park (Circle, District — 5 dk yürüyüş)." } },
    { i: "travel",
      t: { en: "By National Rail", tr: "Tren ile" },
      d: { en: "London Victoria (12 min walk or 1 Tube stop), Waterloo (15 min walk across Westminster Bridge) and Charing Cross (12 min walk).", tr: "London Victoria (12 dk yürüyüş veya 1 metro durağı), Waterloo (15 dk) ve Charing Cross (12 dk yürüyüş)." } },
    { i: "globe",
      t: { en: "From London Airports", tr: "Havalimanlarından" },
      d: { en: "Heathrow via Elizabeth Line or Piccadilly + District (~40 min). Gatwick via Gatwick Express to Victoria (~35 min).", tr: "Heathrow'dan Elizabeth Line veya metro ile (~40 dk). Gatwick'ten Gatwick Express ile Victoria'ya (~35 dk)." } },
    { i: "clock",
      t: { en: "By Bus & Taxi", tr: "Otobüs ve Taksi" },
      d: { en: "Bus routes 11, 24, 88, 148 and 211 stop at Parliament Square / Westminster Abbey right outside the QEII Centre.", tr: "11, 24, 88, 148 ve 211 numaralı otobüsler QEII Centre önündeki Parliament Square durağında durur." } }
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

  function render() {
    $("#visWhyGrid").innerHTML = WHY.map((w) =>
      `<article class="pg-card who"><span class="ic">${H.svg(w.i, "ico")}</span><h3>${H.esc(H.L(w.t))}</h3><p>${H.esc(H.L(w.d))}</p></article>`
    ).join("");

    $("#visSteps").innerHTML = STEPS.map((s) =>
      `<li><span class="n">${s.n}</span><div><h3>${H.esc(H.L(s.t))}</h3><p>${H.esc(H.L(s.d))}</p></div></li>`
    ).join("");

    $("#visProgGrid").innerHTML = DAYS.map((day) =>
      `<article class="pg-card vis-day">
        <div class="vis-day-head">
          <h3>${H.esc(H.L(day.date))}</h3>
          <span class="vis-day-badge">${H.esc(H.L(day.badge))}</span>
        </div>
        <ul class="vis-slots">${day.slots.map((sl) =>
          `<li><b>${H.esc(sl.time)}</b><div><strong>${H.esc(H.L(sl.t))}</strong><span>${H.esc(H.L(sl.s))}</span></div></li>`
        ).join("")}</ul>
      </article>`
    ).join("");

    $("#visTransport").innerHTML = TRANSPORT.map((tr) =>
      `<article class="pg-card who"><span class="ic">${H.svg(tr.i, "ico")}</span><h3>${H.esc(H.L(tr.t))}</h3><p>${H.esc(H.L(tr.d))}</p></article>`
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
