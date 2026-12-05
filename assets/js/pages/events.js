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
      "events.eyebrow": "Expo calendar", "events.crumb": "Expos", "events.title": "Health Tourism Expos",
      "events.lead": "Find your next expo or explore past editions across Europe and Asia.",
      "events.next": "Explore London 2027", "events.calendar": "Find an expo",
      "events.status": "Expo status", "events.all": "All expos",
      "events.upcoming": "Upcoming", "events.past": "Past",
      "events.tagUp": "UPCOMING", "events.tagPast": "PAST",
      "events.groupUp": "Upcoming 2027 expos", "events.groupPast": "Past editions",
      "events.freePass": "Free pass",
      "events.year": "Year", "events.allYears": "All years",
      "events.count": "{n} expos", "events.one": "1 expo", "events.details": "Expo details",
      "events.detailsAria": "Expo details: {name}", "events.venueUnknown": "Venue details unavailable",
      "events.empty": "No expos match these filters", "events.reset": "Reset filters"
    },
    tr: {
      "events.docTitle": "Sağlık Turizmi Fuarları · ALZ International",
      "events.breadcrumb": "Sayfa yolu", "events.home": "Ana sayfa",
      "events.eyebrow": "Fuar takvimi", "events.crumb": "Fuarlar", "events.title": "Sağlık Turizmi Fuarları",
      "events.lead": "Sıradaki fuarınızı bulun veya geçmiş edisyonları inceleyin.",
      "events.next": "Londra 2027’yi keşfedin", "events.calendar": "Fuar bulun",
      "events.status": "Fuar durumu", "events.all": "Tümü",
      "events.upcoming": "Yaklaşan", "events.past": "Geçmiş",
      "events.tagUp": "YAKLAŞAN", "events.tagPast": "GEÇMİŞ",
      "events.groupUp": "Yaklaşan 2027 fuarları", "events.groupPast": "Geçmiş fuarlar",
      "events.freePass": "Ücretsiz bilet",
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
      const rawShort = event.short ? event.short[lang] : "";
      const pillDate = rawShort && !rawShort.includes(String(event.year))
        ? `${rawShort} ${event.year}`
        : event.dates[lang];
      dict[lang][`${prefix}.city`] = CITIES[event.city].name[lang];
      dict[lang][`${prefix}.title`] = event.edition[lang];
      dict[lang][`${prefix}.date`] = event.dates[lang];
      dict[lang][`${prefix}.shortDate`] = pillDate;
      dict[lang][`${prefix}.venue`] = event.venue;
      dict[lang][`${prefix}.alt`] = event.mediaAlt[lang];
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

  function cardHTML(event, featured = false) {
    const prefix = `events.card.${event.id}`;
    const upcoming = isUpcoming(event);
    const venueKey = event.venue === CITIES[event.city].name.en ? "events.venueUnknown" : `${prefix}.venue`;
    const cls = `pg-card events-card${upcoming ? " is-upcoming" : " is-past"}${featured ? " is-featured" : ""}`;
    return `<article class="${cls}">
      <a class="events-media" href="/event?id=${encodeURIComponent(event.id)}" tabindex="-1" aria-hidden="true">
        <img src="${esc(event.cardImg)}" alt="${esc(t(`${prefix}.alt`))}" width="800" height="450">
        <span class="events-tag ${upcoming ? "up" : "past"}">${label(upcoming ? "events.tagUp" : "events.tagPast")}</span>
        <span class="events-date-pill">${svg("calendar", "ico")}${label(`${prefix}.shortDate`)}</span>
      </a>
      <div class="events-body">
        <div class="events-card-top">
          <h3>${label(`${prefix}.city`)}</h3>
          <span class="events-yr">${event.year}</span>
        </div>
        <p class="events-edition">${label(`${prefix}.title`)}</p>
        <ul class="events-meta">
          <li>${svg("calendar", "ico")}${label(`${prefix}.date`)}</li>
          <li>${svg("pin", "ico")}${label(venueKey)}</li>
        </ul>
        <div class="events-actions">
          ${event.id === "london" && upcoming ? `<a class="btn btn-cta btn-sm" href="/free-pass">${label("events.freePass")}${svg("arrow", "gl")}</a>` : ""}
          <a class="${event.id === "dus" ? "btn btn-cta btn-sm" : "btn btn-link"}" href="/event?id=${encodeURIComponent(event.id)}" data-i18n-aria="${prefix}.detailsAria" aria-label="${esc(t(`${prefix}.detailsAria`))}">
            ${label(event.id === "dus" ? "ev.details" : "events.details")}${svg("arrow", "ico")}
          </a>
        </div>
      </div>
    </article>`;
  }

  function gridClass(len) {
    if (len === 1) return "events-subgrid is-single";
    if (len === 2 || len === 4) return "pg-grid c2 events-subgrid";
    return "pg-grid c3 events-subgrid";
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

    if (!matches.length) {
      grid.className = "events-stack";
      grid.innerHTML = "";
      return;
    }

    const upMatches = matches.filter(isUpcoming);
    const pastMatches = matches.filter((e) => !isUpcoming(e));

    if (status === "all" && !year && upMatches.length && pastMatches.length) {
      grid.className = "events-stack";
      grid.innerHTML = `
        <div class="events-group">
          <div class="events-group-head">
            <h3 class="events-group-title">${label("events.groupUp")}</h3>
            <span class="events-group-pill is-up">${upMatches.length}</span>
          </div>
          <div class="pg-grid c2 events-subgrid">${upMatches.map((e) => cardHTML(e, true)).join("")}</div>
        </div>
        <div class="events-group">
          <div class="events-group-head">
            <h3 class="events-group-title">${label("events.groupPast")}</h3>
            <span class="events-group-pill">${pastMatches.length}</span>
          </div>
          <div class="pg-grid c3 events-subgrid">${pastMatches.map((e) => cardHTML(e, false)).join("")}</div>
        </div>`;
    } else {
      grid.className = gridClass(matches.length);
      grid.innerHTML = matches.map((e) => cardHTML(e, matches.length <= 2)).join("");
    }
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
