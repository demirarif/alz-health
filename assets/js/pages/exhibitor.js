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
      "exhp.eyebrow": "London 2027 exhibitor",
      "exhp.ctaPass": "Get your free pass",
      "exhp.aboutEy": "Institution profile",
      "exhp.aboutT": "About {name}",
      "exhp.infoTitle": "Institution information",
      "exhp.infoCountry": "Country",
      "exhp.infoCity": "City",
      "exhp.infoType": "Institution type",
      "exhp.infoSpecs": "Specialties",
      "exhp.infoRecord": "Profile status",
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
      "exhp.eyebrow": "Londra 2027 katılımcısı",
      "exhp.ctaPass": "Ücretsiz biletinizi alın",
      "exhp.aboutEy": "Kurum profili",
      "exhp.aboutT": "{name} hakkında",
      "exhp.infoTitle": "Katılımcı bilgileri",
      "exhp.infoCountry": "Ülke",
      "exhp.infoCity": "Şehir",
      "exhp.infoType": "Kurum türü",
      "exhp.infoSpecs": "Branş sayısı",
      "exhp.infoRecord": "Kayıt durumu",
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

  const id = new URLSearchParams(location.search).get("id") || "acibadem";
  const h = H.data.HOSP[id];
  if (!h) {
    location.replace("/exhibitors");
    return;
  }

  function render() {
    const name = H.hospitalName(h);
    const typeLabel = TYPE_LABELS[h.type];
    const realSpecs = (h.specs || []).filter((id) => Boolean(H.data.SPEC[id]));
    document.title = `${name} · ALZ Health Tourism Expos`;

    $("#exhpHero").innerHTML = `
      <div class="exhp-hero-copy">
        <nav class="crumbs" data-i18n-aria="exhp.breadcrumb" aria-label="${H.esc(H.t("exhp.breadcrumb"))}">
          <a href="/">${H.esc(H.t("exhp.home"))}</a><span aria-hidden="true">/</span>
          <a href="/exhibitors">${H.esc(H.t("exhp.exhibitors"))}</a><span aria-hidden="true">/</span>
          <span aria-current="page">${H.esc(name)}</span>
        </nav>
        <span class="exhp-logo-pill">${H.svg("building", "ico")}<span>${H.esc(H.hospitalShort(h))}</span></span>
        <p class="eyebrow on-dark">${H.esc(H.t("exhp.eyebrow"))}</p>
        <h1 id="pgTitle">${H.esc(name)}</h1>
        <p class="exhp-loc-row">
          <span>${H.svg("pin", "ico")}${H.esc(H.L(h.city))}</span>
          <span>${H.svg("verified", "ico")}${H.esc(H.L(typeLabel))}</span>
        </p>
        <div class="actions">
          <a class="btn btn-cta" href="/free-pass"><span>${H.esc(H.t("exhp.ctaPass"))}</span>${H.svg("arrow", "gl")}</a>
          <a class="btn btn-sec wa" data-wa href="https://wa.me/447426975794" target="_blank" rel="noopener">${H.svg("whatsapp", "ico")}<span>${H.esc(H.t("wa.tip"))}</span></a>
        </div>
      </div>
      <figure class="exhp-hero-media ticks">
        ${H.hospitalMedia(h, name)}
        ${h.credit ? `<figcaption class="exhp-credit">${H.esc(H.L(h.credit))}</figcaption>` : ""}
      </figure>`;

    const waAnchor = $("#exhpHero [data-wa]");
    const globalWa = document.querySelector(".wa-fab[data-wa], .site-actions [data-wa], [data-wa]");
    if (waAnchor && globalWa && globalWa.href) waAnchor.href = globalWa.href;

    $("#exhpAboutTitle").textContent = H.t("exhp.aboutT").replace("{name}", name);
    $("#exhpAboutBody").innerHTML = `${h.about && H.L(h.about) ? `<p>${H.esc(H.L(h.about))}</p>` : ""}`;

    $("#exhpInfoCard").innerHTML = `
      <h3>${H.esc(H.t("exhp.infoTitle"))}</h3>
      <dl class="exhp-dl">
        <div><dt>${H.esc(H.t("exhp.infoCountry"))}</dt><dd>${H.esc(H.hospitalCountry(h))}</dd></div>
        <div><dt>${H.esc(H.t("exhp.infoCity"))}</dt><dd>${H.esc(H.hospitalCity(h))}</dd></div>
        <div><dt>${H.esc(H.t("exhp.infoType"))}</dt><dd>${H.esc(H.L(typeLabel))}</dd></div>
        <div><dt>${H.esc(H.t("exhp.infoSpecs"))}</dt><dd>${H.esc(String(realSpecs.length))}</dd></div>
        <div><dt>${H.esc(H.t("exhp.infoRecord"))}</dt><dd>${H.esc(H.t("exhp.infoConfirmed"))}</dd></div>
        <div><dt>${H.esc(H.t("exhp.infoExpo"))}</dt><dd>${H.esc(H.t("exhp.infoExpoVal"))}</dd></div>
      </dl>`;

    $("#exhpTreatGrid").innerHTML = realSpecs.map((id) => {
      const sp = H.data.SPEC[id];
      const name = sp ? H.L(sp.name) : id;
      return `<a class="pg-card exhp-spec-card" href="/treatments?spec=${encodeURIComponent(id)}">
        <span class="ic">${H.svg(id, "ico")}</span>
        <div><strong>${H.esc(name)}</strong><span class="exhp-spec-link">${H.esc(H.t("exhp.viewSpec"))} ${H.svg("arrow", "gl")}</span></div>
      </a>`;
    }).join("");

    const voices = H.data.VOICES || [];
    const match = voices.find((v) => v.id === h.id || H.hospitalSearch(H.L(v.name)).includes(H.hospitalSearch(H.hospitalShort(h))));
    $("#exhpVoices").hidden = !match;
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
      <a class="pg-card exhp-other-card" href="/exhibitor?id=${encodeURIComponent(o.id)}">
        ${H.hospitalMedia(o)}
        <div class="exhp-other-body">
          <h3>${H.esc(H.hospitalName(o))}</h3>
          <p>${H.esc(H.L(o.city))}</p>
          <span class="btn-link"><span>${H.esc(H.t("exhp.viewProfile"))}</span>${H.svg("arrow", "gl")}</span>
        </div>
      </a>`).join("");
  }

  render();
  H.onLang(render);
})();
