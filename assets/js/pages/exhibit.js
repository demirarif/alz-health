/* exhibit.html · Exhibit with us (Claude · K3). */
(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s) => document.querySelector(s);
  H.addDict({
    en: {
      "exhibit.docTitle": "Exhibit with us · ALZ Health Tourism Expos",
      "exp.lead": "Meet patients who are actively looking for treatment, face to face, and spend a full B2B day with the agencies, insurers and doctors of the host country.",
      "exp.pack": "Get the exhibitor pack", "exp.whyEy": "Why exhibit", "exp.whyT": "Two days that fill your patient pipeline",
      "exp.numEy": "In numbers", "exp.numT": "An expo series that keeps growing",
      "exp.nextEy": "Upcoming expos", "exp.nextT": "Choose your next stand", "exp.details": "Expo details",
      "exp.profT": "Who exhibits", "b2bp.profEy": "Exhibitor profile", "exp.voT": "What exhibitors say",
      "exp.ctaT": "Get the exhibitor pack", "exp.ctaL": "Stand options, prices and the B2B programme, sent by our exhibitor team."
    },
    tr: {
      "exhibit.docTitle": "Katılımcı olun · ALZ Health Tourism Expos",
      "exp.lead": "Tedavi arayan hastalarla yüz yüze görüşün; fuarın düzenlendiği ülkenin acenteleri, sigorta şirketleri ve hekimleriyle tam bir B2B günü geçirin.",
      "exp.pack": "Katılımcı paketini isteyin", "exp.whyEy": "Neden katılmalı", "exp.whyT": "Hasta akışınızı dolduran iki gün",
      "exp.numEy": "Rakamlarla", "exp.numT": "Büyümeye devam eden bir fuar serisi",
      "exp.nextEy": "Yaklaşan fuarlar", "exp.nextT": "Bir sonraki standınızı seçin", "exp.details": "Fuar detayları",
      "exp.profT": "Kimler katılıyor", "b2bp.profEy": "Katılımcı profili", "exp.voT": "Katılımcılar ne diyor",
      "exp.ctaT": "Katılımcı paketini isteyin", "exp.ctaL": "Stand seçenekleri, fiyatlar ve B2B programı katılımcı ekibimizden gelir."
    }
  });
  const WHY = [
    { i: "users", t: { en: "Patients, face to face", tr: "Hastalarla yüz yüze" }, d: { en: "Visitors arrive with a treatment in mind and ask for written plans at your stand.", tr: "Ziyaretçiler bir tedavi planıyla gelir ve standınızda yazılı plan ister." } },
    { i: "briefcase", t: { en: "A full B2B day", tr: "Tam bir B2B günü" }, d: { en: "Pre-scheduled meetings with agencies, insurers and doctors of the host country.", tr: "Fuarın düzenlendiği ülkenin acente, sigorta ve hekimleriyle önceden planlanmış görüşmeler." } },
    { i: "globe", t: { en: "Visibility in source markets", tr: "Kaynak pazarlarda görünürlük" }, d: { en: "Your brand in front of patients and partners before and during the expo.", tr: "Fuar öncesinde ve süresince markanız hasta ve iş ortaklarının önünde." } },
    { i: "ministry", t: { en: "Licensed organiser", tr: "Lisanslı organizatör" }, d: { en: "Organised by ALZ International, licensed by the Ministry of Trade of Türkiye.", tr: "T.C. Ticaret Bakanlığı lisanslı ALZ International tarafından düzenlenir." } }
  ];
  const PROF = ["Hospitals|Hastaneler", "Aesthetic & reconstructive surgery|Estetik ve rekonstrüktif cerrahi", "Dental clinics|Diş klinikleri", "Eye hospitals|Göz hastaneleri", "Hair transplant|Saç ekimi", "IVF centres|Tüp bebek merkezleri", "Health tourism agencies|Sağlık turizmi acenteleri", "Bariatric surgery|Bariatrik cerrahi", "Oncology|Onkoloji", "Transplant|Organ nakli", "Rehabilitation|Rehabilitasyon", "Spa & wellness|SPA ve sağlık", "Thermal resorts|Termal tesisler", "Hotels|Oteller"];
  function render() {
    const lang = H.lang, D = H.data;
    $("#exWhyList").innerHTML = WHY.map((w) => `<div class="pg-card who"><span class="ic">${H.svg(w.i, "ico")}</span><h3>${H.esc(H.L(w.t))}</h3><p>${H.esc(H.L(w.d))}</p></div>`).join("");
    const up = D.EVENTS.filter((e) => e.up);
    $("#exNextList").innerHTML = up.map((e) => `<article class="pg-card next">
        <p class="eyebrow">${H.esc(H.L(e.short) || "")} · ${e.year}</p>
        <h3>${H.esc(H.L(e.edition))}</h3>
        <p>${H.esc(H.L(e.dates))} · ${H.esc(e.venue || "")}</p>
        <a class="btn-link" href="event.html?id=${encodeURIComponent(e.id)}"><span>${H.esc(H.t("exp.details"))}</span>${H.svg("arrow")}</a>
      </article>`).join("");
    $("#exProfList").innerHTML = PROF.map((p) => `<li>${H.esc(p.split("|")[lang === "tr" ? 1 : 0])}</li>`).join("");
    $("#exVoiceList").innerHTML = D.VOICES.slice(0, 3).map((v) => `<figure class="pg-card voice">
        <img src="${v.img}" alt="" loading="lazy">
        <blockquote>“${H.esc(H.L(v.quote))}”</blockquote>
        <figcaption>${H.esc(H.L(v.name))}</figcaption>
      </figure>`).join("");
  }
  render(); H.onLang(render);
})();
