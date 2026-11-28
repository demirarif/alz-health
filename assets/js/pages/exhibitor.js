/* exhibitor.html · Exhibitor Profile Template (Gemini · G4) */
(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s) => document.querySelector(s);

  H.addDict({
    en: {
      "exhp.docTitle": "Exhibitor Profile · ALZ Health Tourism Expos",
      "exhp.breadcrumb": "Breadcrumb",
      "exhp.home": "Home",
      "exhp.exhibitors": "Exhibitors",
      "exhp.eyebrow": "London 2027 · Participating institution",
      "exhp.ctaPass": "Get your free pass",
      "exhp.aboutEy": "Institution profile",
      "exhp.aboutT": "About {name}",
      "exhp.infoTitle": "Institution information",
      "exhp.infoCountry": "Country",
      "exhp.infoCity": "City",
      "exhp.infoType": "Institution type",
      "exhp.infoSpecs": "Specialties",
      "exhp.infoExpo": "Upcoming expo",
      "exhp.infoExpoVal": "London 2027 · 5–6 February · QEII Centre",
      "exhp.treatEy": "Featured treatments",
      "exhp.treatT": "Specialties represented at the expo",
      "exhp.treatL": "Select any specialty to view all participating hospitals offering that treatment.",
      "exhp.viewSpec": "Explore specialty",
      "exhp.broEy": "Downloads",
      "exhp.broT": "Brochures & patient guides",
      "exhp.broL": "Sample information sheets for preview ahead of the London 2027 expo.",
      "exhp.bro1": "Institution Overview Brochure",
      "exhp.bro1s": "Demo summary · PDF / Text preview",
      "exhp.bro2": "International Patient Treatment Guide",
      "exhp.bro2s": "Demo summary · Preparation & process",
      "exhp.dl": "Download (demo)",
      "exhp.voEy": "Exhibitor voices",
      "exhp.voT": "Heard on the HTE show floor",
      "exhp.otherEy": "Keep exploring",
      "exhp.otherT": "Other participating hospitals",
      "exhp.allExh": "All exhibitors",
      "exhp.viewProfile": "View profile"
    },
    tr: {
      "exhp.docTitle": "Katılımcı Profili · ALZ Health Tourism Expos",
      "exhp.breadcrumb": "Sayfa yolu",
      "exhp.home": "Anasayfa",
      "exhp.exhibitors": "Katılımcılar",
      "exhp.eyebrow": "Londra 2027 · Katılımcı kurum",
      "exhp.ctaPass": "Ücretsiz biletinizi alın",
      "exhp.aboutEy": "Kurum profili",
      "exhp.aboutT": "{name} hakkında",
      "exhp.infoTitle": "Katılımcı bilgileri",
      "exhp.infoCountry": "Ülke",
      "exhp.infoCity": "Şehir",
      "exhp.infoType": "Kurum türü",
      "exhp.infoSpecs": "Branş sayısı",
      "exhp.infoExpo": "Yaklaşan fuar",
      "exhp.infoExpoVal": "Londra 2027 · 5–6 Şubat · QEII Centre",
      "exhp.treatEy": "Öne çıkan tedaviler",
      "exhp.treatT": "Fuarda sunulan branşlar",
      "exhp.treatL": "Bu tedaviyi sunan tüm katılımcı hastaneleri görmek için bir branşa tıklayın.",
      "exhp.viewSpec": "Branşı incele",
      "exhp.broEy": "Dokümanlar",
      "exhp.broT": "Broşürler ve hasta rehberleri",
      "exhp.broL": "Londra 2027 fuarı öncesi önizleme için örnek tanıtım dokümanları.",
      "exhp.bro1": "Kurum Tanıtım Broşürü",
      "exhp.bro1s": "Demo özet · PDF / Metin önizleme",
      "exhp.bro2": "Uluslararası Hasta Tedavi Rehberi",
      "exhp.bro2s": "Demo özet · Hazırlık ve süreç",
      "exhp.dl": "İndir (demo)",
      "exhp.voEy": "Katılımcı görüşleri",
      "exhp.voT": "HTE fuar alanından",
      "exhp.otherEy": "Keşfetmeye devam edin",
      "exhp.otherT": "Diğer katılımcı hastaneler",
      "exhp.allExh": "Tüm katılımcılar",
      "exhp.viewProfile": "Profili gör"
    }
  });

  const EXTRA = {
    acibadem: {
      country: { en: "Türkiye", tr: "Türkiye" },
      cityOnly: { en: "Istanbul", tr: "İstanbul" },
      type: { en: "Private Hospital Group", tr: "Özel Hastane Grubu" },
      badge: "ACIBADEM",
      p2: {
        en: "Acıbadem serves international patients across multidisciplinary centres covering oncology, cardiology, fertility, aesthetic surgery, hair transplantation and comprehensive check-ups, backed by dedicated international patient coordination teams.",
        tr: "Acıbadem; onkoloji, kardiyoloji, tüp bebek, estetik cerrahi, saç ekimi ve kapsamlı check-up alanlarındaki multidisipliner merkezleri ve uluslararası hasta koordinasyon ekipleriyle dünyanın dört bir yanından hastalara hizmet verir."
      }
    },
    liv: {
      country: { en: "Türkiye", tr: "Türkiye" },
      cityOnly: { en: "Istanbul", tr: "İstanbul" },
      type: { en: "Multi-specialty Hospital Group", tr: "Çok Branşlı Hastane Grubu" },
      badge: "LIV HOSPITAL",
      p2: {
        en: "Liv Hospital focuses on advanced surgical disciplines including organ transplantation, oncology, orthopaedics, neurosurgery, bariatric procedures and regenerative medicine with personalised international patient pathways.",
        tr: "Liv Hospital; organ nakli, onkoloji, ortopedi, beyin ve sinir cerrahisi, bariatrik cerrahi ve rejeneratif tıp gibi ileri cerrahi alanlarda kişiye özel uluslararası hasta süreçleri sunar."
      }
    },
    dunyagoz: {
      country: { en: "Türkiye", tr: "Türkiye" },
      cityOnly: { en: "Istanbul", tr: "İstanbul" },
      type: { en: "Specialty Eye Hospital Group", tr: "Göz Sağlığı Dal Hastanesi Grubu" },
      badge: "DÜNYAGÖZ",
      p2: {
        en: "Dedicated exclusively to eye health, Dünyagöz brings together diagnostics, laser refractive surgery, cataract and smart lens procedures, and subspecialty retinal care for international visitors.",
        tr: "Yalnızca göz sağlığına odaklanan Dünyagöz; ileri tanı, lazer refraktif cerrahi, katarakt ve akıllı mercek uygulamaları ile retina alanlarında uluslararası hastalara hizmet verir."
      }
    },
    bangkok: {
      country: { en: "Thailand", tr: "Tayland" },
      cityOnly: { en: "Bangkok", tr: "Bangkok" },
      type: { en: "International Hospital Group", tr: "Uluslararası Hastane Grubu" },
      badge: "BANGKOK HOSPITAL",
      p2: {
        en: "One of Southeast Asia's established medical centres, Bangkok Hospital offers cardiology, neurology, orthopaedics, preventive check-ups and rehabilitation services tailored to international patients.",
        tr: "Güneydoğu Asya'nın köklü sağlık merkezlerinden Bangkok Hospital; kardiyoloji, nöroloji, ortopedi, önleyici check-up ve rehabilitasyon alanlarında uluslararası hastalara kapsamlı bakım sunar."
      }
    },
    lilavati: {
      country: { en: "India", tr: "Hindistan" },
      cityOnly: { en: "Mumbai", tr: "Mumbai" },
      type: { en: "Multi-specialty Tertiary Hospital", tr: "Üçüncü Basamak Genel Hastane" },
      badge: "LILAVATI",
      p2: {
        en: "Lilavati Hospital & Research Centre in Mumbai is recognised for tertiary cardiac care, orthopaedics, oncology, urology and organ transplantation with dedicated international patient support.",
        tr: "Mumbai'deki Lilavati Hastanesi ve Araştırma Merkezi; kardiyoloji, ortopedi, onkoloji, üroloji ve organ nakli alanlarında uluslararası hasta desteğiyle tanınmaktadır."
      }
    },
    bezmialem: {
      country: { en: "Türkiye", tr: "Türkiye" },
      cityOnly: { en: "Istanbul", tr: "İstanbul" },
      type: { en: "University Hospital", tr: "Üniversite Hastanesi" },
      badge: "BEZMİÂLEM",
      p2: {
        en: "Rooted in academic medicine in Istanbul, Bezmiâlem Vakıf University Hospital combines dental care, neurology, gynaecology, check-ups and rehabilitation with research-led clinical protocols.",
        tr: "İstanbul'daki akademik tıp geleneğiyle Bezmiâlem Vakıf Üniversitesi Hastanesi; diş sağlığı, nöroloji, kadın hastalıkları, check-up ve rehabilitasyon hizmetlerini bilimsel protokollerle sunar."
      }
    }
  };

  function getHospital() {
    const qp = new URLSearchParams(location.search);
    const id = qp.get("id") || "acibadem";
    return H.data.HOSP[id] || (H.data.HOSPITALS || [])[0];
  }

  function downloadDemoBrochure(hospital, which) {
    const label = which === 1 ? H.t("exhp.bro1") : H.t("exhp.bro2");
    const specs = (hospital.specs || []).map((id) => H.L(H.data.SPEC[id]?.name || id)).join(", ");
    const text = [
      `ALZ HEALTH TOURISM EXPOS — LONDON 2027 (DEMO BROCHURE)`,
      `=======================================================`,
      `Institution : ${hospital.name}`,
      `Location    : ${H.L(hospital.city)}`,
      `Document    : ${label}`,
      `Specialties : ${specs}`,
      `Event       : 4th London International Health Tourism Expo (5–6 February 2027 · QEII Centre, Westminster)`,
      `Contact ALZ : +90 312 219 02 00 | info@alzgrup.com.tr`,
      ``,
      `Note: This is a demo preview file. Official hospital brochures will be provided by the exhibitor.`
    ].join("\n");
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${hospital.id}-${which === 1 ? "overview" : "patient-guide"}-demo.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function render() {
    const h = getHospital();
    if (!h) return;
    const ex = EXTRA[h.id] || EXTRA.acibadem;
    document.title = `${h.name} · ALZ Health Tourism Expos`;

    $("#exhpHero").innerHTML = `
      <div class="exhp-hero-copy">
        <nav class="crumbs" data-i18n-aria="exhp.breadcrumb" aria-label="${H.esc(H.t("exhp.breadcrumb"))}">
          <a href="index.html">${H.esc(H.t("exhp.home"))}</a><span aria-hidden="true">/</span>
          <a href="exhibitors.html">${H.esc(H.t("exhp.exhibitors"))}</a><span aria-hidden="true">/</span>
          <span aria-current="page">${H.esc(h.name)}</span>
        </nav>
        <span class="exhp-logo-pill">${H.svg("building", "ico")}<span>${H.esc(ex.badge)}</span></span>
        <p class="eyebrow on-dark">${H.esc(H.t("exhp.eyebrow"))}</p>
        <h1 id="pgTitle">${H.esc(h.name)}</h1>
        <p class="exhp-loc-row">
          <span>${H.svg("pin", "ico")}${H.esc(H.L(h.city))}</span>
          <span>${H.svg("verified", "ico")}${H.esc(H.L(ex.type))}</span>
        </p>
        <div class="actions">
          <a class="btn btn-cta" href="free-pass.html"><span>${H.esc(H.t("exhp.ctaPass"))}</span>${H.svg("arrow", "gl")}</a>
          <a class="btn btn-sec wa" data-wa href="https://wa.me/" target="_blank" rel="noopener">${H.svg("whatsapp", "ico")}<span>${H.esc(H.t("wa.tip"))}</span></a>
        </div>
      </div>
      <figure class="exhp-hero-media ticks">
        <img src="${H.esc(h.img)}" alt="${H.esc(h.name)} — ${H.esc(H.L(h.city))}" width="1000" height="625">
        ${h.credit ? `<figcaption class="exhp-credit">${H.esc(h.credit)}</figcaption>` : ""}
      </figure>`;

    /* Re-apply WhatsApp href on freshly rendered anchor */
    const waAnchor = $("#exhpHero [data-wa]");
    const globalWa = document.querySelector(".wa-fab[data-wa]");
    if (waAnchor && globalWa) waAnchor.href = globalWa.href;

    $("#exhpAboutTitle").textContent = H.t("exhp.aboutT").replace("{name}", h.name);
    $("#exhpAboutBody").innerHTML = `<p>${H.esc(H.L(ex.p2))}</p><p>${H.esc(H.L(h.about))}</p>`;

    /* Institution info: STRICTLY NO stand location and NO languages list */
    $("#exhpInfoCard").innerHTML = `
      <h3>${H.esc(H.t("exhp.infoTitle"))}</h3>
      <dl class="exhp-dl">
        <div><dt>${H.esc(H.t("exhp.infoCountry"))}</dt><dd>${H.esc(H.L(ex.country))}</dd></div>
        <div><dt>${H.esc(H.t("exhp.infoCity"))}</dt><dd>${H.esc(H.L(ex.cityOnly))}</dd></div>
        <div><dt>${H.esc(H.t("exhp.infoType"))}</dt><dd>${H.esc(H.L(ex.type))}</dd></div>
        <div><dt>${H.esc(H.t("exhp.infoSpecs"))}</dt><dd>${H.esc(String((h.specs || []).length))}</dd></div>
        <div><dt>${H.esc(H.t("exhp.infoExpo"))}</dt><dd>${H.esc(H.t("exhp.infoExpoVal"))}</dd></div>
      </dl>`;

    $("#exhpTreatGrid").innerHTML = (h.specs || []).map((id) => {
      const sp = H.data.SPEC[id];
      const name = sp ? H.L(sp.name) : id;
      return `<a class="pg-card exhp-spec-card" href="treatments.html?spec=${encodeURIComponent(id)}">
        <span class="ic">${H.svg(id, "ico")}</span>
        <div><strong>${H.esc(name)}</strong><span class="exhp-spec-link">${H.esc(H.t("exhp.viewSpec"))}${H.svg("arrow", "gl")}</span></div>
      </a>`;
    }).join("");

    $("#exhpBroList").innerHTML = [1, 2].map((n) => `
      <div class="pg-card exhp-bro">
        <div class="exhp-bro-meta">
          <span class="exhp-bro-ic">${H.svg("badge", "ico")}</span>
          <div><strong>${H.esc(H.t(`exhp.bro${n}`))}</strong><small>${H.esc(H.t(`exhp.bro${n}s`))}</small></div>
        </div>
        <button class="btn btn-sec btn-sm" type="button" data-bro="${n}"><span>${H.esc(H.t("exhp.dl"))}</span></button>
      </div>`).join("");

    /* Match VOICES if available, else show curated HTE floor quote */
    const voices = H.data.VOICES || [];
    const match = voices.find((v) => v.id === h.id || H.L(v.name).toLowerCase().includes(h.name.toLowerCase())) || voices[0];
    if (match) {
      $("#exhpVoiceBox").innerHTML = `
        <figure class="pg-card voice">
          <img src="${H.esc(match.img)}" alt="${H.esc(H.L(match.name))}" width="800" height="500">
          <blockquote>“${H.esc(H.L(match.quote))}”</blockquote>
          <figcaption>${H.esc(H.L(match.name))}</figcaption>
        </figure>`;
    }

    const others = (H.data.HOSPITALS || []).filter((x) => x.id !== h.id).slice(0, 3);
    $("#exhpOtherGrid").innerHTML = others.map((o) => `
      <a class="pg-card exhp-other-card" href="exhibitor.html?id=${encodeURIComponent(o.id)}">
        <img src="${H.esc(o.img)}" alt="${H.esc(o.name)} — ${H.esc(H.L(o.city))}" width="800" height="500">
        <div class="exhp-other-body">
          <h3>${H.esc(o.name)}</h3>
          <p>${H.esc(H.L(o.city))}</p>
          <span class="btn-link"><span>${H.esc(H.t("exhp.viewProfile"))}</span>${H.svg("arrow", "gl")}</span>
        </div>
      </a>`).join("");
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-bro]");
    if (!b) return;
    const h = getHospital();
    if (h) downloadDemoBrochure(h, +b.dataset.bro);
  });

  render();
  H.onLang(render);
})();
