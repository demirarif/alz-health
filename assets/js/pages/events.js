import { events as eventRecords } from "./_event-data.js";

(() => {
  "use strict";

  const { addDict, data: { CITIES }, esc, fill, onLang, svg, t } = window.HTE;
  const years = [...new Set(eventRecords.map((event) => event.year))].sort((a, b) => b - a);
  const isUpcoming = (event) => Boolean(event.up);
  const events = [...eventRecords].sort((a, b) => {
    if (isUpcoming(a) !== isUpcoming(b)) return isUpcoming(a) ? -1 : 1;
    return isUpcoming(a) ? a.iso.localeCompare(b.iso) : b.iso.localeCompare(a.iso);
  });

  const dict = {
    en: {
      "events.docTitle": "Health Tourism Expos · ALZ International",
      "events.breadcrumb": "Breadcrumb", "events.home": "Home",
      "events.eyebrow": "Expo calendar", "events.crumb": "Events", "events.title": "Health Tourism Expos",
      "events.lead": "Find your next expo or look back at past editions from 2022 onwards.",
      "events.next": "Explore London 2027", "events.calendar": "Find an expo",
      "events.status": "Event status", "events.all": "All expos",
      "events.upcoming": "Upcoming", "events.past": "Past",
      "events.year": "Year", "events.allYears": "All years",
      "events.count": "{n} expos", "events.one": "1 expo", "events.details": "Expo details",
      "events.detailsAria": "Expo details: {name}", "events.venueUnknown": "Venue details unavailable",
      "events.empty": "No expos match these filters", "events.reset": "Reset filters"
    },
    tr: {
      "events.docTitle": "Sağlık Turizmi Fuarları · ALZ International",
      "events.breadcrumb": "Sayfa yolu", "events.home": "Ana sayfa",
      "events.eyebrow": "Fuar takvimi", "events.crumb": "Etkinlikler", "events.title": "Sağlık Turizmi Fuarları",
      "events.lead": "Sıradaki fuarınızı bulun veya 2022’den bu yana düzenlenen fuarları inceleyin.",
      "events.next": "Londra 2027’yi keşfedin", "events.calendar": "Fuar bulun",
      "events.status": "Fuar durumu", "events.all": "Tümü",
      "events.upcoming": "Yaklaşan", "events.past": "Geçmiş",
      "events.year": "Yıl", "events.allYears": "Tüm yıllar",
      "events.count": "{n} fuar", "events.one": "1 fuar", "events.details": "Fuar detayları",
      "events.detailsAria": "Fuar detayları: {name}", "events.venueUnknown": "Mekân bilgisi mevcut değil",
      "events.empty": "Bu filtrelere uyan fuar bulunamadı", "events.reset": "Filtreleri sıfırla"
    }
  };

  for (const lang of ["en", "tr"]) {
    for (const year of years) dict[lang][`events.year.${year}`] = String(year);
    for (let count = 0; count <= events.length; count++) {
      dict[lang][`events.count.${count}`] = count === 1
        ? dict[lang]["events.one"]
        : fill(dict[lang]["events.count"], { n: count });
    }
    for (const event of events) {
      const prefix = `events.card.${event.id}`;
      dict[lang][`${prefix}.city`] = CITIES[event.city].name[lang];
      dict[lang][`${prefix}.title`] = event.edition[lang];
      dict[lang][`${prefix}.date`] = event.dates[lang];
      dict[lang][`${prefix}.venue`] = event.venue;
      dict[lang][`${prefix}.detailsAria`] = fill(dict[lang]["events.detailsAria"], { name: event.edition[lang] });
    }
  }

  const statusButtons = [...document.querySelectorAll("[data-expo-status]")];
  const yearSelect = document.querySelector("#eventsYear");
  const grid = document.querySelector("#eventsGrid");
  const count = document.querySelector("#eventsCount");
  const empty = document.querySelector("#eventsEmpty");
  const params = new URLSearchParams(location.search);
  const requestedStatus = params.get("status");
  const requestedYear = params.get("year");
  let status = statusButtons.some((button) => button.dataset.expoStatus === requestedStatus) ? requestedStatus : "all";
  let year = years.some((value) => String(value) === requestedYear) ? requestedYear : "";

  function label(key) {
    return `<span data-i18n="${key}">${esc(t(key))}</span>`;
  }

  function render() {
    const matches = events.filter((event) => (
      (!year || event.year === Number(year)) &&
      (status === "all" || (status === "upcoming") === isUpcoming(event))
    ));

    statusButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.expoStatus === status));
    });
    const choices = [["", "events.allYears"], ...years.map((value) => [value, `events.year.${value}`])];
    yearSelect.innerHTML = choices.map(([value, key]) => (
      `<option value="${value}" data-i18n="${key}">${esc(t(key))}</option>`
    )).join("");
    yearSelect.value = year;

    const countKey = `events.count.${matches.length}`;
    count.dataset.i18n = countKey;
    count.textContent = t(countKey);
    empty.hidden = matches.length > 0;
    grid.innerHTML = matches.map((event) => {
      const prefix = `events.card.${event.id}`;
      const upcoming = isUpcoming(event);
      const venueKey = event.venue === CITIES[event.city].name.en ? "events.venueUnknown" : `${prefix}.venue`;
      return `<article class="pg-card events-card${upcoming ? " is-upcoming" : ""}">
        <div class="events-card-top">
          <h3>${label(`${prefix}.city`)}</h3>
          <span class="events-badge">${label(upcoming ? "events.upcoming" : "events.past")}</span>
        </div>
        <p class="events-edition">${label(`${prefix}.title`)}</p>
        <ul class="events-meta">
          <li>${svg("calendar", "ico")}${label(`${prefix}.date`)}</li>
          <li>${svg("pin", "ico")}${label(venueKey)}</li>
        </ul>
        <a class="btn btn-link" href="event.html?id=${encodeURIComponent(event.id)}" data-i18n-aria="${prefix}.detailsAria" aria-label="${esc(t(`${prefix}.detailsAria`))}">
          ${label("events.details")}${svg("arrow", "ico")}
        </a>
      </article>`;
    }).join("");
  }

  statusButtons.forEach((button) => button.addEventListener("click", () => {
    status = button.dataset.expoStatus;
    render();
  }));
  yearSelect.addEventListener("change", () => {
    year = yearSelect.value;
    render();
  });
  document.querySelector("#eventsReset").addEventListener("click", () => {
    status = "all";
    year = "";
    render();
    statusButtons[0].focus();
  });

  addDict(dict);
  onLang(render);
  render();
})();
