import { events } from "./_event-data.js";

(() => {
  "use strict";

  const { addDict, data: { CITIES, HOSPITALS, SPECS, FAQ }, esc, onLang, svg, t } = window.HTE;
  const byId = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const event = events.find(({ id }) => id === (params.get("id") ?? "london"));
  const city = event && CITIES[event.city].name;
  const upcoming = Boolean(event?.up);
  const hasVenue = Boolean(event?.venue && event.venue !== city.en);
  const photo = event?.img?.split("/").pop().replace(/\.jpg$/, ".webp");
  const travelByVenue = {
    "QEII Centre, Westminster": {
      url: "https://qeiicentre.london/about/location/",
      text: ["The QEII Centre is a short walk from Westminster and St James’s Park Underground stations. Westminster offers step-free access.", "QEII Centre, Westminster ve St James’s Park metro istasyonlarına yürüme mesafesindedir. Westminster istasyonuna basamaksız erişim vardır."]
    },
    "Rheinterrasse Düsseldorf": {
      url: "https://www.rheinterrasse.de/besucherinfos/anfahrt",
      text: ["The D-Rheinterrasse bus stop is a short walk from the venue. The venue’s travel page lists nearby tram stops and parking.", "D-Rheinterrasse otobüs durağı mekâna kısa bir yürüyüş mesafesindedir. Yakındaki tramvay duraklarını ve otoparkı mekânın ulaşım sayfasında bulabilirsiniz."]
    }
  };
  const travel = travelByVenue[event?.venue];
  const copy = {
    breadcrumb: ["Breadcrumb", "Sayfa yolu"],
    home: ["Home", "Ana sayfa"],
    events: ["Events", "Etkinlikler"],
    eyebrow: ["Explore the Expo", "Fuarı keşfedin"],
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
    copy.photoAlt = [event.alt?.en ?? "", event.alt?.tr ?? ""];
    copy.photoNote = event.note ? [event.note.en, event.note.tr] : copy.crumb;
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

  byId("eventContent").hidden = false;
  byId("eventPass").hidden = !upcoming;
  byId("eventJump").hidden = !upcoming;
  if (event.source) {
    const original = byId("eventOriginal");
    original.href = event.source;
    original.hidden = false;
  }
  if (photo) {
    byId("eventPhotoImage").src = `assets/media/event/${photo}`;
    byId("eventPhoto").hidden = false;
    byId("eventHero").classList.add("has-photo");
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
    byId("eventExhibitors").innerHTML = hospitals.map(({ id }) => (
      `<article class="pg-card event-exhibitor">
        <h3>${label(`hospital.${id}.name`)}</h3>
        <p>${label(`hospital.${id}.city`)}</p>
        <a class="btn btn-link" href="exhibitor.html?id=${encodeURIComponent(id)}" data-i18n-aria="event.hospital.${id}.profile" aria-label="${esc(t(`event.hospital.${id}.profile`))}">
          ${label("profile")}${svg("arrow", "ico")}
        </a>
      </article>`
    )).join("");
    byId("eventSpecialties").innerHTML = SPECS.map(({ id }) => (
      `<li>${svg(id, "ico")}${label(`specialty.${id}`)}</li>`
    )).join("");
    if (upcoming) {
      const days = [["day1", ["opening", "b2b", "exhibition"]], ["day2", ["b2b", "exhibition"]]];
      byId("eventSchedule").innerHTML = days.map(([day, items]) => (
        `<article class="pg-card event-day"><h3>${label(day)}</h3><ul>${
          items.map((item) => `<li>${label(item)}${item === "b2b" ? label("b2bAudience") : ""}</li>`).join("")
        }</ul></article>`
      )).join("");
    }

    const open = [...byId("eventAnswers").querySelectorAll("details")].map((item) => item.open);
    byId("eventAnswers").innerHTML = questions.map((_, index) => (
      `<details${open[index] ? " open" : ""}>
        <summary>${label(`faq.${index}.question`)}</summary>
        <p>${label(`faq.${index}.answer`)}</p>
      </details>`
    )).join("");
  }

  onLang(render);
  render();
})();
