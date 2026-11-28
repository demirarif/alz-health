/* exhibitors.html · Participating Hospitals Directory (Gemini · G3) */
(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s) => document.querySelector(s);

  H.addDict({
    en: {
      "exhs.docTitle": "Exhibitors · ALZ Health Tourism Expos",
      "exhs.breadcrumb": "Breadcrumb",
      "exhs.home": "Home",
      "exhs.crumb": "Exhibitors",
      "exhs.eyebrow": "London 2027 · Participating hospitals",
      "exhs.title": "Meet our participating hospitals and clinics",
      "exhs.lead": "Filter accredited hospitals and specialist centres by country, city, treatment or institution type. Visit their profiles to explore services before meeting them face to face in London.",
      "exhs.ctaPass": "Get your free pass",
      "exhs.byTreat": "Browse by treatment",
      "exhs.dirTitle": "Exhibitor directory",
      "exhs.filterAria": "Filter exhibitors",
      "exhs.searchLbl": "Search",
      "exhs.searchPh": "Hospital, city or treatment…",
      "exhs.countryLbl": "Country",
      "exhs.cityLbl": "City",
      "exhs.serviceLbl": "Treatment / Service",
      "exhs.typeLbl": "Institution type",
      "exhs.allCountries": "All countries",
      "exhs.allCities": "All cities",
      "exhs.allSpecs": "All treatments",
      "exhs.allTypes": "All types",
      "exhs.reset": "Clear filters",
      "exhs.count": "Showing {n} of {total} featured exhibitors",
      "exhs.viewProfile": "View profile",
      "exhs.specOne": "1 specialty",
      "exhs.specsCount": "{n} specialties",
      "exhs.emptyT": "No exhibitors match these filters",
      "exhs.emptyS": "Try broadening your search or clearing one of the filters.",
      "exhs.pastEy": "Across 19 international expos",
      "exhs.pastT": "Leading institutions that have exhibited at HTE",
      "exhs.pastL": "The London 2027 exhibitor list is updated continuously as new hospitals confirm their participation.",
      "exhs.ctaT": "Meet these hospital teams in person in London",
      "exhs.ctaL": "Entry to the QEII Centre expo floor on 5–6 February 2027 is completely free with your QR pass."
    },
    tr: {
      "exhs.docTitle": "Katılımcılar · ALZ Health Tourism Expos",
      "exhs.breadcrumb": "Sayfa yolu",
      "exhs.home": "Anasayfa",
      "exhs.crumb": "Katılımcılar",
      "exhs.eyebrow": "Londra 2027 · Katılımcı hastaneler",
      "exhs.title": "Katılımcı hastane ve klinikleri keşfedin",
      "exhs.lead": "Akredite hastane ve uzmanlık merkezlerini ülke, şehir, tedavi veya kurum türüne göre filtreleyin. Londra'da yüz yüze görüşmeden önce profillerini inceleyin.",
      "exhs.ctaPass": "Ücretsiz biletinizi alın",
      "exhs.byTreat": "Tedaviye göre ara",
      "exhs.dirTitle": "Katılımcı rehberi",
      "exhs.filterAria": "Katılımcıları filtrele",
      "exhs.searchLbl": "Ara",
      "exhs.searchPh": "Hastane, şehir veya tedavi…",
      "exhs.countryLbl": "Ülke",
      "exhs.cityLbl": "Şehir",
      "exhs.serviceLbl": "Tedavi / Hizmet",
      "exhs.typeLbl": "Kurum türü",
      "exhs.allCountries": "Tüm ülkeler",
      "exhs.allCities": "Tüm şehirler",
      "exhs.allSpecs": "Tüm tedaviler",
      "exhs.allTypes": "Tüm türler",
      "exhs.reset": "Filtreleri temizle",
      "exhs.count": "{total} öne çıkan katılımcıdan {n} tanesi gösteriliyor",
      "exhs.viewProfile": "Profili gör",
      "exhs.specOne": "1 branş",
      "exhs.specsCount": "{n} branş",
      "exhs.emptyT": "Bu filtrelere uyan katılımcı bulunamadı",
      "exhs.emptyS": "Aramanızı genişletmeyi veya filtrelerden birini temizlemeyi deneyin.",
      "exhs.pastEy": "19 uluslararası fuardan seçkiler",
      "exhs.pastT": "HTE fuarlarında yer alan önde gelen kurumlar",
      "exhs.pastL": "Londra 2027 katılımcı listesi, yeni hastanelerin katılımıyla sürekli güncellenmektedir.",
      "exhs.ctaT": "Bu hastane ekipleriyle Londra'da yüz yüze görüşün",
      "exhs.ctaL": "5–6 Şubat 2027 QEII Centre fuar alanına giriş ücretsiz QR biletinizle tamamen ücretsizdir."
    }
  });

  const META = {
    acibadem: { country: "tr", city: "istanbul", type: "group", badge: "ACIBADEM" },
    liv: { country: "tr", city: "istanbul", type: "group", badge: "LIV HOSPITAL" },
    dunyagoz: { country: "tr", city: "istanbul", type: "specialty", badge: "DÜNYAGÖZ" },
    bangkok: { country: "th", city: "bangkok", type: "group", badge: "BANGKOK HOSPITAL" },
    lilavati: { country: "in", city: "mumbai", type: "hospital", badge: "LILAVATI" },
    bezmialem: { country: "tr", city: "istanbul", type: "university", badge: "BEZMİÂLEM" }
  };

  const COUNTRIES = {
    tr: { en: "Türkiye", tr: "Türkiye" },
    th: { en: "Thailand", tr: "Tayland" },
    in: { en: "India", tr: "Hindistan" }
  };

  const CITIES = {
    istanbul: { en: "Istanbul", tr: "İstanbul" },
    bangkok: { en: "Bangkok", tr: "Bangkok" },
    mumbai: { en: "Mumbai", tr: "Mumbai" }
  };

  const TYPES = {
    group: { en: "Hospital Group", tr: "Hastane Grubu" },
    hospital: { en: "Multi-specialty Hospital", tr: "Genel Hastane" },
    specialty: { en: "Specialty Hospital", tr: "Dal Hastanesi" },
    university: { en: "University Hospital", tr: "Üniversite Hastanesi" }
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

  function populateSelects() {
    $("#exhsCountry").innerHTML = `<option value="">${H.esc(H.t("exhs.allCountries"))}</option>` +
      Object.entries(COUNTRIES).map(([k, v]) => `<option value="${k}"${filters.country === k ? " selected" : ""}>${H.esc(H.L(v))}</option>`).join("");

    $("#exhsCity").innerHTML = `<option value="">${H.esc(H.t("exhs.allCities"))}</option>` +
      Object.entries(CITIES).map(([k, v]) => `<option value="${k}"${filters.city === k ? " selected" : ""}>${H.esc(H.L(v))}</option>`).join("");

    $("#exhsSpec").innerHTML = `<option value="">${H.esc(H.t("exhs.allSpecs"))}</option>` +
      (H.data.SPECS || []).map((s) => `<option value="${s.id}"${filters.spec === s.id ? " selected" : ""}>${H.esc(H.L(s.name))}</option>`).join("");

    $("#exhsType").innerHTML = `<option value="">${H.esc(H.t("exhs.allTypes"))}</option>` +
      Object.entries(TYPES).map(([k, v]) => `<option value="${k}"${filters.type === k ? " selected" : ""}>${H.esc(H.L(v))}</option>`).join("");

    $("#exhsQ").value = filters.q;
  }

  function renderCards() {
    const all = H.data.HOSPITALS || [];
    const q = filters.q.trim().toLowerCase();
    const list = all.filter((h) => {
      const m = META[h.id] || { country: "tr", city: "istanbul", type: "hospital", badge: h.name };
      if (filters.country && m.country !== filters.country) return false;
      if (filters.city && m.city !== filters.city) return false;
      if (filters.spec && !(h.specs || []).includes(filters.spec)) return false;
      if (filters.type && m.type !== filters.type) return false;
      if (q) {
        const specText = (h.specs || []).map((id) => {
          const sp = H.data.SPEC[id];
          return sp ? `${sp.name.en} ${sp.name.tr}` : id;
        }).join(" ");
        const hay = `${h.name} ${h.city.en} ${h.city.tr} ${specText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const hasActive = !!(filters.q || filters.country || filters.city || filters.spec || filters.type);
    $("#exhsReset").hidden = !hasActive;
    $("#exhsCount").textContent = H.t("exhs.count").replace("{n}", String(list.length)).replace("{total}", String(all.length));

    const grid = $("#exhsGrid");
    const empty = $("#exhsEmpty");
    if (!list.length) {
      grid.innerHTML = "";
      empty.hidden = false;
    } else {
      empty.hidden = true;
      grid.innerHTML = list.map((h) => {
        const m = META[h.id] || { type: "hospital", badge: h.name };
        const shownSpecs = (h.specs || []).slice(0, 4);
        const extra = (h.specs || []).length - shownSpecs.length;
        return `<article class="pg-card exh-item">
          <div class="exh-media">
            <img src="${H.esc(h.img)}" alt="${H.esc(h.name)} — ${H.esc(H.L(h.city))}" width="800" height="500" loading="lazy">
            <span class="exh-brand-badge">${H.svg("building", "ico")}<span>${H.esc(m.badge)}</span></span>
            <span class="exh-type-pill">${H.esc(H.L(TYPES[m.type]))}</span>
          </div>
          <div class="exh-body">
            <h3>${H.esc(h.name)}</h3>
            <p class="exh-loc">${H.svg("pin", "ico")}<span>${H.esc(H.L(h.city))}</span></p>
            <div class="exh-tags">
              ${shownSpecs.map((id) => `<span class="exh-tag">${H.esc(H.L(H.data.SPEC[id]?.name || id))}</span>`).join("")}
              ${extra > 0 ? `<span class="exh-tag more">+${extra}</span>` : ""}
            </div>
            <div class="exh-foot">
              <span class="exh-loc">${H.esc((h.specs || []).length === 1 ? H.t("exhs.specOne") : H.t("exhs.specsCount").replace("{n}", String((h.specs || []).length)))}</span>
              <a class="btn btn-sec" href="exhibitor.html?id=${encodeURIComponent(h.id)}"><span>${H.esc(H.t("exhs.viewProfile"))}</span>${H.svg("arrow", "gl")}</a>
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
  $("#exhsCountry").addEventListener("change", (e) => { filters.country = e.target.value; renderCards(); });
  $("#exhsCity").addEventListener("change", (e) => { filters.city = e.target.value; renderCards(); });
  $("#exhsSpec").addEventListener("change", (e) => { filters.spec = e.target.value; renderCards(); });
  $("#exhsType").addEventListener("change", (e) => { filters.type = e.target.value; renderCards(); });
  $("#exhsReset").addEventListener("click", resetFilters);
  $("#exhsEmptyReset").addEventListener("click", resetFilters);

  function renderAll() {
    populateSelects();
    renderCards();
  }

  renderAll();
  H.onLang(renderAll);
})();
