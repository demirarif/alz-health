/* exhibitors.html · Exhibitors Directory (Gemini · ALZ Revizyon 1 Ara 2026) */
(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s) => document.querySelector(s);

  H.addDict({
    en: {
      "exhs.docTitle": "Exhibitors · ALZ Health Tourism Expos",
      "exhs.breadcrumb": "Breadcrumb",
      "exhs.home": "Home",
      "exhs.crumb": "Exhibitors",
      "exhs.eyebrow": "Exhibitors · Directory",
      "exhs.title": "Our exhibitors",
      "exhs.lead": "Browse the ALZ directory of hospitals, clinics, health centres and agencies by country, city, treatment or institution type.",
      "exhs.ctaPass": "Get your free pass",
      "exhs.byTreat": "Browse by treatment",
      "exhs.dirTitle": "Exhibitors",
      "exhs.filterAria": "Filter exhibitors",
      "exhs.searchLbl": "Search",
      "exhs.searchPh": "Institution, city, treatment",
      "exhs.countryLbl": "Country",
      "exhs.cityLbl": "City",
      "exhs.serviceLbl": "Treatment / Service",
      "exhs.typeLbl": "Institution type",
      "exhs.allCountries": "All countries",
      "exhs.allCities": "All cities",
      "exhs.allSpecs": "All treatments",
      "exhs.allTypes": "All types",
      "exhs.reset": "Clear filters",
      "exhs.count": "Showing {n} of {total} organisations",
      "exhs.viewProfile": "View profile",
      "exhs.showAll": "View all {n} exhibitors",
      "exhs.showLess": "Show fewer exhibitors",
      "exhs.specOne": "1 specialty",
      "exhs.specsCount": "{n} specialties",
      "exhs.emptyT": "No exhibitors match these filters",
      "exhs.emptyS": "Try broadening your search or clearing one of the filters.",
      "exhs.pastEy": "Across 19 international expos",
      "exhs.pastT": "Our exhibitors across HTE editions",
      "exhs.pastL": "The London 2027 exhibitor list is updated as participating healthcare providers and health tourism agencies confirm their stands.",
      "exhs.ctaT": "Meet participating teams in person in London",
      "exhs.ctaL": "Entry to the QEII Centre expo floor on 5–6 February 2027 is completely free with your QR pass."
    },
    tr: {
      "exhs.docTitle": "Katılımcılar · ALZ Health Tourism Expos",
      "exhs.breadcrumb": "Sayfa yolu",
      "exhs.home": "Anasayfa",
      "exhs.crumb": "Katılımcılar",
      "exhs.eyebrow": "Katılımcılar · Dizin",
      "exhs.title": "Katılımcılarımız",
      "exhs.lead": "ALZ kurum rehberini ülke, şehir, tedavi veya kurum türüne göre filtreleyin.",
      "exhs.ctaPass": "Ücretsiz biletinizi alın",
      "exhs.byTreat": "Tedaviye göre ara",
      "exhs.dirTitle": "Katılımcılar",
      "exhs.filterAria": "Katılımcıları filtrele",
      "exhs.searchLbl": "Ara",
      "exhs.searchPh": "Kurum, şehir, tedavi",
      "exhs.countryLbl": "Ülke",
      "exhs.cityLbl": "Şehir",
      "exhs.serviceLbl": "Tedavi / Hizmet",
      "exhs.typeLbl": "Kurum türü",
      "exhs.allCountries": "Tüm ülkeler",
      "exhs.allCities": "Tüm şehirler",
      "exhs.allSpecs": "Tüm tedaviler",
      "exhs.allTypes": "Tüm türler",
      "exhs.reset": "Filtreleri temizle",
      "exhs.count": "{total} kurumdan {n} tanesi gösteriliyor",
      "exhs.viewProfile": "Profili gör",
      "exhs.showAll": "{n} kurumun tümünü gör",
      "exhs.showLess": "Daha az kurum göster",
      "exhs.specOne": "1 branş",
      "exhs.specsCount": "{n} branş",
      "exhs.emptyT": "Bu filtrelere uyan katılımcı bulunamadı",
      "exhs.emptyS": "Aramanızı genişletmeyi veya filtrelerden birini temizlemeyi deneyin.",
      "exhs.pastEy": "19 uluslararası fuardan seçkiler",
      "exhs.pastT": "Fuarlarımızda yer alan katılımcılarımız",
      "exhs.pastL": "Londra 2027 katılımcı listesi, yeni sağlık kuruluşları ve sağlık turizmi acentelerinin katılımıyla güncellenmektedir.",
      "exhs.ctaT": "Katılımcı ekiplerle Londra’da yüz yüze görüşün",
      "exhs.ctaL": "5–6 Şubat 2027 QEII Centre fuar alanına giriş ücretsiz QR biletinizle tamamen ücretsizdir."
    }
  });

  /* Approved 4 institution types per ALZ plan: hospital, clinic, center, agency */
  const TYPES = {
    hospital: { en: "Hospital", tr: "Hastane" },
    clinic: { en: "Clinic", tr: "Klinik" },
    center: { en: "Health centre", tr: "Sağlık merkezi" },
    agency: { en: "Health tourism agency", tr: "Sağlık turizmi acentesi" }
  };

  const PAST = [
    ["Acıbadem Healthcare Group", "Acıbadem Sağlık Grubu"],
    ["Memorial Healthcare Group", "Memorial Sağlık Grubu"],
    ["Medicana Health Group", "Medicana Sağlık Grubu"],
    ["Medical Park", "Medical Park"],
    ["Liv Hospital", "Liv Hospital"],
    ["Dünyagöz Hospital Group", "Dünyagöz Hastaneler Grubu"],
    ["Okan University Hospital", "Okan Üniversitesi Hastanesi"],
    ["TOBB ETÜ Hospital", "TOBB ETÜ Hastanesi"],
    ["Ankara Güven Hospital", "Ankara Güven Hastanesi"],
    ["Bangkok Hospital", "Bangkok Hospital"],
    ["Lilavati Hospital", "Lilavati Hospital"],
    ["Bezmiâlem Vakıf University Hospital", "Bezmiâlem Vakıf Üniversitesi Hastanesi"],
    ["Moodist Hospital", "Özel Moodist Hastanesi"],
    ["HLC Polyclinic", "Özel HLC Polikliniği"],
    ["İstanbul Dental Center", "İstanbul Dental Center"],
    ["Esteteeth Dental Polyclinic", "Esteteeth Ağız ve Diş Sağlığı"],
    ["İstinye University Hospital", "İstinye Üniversitesi Hastanesi"],
    ["Emsey Hospital", "Emsey Hospital"]
  ];

  const qp = new URLSearchParams(location.search);
  const filters = {
    q: qp.get("q") || "",
    country: qp.get("country") || "",
    city: qp.get("city") || "",
    spec: qp.get("spec") || "",
    type: qp.get("type") || ""
  };

  let expanded = false;
  const previewCount = 12;

  function populateSelects() {
    const all = H.data.HOSPITALS || [];
    const presentSpecs = new Set();
    const countryOpts = new Map();
    const cityOpts = new Map();
    all.forEach((h) => {
      h.specs.forEach((id) => presentSpecs.add(id));
      countryOpts.set(h.country, H.hospitalCountry(h));
      if (!filters.country || h.country === filters.country) cityOpts.set(h.cityKey, H.hospitalCity(h));
    });
    if (!cityOpts.has(filters.city)) filters.city = "";
    const sortLabel = ([, a], [, b]) => a.localeCompare(b, H.lang);

    $("#exhsCountry").innerHTML = `<option value="">${H.esc(H.t("exhs.allCountries"))}</option>` +
      Array.from(countryOpts).sort(sortLabel).map(([k, v]) => `<option value="${H.esc(k)}"${filters.country === k ? " selected" : ""}>${H.esc(H.L(v))}</option>`).join("");

    $("#exhsCity").innerHTML = `<option value="">${H.esc(H.t("exhs.allCities"))}</option>` +
      Array.from(cityOpts).sort(sortLabel).map(([k, v]) => `<option value="${H.esc(k)}"${filters.city === k ? " selected" : ""}>${H.esc(H.L(v))}</option>`).join("");

    const specList = (H.data.SPECS || []).filter((s) => !presentSpecs.size || presentSpecs.has(s.id));
    $("#exhsSpec").innerHTML = `<option value="">${H.esc(H.t("exhs.allSpecs"))}</option>` +
      specList.map((s) => `<option value="${H.esc(s.id)}"${filters.spec === s.id ? " selected" : ""}>${H.esc(H.L(s.name))}</option>`).join("");

    $("#exhsType").innerHTML = `<option value="">${H.esc(H.t("exhs.allTypes"))}</option>` +
      Object.entries(TYPES).map(([k, v]) => `<option value="${H.esc(k)}"${filters.type === k ? " selected" : ""}>${H.esc(H.L(v))}</option>`).join("");

    $("#exhsQ").value = filters.q;
  }

  function renderCards() {
    const all = H.data.HOSPITALS || [];
    const q = H.hospitalSearch(filters.q.trim());
    const list = all.filter((h) => {
      if (filters.country && h.country !== filters.country) return false;
      if (filters.city && h.cityKey !== filters.city) return false;
      if (filters.spec && !(h.specs || []).includes(filters.spec)) return false;
      if (filters.type && h.type !== filters.type) return false;
      if (q) {
        const specText = (h.specs || []).map((id) => {
          const sp = H.data.SPEC[id];
          return sp ? `${sp.name.en} ${sp.name.tr}` : id;
        }).join(" ");
        const typeObj = TYPES[h.type];
        const typeText = typeObj ? `${typeObj.en} ${typeObj.tr}` : "";
        const hay = H.hospitalSearch([h.name, h.nameEn, h.short, h.city.en, h.city.tr, typeText, specText].filter(Boolean).join(" "));
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const hasActive = !!(filters.q || filters.country || filters.city || filters.spec || filters.type);
    $("#exhsReset").hidden = !hasActive;
    const shown = expanded || hasActive ? list : list.slice(0, previewCount);
    $("#exhsCount").textContent = H.fill(H.t("exhs.count"), { n: shown.length, total: all.length });
    const more = $("#exhsMore");
    more.parentElement.hidden = hasActive || list.length <= previewCount;
    more.setAttribute("aria-expanded", String(expanded));
    more.textContent = H.fill(H.t(expanded ? "exhs.showLess" : "exhs.showAll"), { n: list.length });

    const grid = $("#exhsGrid");
    const empty = $("#exhsEmpty");
    if (!list.length) {
      grid.innerHTML = "";
      empty.hidden = false;
    } else {
      empty.hidden = true;
      grid.innerHTML = shown.map((h) => {
        const realSpecs = (h.specs || []).filter((id) => Boolean(H.data.SPEC[id]));
        const shownSpecs = realSpecs.slice(0, 4);
        const extra = realSpecs.length - shownSpecs.length;
        return `<article class="pg-card exh-item">
          <div class="exh-media">
            ${H.hospitalMedia(h)}
            <span class="exh-brand-badge">${H.svg("building", "ico")}<span>${H.esc(H.hospitalShort(h))}</span></span>
            <span class="exh-type-pill">${H.esc(H.L(TYPES[h.type] || TYPES.hospital))}</span>
          </div>
          <div class="exh-body">
            <h3>${H.esc(H.hospitalName(h))}</h3>
            <p class="exh-loc">${H.svg("pin", "ico")}<span>${H.esc(H.L(h.city))}</span></p>
            <div class="exh-tags">
              ${shownSpecs.map((id) => `<span class="exh-tag">${H.esc(H.L(H.data.SPEC[id]?.name || id))}</span>`).join("")}
              ${extra > 0 ? `<span class="exh-tag more">+${extra}</span>` : ""}
            </div>
            <div class="exh-foot">
              <span class="exh-loc">${H.esc(realSpecs.length === 1 ? H.t("exhs.specOne") : H.t("exhs.specsCount").replace("{n}", String(realSpecs.length)))}</span>
              <a class="btn btn-sec" href="/exhibitor?id=${encodeURIComponent(h.id)}"><span>${H.esc(H.t("exhs.viewProfile"))}</span>${H.svg("arrow", "gl")}</a>
            </div>
          </div>
        </article>`;
      }).join("");
    }

    $("#exhsPastList").innerHTML = PAST.map(([en, tr]) => `<li>${H.esc(H.lang === "tr" ? tr : en)}</li>`).join("");
  }

  function resetFilters() {
    filters.q = ""; filters.country = ""; filters.city = ""; filters.spec = ""; filters.type = "";
    populateSelects();
    renderCards();
  }

  $("#exhsQ").addEventListener("input", (e) => { filters.q = e.target.value; renderCards(); });
  $("#exhsCountry").addEventListener("change", (e) => { filters.country = e.target.value; populateSelects(); renderCards(); });
  $("#exhsCity").addEventListener("change", (e) => { filters.city = e.target.value; renderCards(); });
  $("#exhsSpec").addEventListener("change", (e) => { filters.spec = e.target.value; renderCards(); });
  $("#exhsType").addEventListener("change", (e) => { filters.type = e.target.value; renderCards(); });
  $("#exhsMore").addEventListener("click", () => { expanded = !expanded; renderCards(); });
  $("#exhsReset").addEventListener("click", resetFilters);
  $("#exhsEmptyReset").addEventListener("click", resetFilters);

  function renderAll() {
    populateSelects();
    renderCards();
  }

  renderAll();
  H.onLang(renderAll);
})();
