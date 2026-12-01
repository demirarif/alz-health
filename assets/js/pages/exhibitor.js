/* exhibitor.html · Exhibitor Profile Template (Gemini · ALZ Revizyon 1 Ara 2026) */
(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s) => document.querySelector(s);

  H.addDict({
    en: {
      "exhp.docTitle": "Exhibitor Profile · ALZ Health Tourism Expos",
      "exhp.breadcrumb": "Breadcrumb",
      "exhp.home": "Home",
      "exhp.exhibitors": "Exhibitors",
      "exhp.eyebrow": "Sample exhibitor profile · Directory",
      "exhp.ctaPass": "Get your free pass",
      "exhp.aboutEy": "Institution profile",
      "exhp.aboutT": "About {name}",
      "exhp.infoTitle": "Institution information",
      "exhp.infoCountry": "Country",
      "exhp.infoCity": "City",
      "exhp.infoType": "Institution type",
      "exhp.infoSpecs": "Specialties",
      "exhp.infoRecord": "Profile status",
      "exhp.infoSample": "Sample directory entry",
      "exhp.infoConfirmed": "Confirmed exhibitor",
      "exhp.infoExpo": "Upcoming expo",
      "exhp.infoExpoVal": "London 2027 · 5–6 February · QEII Centre",
      "exhp.treatEy": "Services & specialties",
      "exhp.treatT": "Specialties listed for this institution",
      "exhp.treatL": "Select any specialty to view participating institutions offering that service.",
      "exhp.viewSpec": "Explore specialty",
      "exhp.voEy": "Exhibitor voices",
      "exhp.voT": "Heard on the HTE show floor",
      "exhp.visitEy": "Meet in London",
      "exhp.visitT": "Speak with participating teams face to face",
      "exhp.visitL": "Get your free visitor pass in around 1 minute and visit the QEII Centre on 5–6 February 2027. Bring your medical reports if you wish to ask specialists about options and timelines.",
      "exhp.contactAlz": "Contact ALZ",
      "exhp.otherEy": "Keep exploring",
      "exhp.otherT": "Other exhibitors",
      "exhp.allExh": "All exhibitors",
      "exhp.viewProfile": "View profile"
    },
    tr: {
      "exhp.docTitle": "Katılımcı Profili · ALZ Health Tourism Expos",
      "exhp.breadcrumb": "Sayfa yolu",
      "exhp.home": "Anasayfa",
      "exhp.exhibitors": "Katılımcılar",
      "exhp.eyebrow": "Örnek katılımcı profili · Dizin",
      "exhp.ctaPass": "Ücretsiz biletinizi alın",
      "exhp.aboutEy": "Kurum profili",
      "exhp.aboutT": "{name} hakkında",
      "exhp.infoTitle": "Katılımcı bilgileri",
      "exhp.infoCountry": "Ülke",
      "exhp.infoCity": "Şehir",
      "exhp.infoType": "Kurum türü",
      "exhp.infoSpecs": "Branş sayısı",
      "exhp.infoRecord": "Kayıt durumu",
      "exhp.infoSample": "Örnek dizin kaydı",
      "exhp.infoConfirmed": "Onaylı katılımcı",
      "exhp.infoExpo": "Yaklaşan fuar",
      "exhp.infoExpoVal": "Londra 2027 · 5–6 Şubat · QEII Centre",
      "exhp.treatEy": "Hizmetler ve branşlar",
      "exhp.treatT": "Bu kurumda sunulan branşlar",
      "exhp.treatL": "Bu hizmeti sunan katılımcı kurumları görmek için bir branş seçin.",
      "exhp.viewSpec": "Branşı incele",
      "exhp.voEy": "Katılımcı görüşleri",
      "exhp.voT": "HTE fuar alanından",
      "exhp.visitEy": "Londra’da tanışın",
      "exhp.visitT": "Katılımcı ekiplerle yüz yüze görüşün",
      "exhp.visitL": "Yaklaşık 1 dakikada ücretsiz ziyaretçi biletinizi alın ve 5–6 Şubat 2027’de QEII Centre’ı ziyaret edin. Dilerseniz raporlarınızı yanınızda getirip uzmanlara tedavi seçeneklerini sorabilirsiniz.",
      "exhp.contactAlz": "ALZ ile iletişime geçin",
      "exhp.otherEy": "Keşfetmeye devam edin",
      "exhp.otherT": "Diğer katılımcılar",
      "exhp.allExh": "Tüm katılımcılar",
      "exhp.viewProfile": "Profili gör"
    }
  });

  const TYPE_LABELS = {
    hospital: { en: "Hospital", tr: "Hastane" },
    clinic: { en: "Clinic", tr: "Klinik" },
    center: { en: "Health centre", tr: "Sağlık merkezi" },
    agency: { en: "Health tourism agency", tr: "Sağlık turizmi acentesi" }
  };

  const EXTRA = {
    acibadem: {
      country: { en: "Türkiye", tr: "Türkiye" },
      cityOnly: { en: "Istanbul", tr: "İstanbul" },
      typeKey: "hospital",
      badge: "ACIBADEM",
      sample: true,
      p2: {
        en: "Acıbadem provides multidisciplinary healthcare across oncology, cardiology, fertility, aesthetic surgery, hair transplantation and comprehensive check-ups, supported by international coordination teams.",
        tr: "Acıbadem; onkoloji, kardiyoloji, tüp bebek, estetik cerrahi, saç ekimi ve kapsamlı check-up alanlarındaki multidisipliner merkezleri ve uluslararası koordinasyon ekipleriyle hizmet verir."
      }
    },
    liv: {
      country: { en: "Türkiye", tr: "Türkiye" },
      cityOnly: { en: "Istanbul", tr: "İstanbul" },
      typeKey: "hospital",
      badge: "LIV HOSPITAL",
      sample: true,
      p2: {
        en: "Liv Hospital focuses on surgical and clinical disciplines including organ transplantation, oncology, orthopaedics, neurosurgery, bariatric procedures and stem cell services.",
        tr: "Liv Hospital; organ nakli, onkoloji, ortopedi, beyin ve sinir cerrahisi, obezite cerrahisi ve kök hücre uygulamaları gibi alanlarda uluslararası sağlık hizmetleri sunar."
      }
    },
    dunyagoz: {
      country: { en: "Türkiye", tr: "Türkiye" },
      cityOnly: { en: "Istanbul", tr: "İstanbul" },
      typeKey: "hospital",
      badge: "DÜNYAGÖZ",
      sample: true,
      p2: {
        en: "Dedicated to eye health, Dünyagöz brings together diagnostics, laser refractive surgery, cataract and smart lens procedures, and subspecialty retinal care.",
        tr: "Göz sağlığına odaklanan Dünyagöz; ileri tanı, lazer refraktif cerrahi, katarakt ve akıllı mercek uygulamaları ile retina alanlarında hizmet verir."
      }
    },
    bangkok: {
      country: { en: "Thailand", tr: "Tayland" },
      cityOnly: { en: "Bangkok", tr: "Bangkok" },
      typeKey: "hospital",
      badge: "BANGKOK HOSPITAL",
      sample: true,
      p2: {
        en: "An established medical centre in Southeast Asia, Bangkok Hospital offers cardiology, neurology, orthopaedics, preventive check-ups and rehabilitation services.",
        tr: "Güneydoğu Asya’nın köklü sağlık merkezlerinden Bangkok Hospital; kardiyoloji, nöroloji, ortopedi, koruyucu check-up ve rehabilitasyon alanlarında hizmet sunar."
      }
    },
    lilavati: {
      country: { en: "India", tr: "Hindistan" },
      cityOnly: { en: "Mumbai", tr: "Mumbai" },
      typeKey: "hospital",
      badge: "LILAVATI",
      sample: true,
      p2: {
        en: "Lilavati Hospital & Research Centre in Mumbai provides cardiac care, orthopaedics, oncology, urology and organ transplantation with dedicated international support.",
        tr: "Mumbai’deki Lilavati Hastanesi ve Araştırma Merkezi; kardiyoloji, ortopedi, onkoloji, üroloji ve organ nakli alanlarında uluslararası hizmet desteği sunar."
      }
    },
    bezmialem: {
      country: { en: "Türkiye", tr: "Türkiye" },
      cityOnly: { en: "Istanbul", tr: "İstanbul" },
      typeKey: "hospital",
      badge: "BEZMİÂLEM",
      sample: true,
      p2: {
        en: "Rooted in academic medicine in Istanbul, Bezmiâlem Vakıf University Hospital offers dental care, neurology, gynaecology, check-ups and rehabilitation.",
        tr: "İstanbul’daki akademik tıp geleneğiyle Bezmiâlem Vakıf Üniversitesi Hastanesi; diş sağlığı, nöroloji, kadın hastalıkları, check-up ve rehabilitasyon hizmetleri sunar."
      }
    }
  };

  function getHospital() {
    const qp = new URLSearchParams(location.search);
    const id = qp.get("id") || "acibadem";
    return H.data.HOSP[id] || (H.data.HOSPITALS || [])[0];
  }

  function render() {
    const h = getHospital();
    if (!h) return;
    const ex = EXTRA[h.id] || {
      country: { en: (h.city?.en || "").split(",")[1]?.trim() || "Türkiye", tr: (h.city?.tr || "").split(",")[1]?.trim() || "Türkiye" },
      cityOnly: { en: (h.city?.en || "").split(",")[0]?.trim() || "", tr: (h.city?.tr || "").split(",")[0]?.trim() || "" },
      typeKey: h.type || "hospital",
      badge: h.short || h.name,
      sample: h.sample !== false,
      p2: h.about || { en: "", tr: "" }
    };
    const typeLabel = TYPE_LABELS[h.type || ex.typeKey] || TYPE_LABELS.hospital;
    const isSample = h.sample !== undefined ? Boolean(h.sample) : Boolean(ex.sample);
    const realSpecs = (h.specs || []).filter((id) => Boolean(H.data.SPEC[id]));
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
          <span>${H.svg("verified", "ico")}${H.esc(H.L(typeLabel))}</span>
        </p>
        <div class="actions">
          <a class="btn btn-cta" href="free-pass.html"><span>${H.esc(H.t("exhp.ctaPass"))}</span>${H.svg("arrow", "gl")}</a>
          <a class="btn btn-sec wa" data-wa href="https://wa.me/903122190200" target="_blank" rel="noopener">${H.svg("whatsapp", "ico")}<span>${H.esc(H.t("wa.tip"))}</span></a>
        </div>
      </div>
      <figure class="exhp-hero-media ticks">
        <img src="${H.esc(h.img)}" alt="${H.esc(h.name)} — ${H.esc(H.L(h.city))}" width="1000" height="625">
        ${h.credit ? `<figcaption class="exhp-credit">${H.esc(h.credit)}</figcaption>` : ""}
      </figure>`;

    const waAnchor = $("#exhpHero [data-wa]");
    const globalWa = document.querySelector(".wa-fab[data-wa], .site-actions [data-wa], [data-wa]");
    if (waAnchor && globalWa && globalWa.href) waAnchor.href = globalWa.href;

    $("#exhpAboutTitle").textContent = H.t("exhp.aboutT").replace("{name}", h.name);
    $("#exhpAboutBody").innerHTML = `${ex.p2 && H.L(ex.p2) ? `<p>${H.esc(H.L(ex.p2))}</p>` : ""}${h.about && H.L(h.about) ? `<p>${H.esc(H.L(h.about))}</p>` : ""}`;

    $("#exhpInfoCard").innerHTML = `
      <h3>${H.esc(H.t("exhp.infoTitle"))}</h3>
      <dl class="exhp-dl">
        <div><dt>${H.esc(H.t("exhp.infoCountry"))}</dt><dd>${H.esc(H.L(ex.country))}</dd></div>
        <div><dt>${H.esc(H.t("exhp.infoCity"))}</dt><dd>${H.esc(H.L(ex.cityOnly))}</dd></div>
        <div><dt>${H.esc(H.t("exhp.infoType"))}</dt><dd>${H.esc(H.L(typeLabel))}</dd></div>
        <div><dt>${H.esc(H.t("exhp.infoSpecs"))}</dt><dd>${H.esc(String(realSpecs.length))}</dd></div>
        <div><dt>${H.esc(H.t("exhp.infoRecord"))}</dt><dd>${H.esc(H.t(isSample ? "exhp.infoSample" : "exhp.infoConfirmed"))}</dd></div>
        <div><dt>${H.esc(H.t("exhp.infoExpo"))}</dt><dd>${H.esc(H.t("exhp.infoExpoVal"))}</dd></div>
      </dl>`;

    $("#exhpTreatGrid").innerHTML = realSpecs.map((id) => {
      const sp = H.data.SPEC[id];
      const name = sp ? H.L(sp.name) : id;
      return `<a class="pg-card exhp-spec-card" href="treatments.html?spec=${encodeURIComponent(id)}">
        <span class="ic">${H.svg(id, "ico")}</span>
        <div><strong>${H.esc(name)}</strong><span class="exhp-spec-link">${H.esc(H.t("exhp.viewSpec"))} ${H.svg("arrow", "gl")}</span></div>
      </a>`;
    }).join("");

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

  render();
  H.onLang(render);
})();
