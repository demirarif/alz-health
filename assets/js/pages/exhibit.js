/* exhibit.html · Exhibiting with a stand (Gemini · ALZ 2. PDF Revizyon 2 Ara 2026) */
(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s) => document.querySelector(s);
  H.addDict({
    en: {
      "exhibit.docTitle": "Exhibit with a stand · ALZ Health Tourism Expos",
      "exp.crumb": "Exhibiting with a stand",
      "exp.eyebrowTag": "Exhibiting with a stand",
      "exp.eyebrowSub": "Healthcare providers & health tourism agencies",
      "exp.title": "Connect your organisation with visitors and industry professionals",
      "exp.lead": "Take your place at one of Europe’s largest health tourism expos. Meet patients seeking treatment face to face, and expand your international network through two days of B2B meetings with health tourism agencies and facilitators in the host country.",
      "exp.contactCta": "Become an Exhibitor",
      "exp.whyEy": "Why exhibit",
      "exp.whyT": "Two full days of expo and B2B",
      "exp.numEy": "In numbers",
      "exp.numT": "Our global reach in numbers",
      "exp.st1": "expos",
      "exp.nextT": "Upcoming expos",
      "exp.details": "Expo details",
      "exp.tagUp": "UPCOMING",
      "exp.profT": "Who exhibits",
      "b2bp.profEy": "Exhibitor profile",
      "exp.voT": "What exhibitors say",
      "exp.ctaT": "Get in touch to exhibit with a stand",
      "exp.ctaL": "Contact the ALZ team directly for stand options, participation details and the B2B programme."
    },
    tr: {
      "exhibit.docTitle": "Standlı Katılım · ALZ Health Tourism Expos",
      "exp.crumb": "Standlı katılım",
      "exp.eyebrowTag": "Standlı katılım",
      "exp.eyebrowSub": "Sağlık kuruluşları ve sağlık turizmi acenteleri",
      "exp.title": "Kurumunuzu ziyaretçiler ve sektör profesyonelleriyle buluşturun",
      "exp.lead": "Avrupa’nın en büyük sağlık turizmi fuarlarından birinde yerinizi alın. Tedavi arayan hastalarla yüz yüze görüşün; fuarın düzenlendiği ülkedeki sağlık turizmi acenteleri ve aracı kurumlarla iki gün boyunca B2B görüşmeleri gerçekleştirerek uluslararası iş ağınızı genişletin.",
      "exp.contactCta": "Stand alanı kiralayın",
      "exp.whyEy": "Neden katılmalı",
      "exp.whyT": "Fuar ve B2B için iki tam gün",
      "exp.numEy": "Rakamlarla",
      "exp.numT": "Sayılarla Küresel Başarımız",
      "exp.st1": "fuar",
      "exp.nextT": "Yaklaşan fuarlar",
      "exp.details": "Fuar detayları",
      "exp.tagUp": "YAKLAŞAN",
      "exp.profT": "Kimler katılıyor",
      "b2bp.profEy": "Katılımcı profili",
      "exp.voT": "Katılımcılar ne diyor",
      "exp.ctaT": "Standlı katılım için bize ulaşın",
      "exp.ctaL": "Stand seçenekleri, katılım koşulları ve B2B programı için ALZ ekibiyle doğrudan iletişime geçin."
    }
  });

  /* Short benefit cards per PDF 1 p.4 (Ministry of Trade card carries official badge) */
  const WHY = [
    {
      i: "users",
      t: { en: "Meet visitors one to one", tr: "Ziyaretçilerle birebir görüşün" },
      sub: { en: "Face-to-face stand conversations", tr: "Standınızda doğrudan görüşmeler" }
    },
    {
      i: "briefcase",
      t: { en: "2 days · Expo and B2B", tr: "2 gün · Fuar ve B2B" },
      sub: { en: "One-to-one meetings", tr: "İkili görüşmeler" }
    },
    {
      i: "globe",
      t: { en: "Visibility in your target market", tr: "Hedef pazarınızda görünürlük" },
      sub: { en: "Before and during the expo", tr: "Fuar öncesinde ve süresince" }
    },
    {
      i: "ministry",
      ministry: true,
      t: { en: "Organiser licensed by the Ministry of Trade of Türkiye", tr: "T.C. Ticaret Bakanlığı tarafından yetkilendirilmiş organizatör" }
    }
  ];

  const NEXT_MEDIA = {
    london: {
      img: "assets/media/event/london-westminster.webp",
      alt: { en: "Health Tourism Expo flags outside Westminster Abbey in London", tr: "Londra Westminster Abbey önünde Health Tourism Expo bayrakları" }
    },
    dus: {
      img: "assets/media/city/duesseldorf-1.webp",
      alt: { en: "Düsseldorf Medienhafen waterfront skyline", tr: "Düsseldorf Medienhafen sahil silüeti" }
    }
  };

  const PROF = [
    "Hospitals|Hastaneler",
    "Clinics|Klinikler",
    "Health centres|Sağlık merkezleri",
    "Health tourism agencies|Sağlık turizmi acenteleri",
    "Aesthetic & reconstructive surgery|Estetik ve rekonstrüktif cerrahi",
    "Dental clinics|Diş klinikleri",
    "Eye hospitals|Göz hastaneleri",
    "Hair transplant|Saç ekimi",
    "IVF centres|Tüp bebek merkezleri",
    "Bariatric surgery|Obezite cerrahisi",
    "Oncology|Onkoloji",
    "Organ transplant|Organ nakli",
    "Orthopaedics|Ortopedi",
    "Cardiology|Kardiyoloji",
    "Neurology|Nöroloji",
    "Psychiatry & mental health|Psikiyatri ve ruh sağlığı",
    "Addiction treatment centres|Bağımlılık tedavi merkezleri",
    "Longevity centres|Longevity merkezleri",
    "Rehabilitation|Rehabilitasyon",
    "Spa & wellness|SPA ve sağlık",
    "Thermal resorts|Termal tesisler",
    "Hotels|Oteller"
  ];

  function render() {
    const lang = H.lang, D = H.data;
    $("#exWhyList").innerHTML = WHY.map((w) => {
      if (w.ministry) {
        return `<article class="pg-card who ex-why-card is-ministry">
          <span class="ex-ministry-badge"><img src="assets/media/logos/ticaret.png" alt="T.C. Ticaret Bakanlığı" width="278" height="82" loading="lazy"></span>
          <h3>${H.esc(H.L(w.t))}</h3>
        </article>`;
      }
      return `<article class="pg-card who ex-why-card">
        <span class="ic">${H.svg(w.i, "ico")}</span>
        <h3>${H.esc(H.L(w.t))}</h3>
        ${w.sub ? `<p class="ex-why-sub">${H.esc(H.L(w.sub))}</p>` : ""}
      </article>`;
    }).join("");

    const up = D.EVENTS.filter((e) => e.up);
    $("#exNextList").innerHTML = up.map((e) => {
      const m = NEXT_MEDIA[e.id] || { img: "assets/media/city/london-1.webp", alt: e.edition };
      const city = H.L(D.CITIES[e.city]?.name || e.city);
      return `<article class="pg-card ex-next-card">
        <a class="ex-next-media" href="event.html?id=${encodeURIComponent(e.id)}" tabindex="-1" aria-hidden="true">
          <img src="${H.esc(m.img)}" alt="${H.esc(H.L(m.alt))}" width="800" height="450">
          <span class="ex-next-tag">${H.esc(H.t("exp.tagUp"))}</span>
          <span class="ex-next-date">${H.svg("calendar", "ico")}<span>${H.esc(H.L(e.short) || "")} ${e.year}</span></span>
        </a>
        <div class="ex-next-body">
          <p class="eyebrow">${H.esc(city)} · ${e.year}</p>
          <h3>${H.esc(H.L(e.edition))}</h3>
          <ul class="ex-next-meta">
            <li>${H.svg("calendar", "ico")}<span>${H.esc(H.L(e.dates))}</span></li>
            <li>${H.svg("pin", "ico")}<span>${H.esc(e.venue || "")}</span></li>
          </ul>
          <div class="ex-next-actions">
            <button class="btn btn-cta btn-sm" type="button" data-modal="exhibit"><span>${H.esc(H.t("exp.contactCta"))}</span>${H.svg("arrow", "gl")}</button>
            <a class="btn-link" href="event.html?id=${encodeURIComponent(e.id)}"><span>${H.esc(H.t("exp.details"))}</span>${H.svg("arrow")}</a>
          </div>
        </div>
      </article>`;
    }).join("");

    $("#exProfList").innerHTML = PROF.map((p, idx) =>
      `<li style="--chip-i:${idx}">${H.esc(p.split("|")[lang === "tr" ? 1 : 0])}</li>`
    ).join("");

    $("#exVoiceList").innerHTML = D.VOICES.slice(0, 3).map((v) => `<figure class="pg-card voice">
        <img src="${v.img}" alt="${H.esc(H.L(v.name))}" width="800" height="500">
        <blockquote>“${H.esc(H.L(v.quote))}”</blockquote>
        <figcaption>${H.esc(H.L(v.name))}</figcaption>
      </figure>`).join("");
  }
  render(); H.onLang(render);
})();
