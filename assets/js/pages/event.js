import { events } from "./_event-data.js";

(() => {
  "use strict";

  const { addDict, data: { CITIES, HOSPITALS, SPECS, SPEC, PROGRAMMES, DUSSELDORF_VISIT_HOURS }, esc, L, onLang, svg, t } = window.HTE;
  const byId = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const event = events.find(({ id }) => id === (params.get("id") ?? "london"));
  const city = event && CITIES[event.city].name;
  const upcoming = Boolean(event?.up);
  const isLondon = event?.id === "london";
  const programme = PROGRAMMES[event?.id];
  const hasVenue = Boolean(event?.venue && event.venue !== city.en);
  const travelByVenue = {
    "QEII Centre, Westminster": {
      url: "https://www.qeiicc.co.uk/about/location/",
      text: [
        "The QEII Centre is within walking distance of St. James’s Park (4 min), Westminster (5 min) and Victoria (14 min) Underground stations. Westminster offers step-free access.",
        "QEII Centre, St. James’s Park (4 dk), Westminster (5 dk) ve Victoria (14 dk) metro istasyonlarına yürüme mesafesindedir. Westminster istasyonuna basamaksız erişim vardır."
      ],
      cards: [
        {
          i: "metro",
          t: ["Underground (Tube)", "Metro (Tube)"],
          items: [
            ["St. James’s Park – 4 min", "St. James’s Park – 4 dk"],
            ["Westminster – 5 min", "Westminster – 5 dk"],
            ["Victoria – 14 min", "Victoria – 14 dk"]
          ],
          note: ["Walking distance", "Yürüme mesafesi"]
        },
        {
          i: "train",
          t: ["Train Stations", "Tren İstasyonları"],
          items: [
            ["Charing Cross – 12 min", "Charing Cross – 12 dk"],
            ["Victoria – 14 min", "Victoria – 14 dk"],
            ["Waterloo – 18 min", "Waterloo – 18 dk"]
          ],
          note: ["Walking distance", "Yürüme mesafesi"]
        },
        {
          i: "plane",
          t: ["Airports", "Havalimanları"],
          items: [
            ["London City – 26 min", "London City – 26 dk"],
            ["Gatwick – 44 min", "Gatwick – 44 dk"],
            ["Heathrow – 47 min", "Heathrow – 47 dk"],
            ["Luton – 47 min", "Luton – 47 dk"],
            ["Stansted – 65 min", "Stansted – 65 dk"]
          ],
          note: ["Estimated travel time", "Tahmini ulaşım süresi"]
        }
      ]
    },
    "Rheinterrasse Düsseldorf": {
      url: "https://www.rheinterrasse.de/besucherinfos/anfahrt",
      text: ["The D-Rheinterrasse bus stop is a short walk from the venue. The venue’s travel page lists nearby tram stops and parking.", "D-Rheinterrasse otobüs durağı mekâna kısa bir yürüyüş mesafesindedir. Yakındaki tramvay duraklarını ve otoparkı mekânın ulaşım sayfasında bulabilirsiniz."],
      cards: [
        { i: "metro", t: ["Local transit", "Şehir içi ulaşım"], d: ["D-Rheinterrasse bus stop and Tonhalle / Ehrenhof U-Bahn station are a short walk away.", "D-Rheinterrasse otobüs durağı ve Tonhalle / Ehrenhof metro durağı yürüme mesafesindedir."] },
        { i: "train", t: ["Düsseldorf Hauptbahnhof", "Merkez Tren Garı"], d: ["About 12 minutes by U-Bahn (U74, U75, U76, U77) or taxi along the Rhine.", "U-Bahn (U74–U77) veya taksiyle Ren kıyısından yaklaşık 12 dakika."] },
        { i: "plane", t: ["Düsseldorf Airport (DUS)", "Düsseldorf Havalimanı (DUS)"], d: ["Approximately 15 minutes by taxi or direct S-Bahn & U-Bahn connection.", "Taksiyle yaklaşık 15 dakika veya aktarmalı S-Bahn ve U-Bahn bağlantısı."] }
      ]
    }
  };
  const travel = travelByVenue[event?.venue];
  const copy = {
    breadcrumb: ["Breadcrumb", "Sayfa yolu"],
    home: ["Home", "Ana sayfa"],
    events: ["Expos", "Fuarlar"],
    eyebrow: ["Explore the Expo", "Fuarı keşfedin"],
    tagUp: ["UPCOMING", "YAKLAŞAN"],
    tagPast: ["PAST", "GEÇMİŞ"],
    pass: ["Get a free pass", "Ücretsiz bilet alın"],
    back: ["Browse all expos", "Tüm fuarları görün"],
    jump: ["On this page", "Bu sayfada"],
    overview: ["Overview", "Genel bakış"],
    original: ["View original expo information", "Fuarın kaynak bilgilerini görün"],
    overviewText: upcoming ? [
      "Meet hospitals, clinics, health centres and health tourism agencies from Türkiye and international healthcare destinations. Ask specialists about treatment options, estimated timelines and follow-up care. Exhibitors with stands and invited industry professionals can also join ALZ-coordinated B2B meetings.",
      "Türkiye’den ve uluslararası sağlık turizmi destinasyonlarından hastane, klinik, sağlık merkezi ve sağlık turizmi acenteleriyle tanışın. Uzmanlara tedavi seçenekleri, tahmini süreç ve tedavi sonrası takip hakkında bilgi alın. Standlı katılımcılar ve davetli sektör profesyonelleri ALZ’nin koordine ettiği B2B görüşmelerine de katılabilir."
    ] : [
      "This edition has ended. The expo archive records the date and location of the expo.",
      "Bu fuar sona erdi. Fuarın tarih ve konum bilgilerini fuar arşivinde bulabilirsiniz."
    ],
    dateLabel: ["Date", "Tarih"],
    statusLabel: ["Status", "Durum"],
    status: upcoming ? ["Upcoming expo", "Yaklaşan fuar"] : ["Past expo", "Geçmiş fuar"],
    why: upcoming ? ["Why attend", "Neden katılmalı?"] : ["What the expos offer", "Fuarlar neler sunuyor?"],
    meet: ["Meet specialists face to face", "Uzmanlarla yüz yüze görüşün"],
    meetText: ["Speak directly with doctors, clinic representatives and international healthcare teams about their services.", "Doktorlar, klinik temsilcileri ve uluslararası sağlık ekipleriyle hizmetleri hakkında yüz yüze konuşun."],
    compare: ["Compare healthcare options", "Sağlık seçeneklerini karşılaştırın"],
    compareText: ["Bring recent medical reports or scans if you wish, and ask about possible pathways, estimated timelines and follow-up care.", "Dilerseniz güncel raporlarınızı veya tetkiklerinizi getirerek olası süreçler, tahmini takvim ve tedavi sonrası takip hakkında bilgi alın."],
    professional: ["Build professional connections", "Sektörden profesyonellerle tanışın"],
    professionalText: ["ALZ’s B2B programme brings together exhibitors with stands and invited healthcare professionals.", "ALZ’nin B2B programı standlı katılımcıları ve davetli sektör profesyonellerini bir araya getirir."],
    featured: upcoming ? ["Organisation directory", "Kurum rehberi"] : ["Our exhibitors", "Katılımcılarımız"],
    featuredJump: ["Exhibitors", "Katılımcılar"],
    featuredLead: upcoming ? [
      "Explore organisations and their specialties in the ALZ directory.",
      "ALZ rehberindeki kurumları ve uzmanlık alanlarını inceleyin."
    ] : ["The exhibitor list for this edition is unavailable in the archive.", "Bu fuarın katılımcı listesi arşivde mevcut değil."],
    profile: ["View profile", "Profili görüntüle"],
    treatments: ["Treatments", "Tedaviler"],
    treatmentsLead: ["Explore treatment areas in the exhibitor directory. Availability varies by edition.", "Katılımcı rehberindeki tedavi alanlarını inceleyin. Sunulan hizmetler fuara göre değişebilir."],
    schedule: ["Programme", "Program"],
    scheduleLead: isLondon ? [
      "All times are in London local time (GMT). General visitor admission is open on both days from 11:00 to 18:00.",
      "Tüm saatler Londra yerel saatidir (GMT). Ziyaretçi girişi her iki gün 11:00–18:00 arasındadır."
    ] : event?.id === "dus" ? [
      `All times are Düsseldorf local time (CEST). Public expo hours are ${DUSSELDORF_VISIT_HOURS} on both days.`,
      `Tüm saatler Düsseldorf yerel saatidir (CEST). Fuar her iki gün ${DUSSELDORF_VISIT_HOURS} arasında ziyaret edilebilir.`
    ] : upcoming ? [
      "For programme information, contact the ALZ team.",
      "Program bilgisi için ALZ ekibiyle iletişime geçebilirsiniz."
    ] : [
      "See the original expo information for available programme details.",
      "Varsa program detaylarını fuarın kaynak bilgilerinde bulabilirsiniz."
    ],
    day1: ["Day 1", "1. gün"],
    day2: ["Day 2", "2. gün"],
    opening: ["Opening ceremony", "Açılış töreni"],
    b2b: ["One-to-one B2B meetings", "B2B ikili iş görüşmeleri"],
    b2bAudience: ["Exhibitors with stands & invited professionals", "Standlı katılımcılar ve davetli profesyoneller"],
    exhibition: ["Expo", "Fuar"],
    venue: ["Venue", "Mekân"],
    map: ["Open in Maps", "Haritada aç"],
    travel: ["Getting there", "Ulaşım"],
    travelText: travel?.text ?? (hasVenue ? [
      "Use the venue address to plan your route. The venue can confirm access and parking details.",
      "Rotanızı mekân adresiyle planlayın. Erişim ve otopark bilgilerini mekândan teyit edebilirsiniz."
    ] : [
      "Venue and transport details for this edition are unavailable in the archive.",
      "Bu fuarın mekân ve ulaşım bilgileri arşivde mevcut değil."
    ]),
    travelSource: ["Venue travel information", "Mekânın ulaşım bilgileri"],
    questions: ["Frequently asked questions", "Sıkça sorulan sorular"],
    questionsJump: ["FAQ", "SSS"],
    allFaq: ["Read all FAQs", "Tüm soruları görün"]
  };

  if (event) {
    copy.title = [event.edition.en, event.edition.tr];
    copy.docTitle = copy.title.map((title) => title + " · ALZ International");
    copy.crumb = [`${city.en} ${event.year}`, `${city.tr} ${event.year}`];
    copy.date = [event.dates.en, event.dates.tr];
    copy.location = hasVenue ? [event.venue, event.venue] : ["Venue details unavailable", "Mekân bilgisi mevcut değil"];
    copy.address = hasVenue ? [event.addr, event.addr] : [city.en, city.tr];
    copy.lead = copy.date.map((date, index) => `${date} · ${hasVenue ? event.venue : copy.address[index]}`);
    copy.photoAlt = [event.mediaAlt?.en ?? "", event.mediaAlt?.tr ?? ""];
    copy.photoNote = event.mediaNote ? [event.mediaNote.en, event.mediaNote.tr] : copy.crumb;
  } else {
    copy.title = ["Expo not found", "Fuar bulunamadı"];
    copy.docTitle = ["Expo not found · ALZ International", "Fuar bulunamadı · ALZ International"];
    copy.crumb = copy.title;
    copy.lead = ["Choose an expo from the calendar to view its details.", "Detaylarını görmek için fuar takviminden bir etkinlik seçin."];
  }

  const hospitals = upcoming ? HOSPITALS.slice(0, 3) : [];
  for (const hospital of hospitals) {
    copy[`hospital.${hospital.id}.name`] = [hospital.name, hospital.name];
    copy[`hospital.${hospital.id}.city`] = [hospital.city.en, hospital.city.tr];
    copy[`hospital.${hospital.id}.profile`] = [`View profile: ${hospital.name}`, `Profili görüntüle: ${hospital.name}`];
  }
  for (const specialty of SPECS) {
    copy[`specialty.${specialty.id}`] = [specialty.name.en, specialty.name.tr];
  }

  const questions = upcoming
    ? [
      [
        ["Is entry to the expo free?", "Fuara giriş ücretsiz mi?"],
        isLondon ? ["Yes. Entry is free on both days with a Visitor Pass. Register online in around 1 minute to receive your QR pass for quick entry.", "Evet. Ziyaretçi biletiyle her iki gün giriş ücretsizdir. Hızlı giriş için QR biletinizi yaklaşık 1 dakikada online oluşturabilirsiniz."] : ["Yes. Entry is free on both days. Register online for your visitor pass.", "Evet. Her iki gün giriş ücretsizdir. Ziyaretçi biletinizi çevrimiçi alabilirsiniz."]
      ],
      [
        ["Can I bring my medical reports or X-rays?", "Tıbbi raporlarımı veya röntgenlerimi getirebilir miyim?"],
        ["Yes, if you wish. Bringing recent reports, X-rays or scans—printed or on your phone—helps specialists share more relevant information about possible options and timelines.", "Evet, dilerseniz getirebilirsiniz. Güncel rapor, röntgen veya tetkik sonuçlarınızı basılı ya da telefonunuzda getirmeniz, uzmanların olası seçenekler ve süreç hakkında daha doğru bilgi paylaşmasına yardımcı olur."]
      ],
      [
        ["Can I bring family members with me?", "Ailemi de getirebilir miyim?"],
        ["Yes, family members are welcome. Each adult needs their own free Visitor Pass, and you can register for 1 or 2 passes together online.", "Evet, ailenizle birlikte gelebilirsiniz. Her yetişkinin kendi ücretsiz ziyaretçi biletine sahip olması gerekir; online formdan 1 veya 2 bilet oluşturabilirsiniz."]
      ]
    ]
    : [
      [["Can I still attend this expo?", "Bu fuara hâlâ katılabilir miyim?"], ["This edition has ended. Visit the Expos page for upcoming dates.", "Bu fuar sona erdi. Yaklaşan tarihler için Fuarlar sayfasına bakın."]]
    ];
  questions.forEach(([question, answer], index) => {
    copy[`faq.${index}.question`] = question;
    copy[`faq.${index}.answer`] = answer;
  });

  const dict = { en: {}, tr: {} };
  for (const [key, [en, tr]] of Object.entries(copy)) {
    dict.en[`event.${key}`] = en;
    dict.tr[`event.${key}`] = tr;
  }
  if (!event) {
    byId("eventContent").remove();
    byId("eventPhoto").remove();
    byId("eventPass").remove();
    byId("eventJump").remove();
  }
  addDict(dict);

  const label = (key) => `<span data-i18n="event.${key}">${esc(t(`event.${key}`))}</span>`;
  byId("eventBack").hidden = upcoming;
  if (!event) return;

  /* Compact jump labels so all 8 anchors fit cleanly on 1 row at 1100px */
  const jumpFeatured = document.querySelector('.event-jump a[href="#featured"]');
  if (jumpFeatured) jumpFeatured.dataset.i18n = "event.featuredJump";
  const jumpFaq = document.querySelector('.event-jump a[href="#questions"]');
  if (jumpFaq) jumpFaq.dataset.i18n = "event.questionsJump";

  byId("eventContent").hidden = false;
  const pass = byId("eventPass");
  pass.dataset.href = event.id === "dus" ? "/free-pass?expo=dus" : "/free-pass";
  pass.hidden = !upcoming;
  byId("eventJump").hidden = !upcoming;
  if (event.source) {
    const original = byId("eventOriginal");
    original.href = event.source;
    original.hidden = false;
  }

  /* Hero photo for ALL 19 events (official ALZ or verified city photography) */
  const photoFig = byId("eventPhoto");
  const photoImg = byId("eventPhotoImage");
  if (event.heroImg && photoFig && photoImg) {
    photoImg.src = event.heroImg;
    photoFig.hidden = false;
    photoFig.classList.toggle("is-past", !upcoming);
    byId("eventHero").classList.add("has-photo");
    if (!photoFig.querySelector(".event-hero-tag")) {
      const tag = document.createElement("span");
      tag.className = `event-hero-tag ${upcoming ? "up" : "past"}`;
      tag.dataset.i18n = upcoming ? "event.tagUp" : "event.tagPast";
      photoFig.prepend(tag);
    }
  }

  /* Enrich Venue card with venue/city photo */
  const venueCard = document.querySelector(".event-venue-card");
  if (venueCard && event.venueImg && !venueCard.querySelector(".event-venue-media")) {
    venueCard.classList.add("has-media");
    const media = document.createElement("div");
    media.className = `event-venue-media${upcoming ? "" : " is-past"}`;
    media.innerHTML = `<img src="${esc(event.venueImg)}" alt="${esc(t("event.photoAlt"))}" width="640" height="400">`;
    venueCard.prepend(media);
  }

  if (hasVenue) {
    const map = byId("eventMap");
    map.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${event.venue} ${event.addr}`)}`;
    map.hidden = false;
  }
  if (travel) {
    const link = byId("eventTravelSource");
    link.href = travel.url;
    link.hidden = false;
  }

  function render() {
    const langIdx = window.HTE.lang === "tr" ? 1 : 0;

    /* Rich hospital cards with real photography, city icon and specialty tags */
    const exhEl = byId("eventExhibitors");
    if (hospitals.length) {
      exhEl.innerHTML = hospitals.map((h) => {
        const topSpecs = (h.specs || []).slice(0, 3);
        const extra = (h.specs || []).length - topSpecs.length;
        return `<article class="pg-card event-exhibitor">
          <a class="ev-exh-media" href="/exhibitor?id=${encodeURIComponent(h.id)}" tabindex="-1" aria-hidden="true">
            <img src="${esc(h.img)}" alt="${esc(h.name)} — ${esc(h.city[window.HTE.lang] || h.city.en)}" width="800" height="500">
          </a>
          <div class="ev-exh-body">
            <h3>${label(`hospital.${h.id}.name`)}</h3>
            <p class="ev-exh-loc">${svg("pin", "ico")}${label(`hospital.${h.id}.city`)}</p>
            <div class="ev-exh-tags">
              ${topSpecs.map((sid) => `<span class="ev-exh-tag">${esc(SPEC[sid]?.name[window.HTE.lang] || SPEC[sid]?.name.en || sid)}</span>`).join("")}
              ${extra > 0 ? `<span class="ev-exh-tag more">+${extra}</span>` : ""}
            </div>
            <a class="btn btn-link" href="/exhibitor?id=${encodeURIComponent(h.id)}" data-i18n-aria="event.hospital.${h.id}.profile" aria-label="${esc(t(`event.hospital.${h.id}.profile`))}">
              ${label("profile")}${svg("arrow", "ico")}
            </a>
          </div>
        </article>`;
      }).join("");
    } else {
      exhEl.innerHTML = "";
    }

    byId("eventSpecialties").innerHTML = SPECS.map(({ id }) => (
      `<li>${svg(id, "ico")}${label(`specialty.${id}`)}</li>`
    )).join("");

    if (upcoming) {
      if (programme?.length) {
        byId("eventSchedule").innerHTML = programme.map((day) => (
          `<article class="pg-card event-day"><h3>${esc(L(day.day))}</h3><ul>${(day.items || []).map((item) => (
            `<li class="ev-prog-row">
              <div class="ev-prog-main">
                <strong class="ev-prog-title">${esc(L(item.t))}</strong>
                ${item.s ? `<span class="ev-prog-note">${esc(L(item.s))}</span>` : ""}
              </div>
              ${item.time ? `<span class="ev-prog-time">${esc(item.time)}</span>` : ""}
            </li>`
          )).join("")}</ul></article>`
        )).join("");
      } else {
        byId("eventSchedule").replaceChildren();
      }
    }

    /* Enrich travel section with structured transit cards when available */
    const travelSec = document.querySelector("#travel .wrap");
    if (travelSec && travel?.cards) {
      let cardsBox = travelSec.querySelector(".event-travel-grid");
      if (!cardsBox) {
        cardsBox = document.createElement("div");
        cardsBox.className = "pg-grid c3 event-travel-grid";
        const srcLink = byId("eventTravelSource");
        travelSec.insertBefore(cardsBox, srcLink);
      }
      cardsBox.innerHTML = travel.cards.map((c) => c.items ? `
        <article class="pg-card event-travel-card is-list">
          <span class="tr-ic" aria-hidden="true">${svg(c.i, "ico")}</span>
          <h3>${esc(c.t[langIdx])}</h3>
          <ul class="tr-list">${c.items.map((row) => `<li>${esc(row[langIdx])}</li>`).join("")}</ul>
          ${c.note ? `<p class="tr-note">${esc(c.note[langIdx])}</p>` : ""}
        </article>` : `
        <article class="pg-card who event-travel-card">
          <span class="ic">${svg(c.i, "ico")}</span>
          <h3>${esc(c.t[langIdx])}</h3>
          <p>${esc(c.d[langIdx])}</p>
        </article>`).join("");
    }

    /* Brand custom SVG +/- accordion (zero native <details> disclosure triangle) */
    const open = [...byId("eventAnswers").querySelectorAll("details")].map((item) => item.open);
    byId("eventAnswers").innerHTML = questions.map((_, index) => (
      `<details${open[index] ? " open" : ""}>
        <summary>
          <span>${label(`faq.${index}.question`)}</span>
          <span class="ev-faq-pm" aria-hidden="true">${svg("plus", "ico ic-plus")}${svg("minus", "ico ic-minus")}</span>
        </summary>
        <p>${label(`faq.${index}.answer`)}</p>
      </details>`
    )).join("");

    /* Sync compact jump labels after lang switch */
    if (jumpFeatured) jumpFeatured.textContent = t("event.featuredJump");
    if (jumpFaq) jumpFaq.textContent = t("event.questionsJump");
    const tagEl = photoFig?.querySelector(".event-hero-tag");
    if (tagEl) tagEl.textContent = t(upcoming ? "event.tagUp" : "event.tagPast");
  }

  onLang(render);
  render();
})();
