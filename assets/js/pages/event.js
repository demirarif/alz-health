import { events } from "./_event-data.js";

(() => {
  "use strict";

  const { addDict, data: { CITIES, HOSPITALS, SPECS, SPEC, FAQ }, esc, onLang, svg, t } = window.HTE;
  const byId = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const event = events.find(({ id }) => id === (params.get("id") ?? "london"));
  const city = event && CITIES[event.city].name;
  const upcoming = Boolean(event?.up);
  const hasVenue = Boolean(event?.venue && event.venue !== city.en);
  const travelByVenue = {
    "QEII Centre, Westminster": {
      url: "https://qeiicentre.london/about/location/",
      text: ["The QEII Centre is a short walk from Westminster and St James’s Park Underground stations. Westminster offers step-free access.", "QEII Centre, Westminster ve St James’s Park metro istasyonlarına yürüme mesafesindedir. Westminster istasyonuna basamaksız erişim vardır."],
      cards: [
        { i: "pin", t: ["Underground (Tube)", "Metro (Tube)"], d: ["Westminster (Jubilee, Circle & District — 4 min walk) and St James's Park (5 min walk).", "Westminster (4 dk yürüyüş) ve St James's Park (5 dk yürüyüş) istasyonları."] },
        { i: "clock", t: ["National Rail", "Tren istasyonları"], d: ["London Victoria (12 min walk) and Waterloo across Westminster Bridge (15 min walk).", "London Victoria (12 dk yürüyüş) ve Waterloo (Westminster Köprüsü'nden 15 dk)."] },
        { i: "globe", t: ["From London Airports", "Havalimanlarından"], d: ["Heathrow via Elizabeth Line (~40 min); Gatwick via Gatwick Express to Victoria (~35 min).", "Heathrow'dan Elizabeth Line (~40 dk); Gatwick'ten Victoria'ya ekspres (~35 dk)."] }
      ]
    },
    "Rheinterrasse Düsseldorf": {
      url: "https://www.rheinterrasse.de/besucherinfos/anfahrt",
      text: ["The D-Rheinterrasse bus stop is a short walk from the venue. The venue’s travel page lists nearby tram stops and parking.", "D-Rheinterrasse otobüs durağı mekâna kısa bir yürüyüş mesafesindedir. Yakındaki tramvay duraklarını ve otoparkı mekânın ulaşım sayfasında bulabilirsiniz."],
      cards: [
        { i: "pin", t: ["Local transit", "Şehir içi ulaşım"], d: ["D-Rheinterrasse bus stop and Tonhalle / Ehrenhof U-Bahn station are a short walk away.", "D-Rheinterrasse otobüs durağı ve Tonhalle / Ehrenhof metro durağı yürüme mesafesindedir."] },
        { i: "clock", t: ["Düsseldorf Hauptbahnhof", "Merkez Tren Garı"], d: ["About 12 minutes by U-Bahn (U74, U75, U76, U77) or taxi along the Rhine.", "U-Bahn (U74–U77) veya taksiyle Ren kıyısından yaklaşık 12 dakika."] },
        { i: "globe", t: ["Düsseldorf Airport (DUS)", "Düsseldorf Havalimanı (DUS)"], d: ["Approximately 15 minutes by taxi or direct S-Bahn & U-Bahn connection.", "Taksiyle yaklaşık 15 dakika veya aktarmalı S-Bahn ve U-Bahn bağlantısı."] }
      ]
    }
  };
  const travel = travelByVenue[event?.venue];
  const copy = {
    breadcrumb: ["Breadcrumb", "Sayfa yolu"],
    home: ["Home", "Ana sayfa"],
    events: ["Events", "Etkinlikler"],
    eyebrow: ["Explore the Expo", "Fuarı keşfedin"],
    tagUp: ["UPCOMING", "YAKLAŞAN"],
    tagPast: ["PAST", "GEÇMİŞ"],
    pass: ["Get a free pass", "Ücretsiz bilet alın"],
    back: ["Browse all expos", "Tüm fuarları görün"],
    jump: ["On this page", "Bu sayfada"],
    overview: ["Overview", "Genel bakış"],
    original: ["View original event information", "Fuarın kaynak bilgilerini görün"],
    overviewText: upcoming ? [
      "Meet hospitals and clinics from Türkiye and other health tourism destinations. Ask about treatment pathways, costs and follow-up care. Health tourism professionals can also enquire with ALZ about the B2B programme.",
      "Türkiye’den ve diğer sağlık turizmi destinasyonlarından hastane ve kliniklerle tanışın. Tedavi süreci, maliyetler ve tedavi sonrası takip hakkında bilgi alın. Sağlık turizmi profesyonelleri B2B programı için ALZ’ye danışabilir."
    ] : [
      "This edition has ended. The expo archive records the date and location of the event.",
      "Bu fuar sona erdi. Etkinliğin tarih ve konum bilgilerini fuar arşivinde bulabilirsiniz."
    ],
    dateLabel: ["Date", "Tarih"],
    statusLabel: ["Status", "Durum"],
    status: upcoming ? ["Upcoming expo", "Yaklaşan fuar"] : ["Past expo", "Geçmiş fuar"],
    why: upcoming ? ["Why attend", "Neden katılmalı?"] : ["What the expos offer", "Fuarlar neler sunuyor?"],
    meet: ["Meet hospital teams", "Hastane ekipleriyle tanışın"],
    meetText: ["Speak directly with hospital and clinic representatives about their services.", "Hastane ve klinik temsilcileriyle hizmetleri hakkında yüz yüze konuşun."],
    compare: ["Compare care options", "Tedavi seçeneklerini karşılaştırın"],
    compareText: ["Ask what a treatment plan includes and how follow-up would work after you return home.", "Tedavi planının kapsamını ve eve döndükten sonra takibin nasıl yürütüleceğini sorun."],
    professional: ["Build professional connections", "Sektörden profesyonellerle tanışın"],
    professionalText: ["ALZ’s B2B programme brings together exhibitors and invited healthcare businesses.", "ALZ’nin B2B programı standlı katılımcıları ve davetli sağlık sektörü firmalarını bir araya getirir."],
    featured: ["Featured exhibitors", "Öne çıkan katılımcılar"],
    featuredJump: ["Exhibitors", "Katılımcılar"],
    featuredLead: upcoming ? [
      "Explore example hospital profiles from our directory while the exhibitor list is being confirmed.",
      "Katılımcı listesi kesinleşirken rehberimizdeki örnek hastane profillerini inceleyin."
    ] : ["The exhibitor list for this edition is unavailable in the archive.", "Bu fuarın katılımcı listesi arşivde mevcut değil."],
    profile: ["View profile", "Profili görüntüle"],
    treatments: ["Treatments", "Tedaviler"],
    treatmentsLead: ["Explore treatment areas in the exhibitor directory. Availability varies by edition.", "Katılımcı rehberindeki tedavi alanlarını inceleyin. Sunulan hizmetler fuara göre değişebilir."],
    schedule: ["Programme", "Program"],
    scheduleLead: upcoming ? ["The outline covers both days. Session times are to be confirmed.", "Bu taslak iki günü kapsıyor. Oturum saatleri henüz kesinleşmedi."] : ["See the original event information for available programme details.", "Varsa program detaylarını fuarın kaynak bilgilerinde bulabilirsiniz."],
    day1: ["Day 1", "1. gün"],
    day2: ["Day 2", "2. gün"],
    opening: ["Opening ceremony", "Açılış töreni"],
    b2b: ["B2B meetings", "B2B görüşmeleri"],
    b2bAudience: ["Invited professionals", "Davetli profesyoneller"],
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
    ? FAQ.slice(0, 3).map(({ q, a }) => [[q.en, q.tr], [a.en, a.tr]])
    : [
      [["Can I still attend this expo?", "Bu fuara hâlâ katılabilir miyim?"], ["This edition has ended. Visit the Events page for upcoming dates.", "Bu fuar sona erdi. Yaklaşan tarihler için Etkinlikler sayfasına bakın."]]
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
  byId("eventPass").hidden = !upcoming;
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
          <a class="ev-exh-media" href="exhibitor.html?id=${encodeURIComponent(h.id)}" tabindex="-1" aria-hidden="true">
            <img src="${esc(h.img)}" alt="${esc(h.name)} — ${esc(h.city[window.HTE.lang] || h.city.en)}" width="800" height="500">
          </a>
          <div class="ev-exh-body">
            <h3>${label(`hospital.${h.id}.name`)}</h3>
            <p class="ev-exh-loc">${svg("pin", "ico")}${label(`hospital.${h.id}.city`)}</p>
            <div class="ev-exh-tags">
              ${topSpecs.map((sid) => `<span class="ev-exh-tag">${esc(SPEC[sid]?.name[window.HTE.lang] || SPEC[sid]?.name.en || sid)}</span>`).join("")}
              ${extra > 0 ? `<span class="ev-exh-tag more">+${extra}</span>` : ""}
            </div>
            <a class="btn btn-link" href="exhibitor.html?id=${encodeURIComponent(h.id)}" data-i18n-aria="event.hospital.${h.id}.profile" aria-label="${esc(t(`event.hospital.${h.id}.profile`))}">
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
      const days = [["day1", ["opening", "b2b", "exhibition"]], ["day2", ["b2b", "exhibition"]]];
      byId("eventSchedule").innerHTML = days.map(([day, items]) => (
        `<article class="pg-card event-day"><h3>${label(day)}</h3><ul>${items.map((item) => `<li>${label(item)}${item === "b2b" ? label("b2bAudience") : ""}</li>`).join("")
        }</ul></article>`
      )).join("");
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
      cardsBox.innerHTML = travel.cards.map((c) => `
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
