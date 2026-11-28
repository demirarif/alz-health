/* treatments.html · Find Your Treatment (Gemini · G5) */
(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s) => document.querySelector(s);

  H.addDict({
    en: {
      "treat.docTitle": "Find Your Treatment · ALZ Health Tourism Expos",
      "treat.breadcrumb": "Breadcrumb",
      "treat.home": "Home",
      "treat.crumb": "Treatments",
      "treat.eyebrow": "16 specialties · London 2027",
      "treat.title": "Find the right treatment at London 2027",
      "treat.lead": "Choose any of the 16 treatment categories represented at the expo to see participating accredited hospitals, view their profiles and prepare your questions for 5–6 February 2027.",
      "treat.ctaPass": "Get your free pass",
      "treat.allExh": "See all exhibitors",
      "treat.catEy": "Medical specialties",
      "treat.catT": "Select a treatment area",
      "treat.searchLbl": "Filter treatments",
      "treat.searchPh": "Filter 16 specialties…",
      "treat.tabAria": "Treatment categories",
      "treat.oneHosp": "1 hospital",
      "treat.manyHosp": "{n} hospitals",
      "treat.viewProfile": "View profile",
      "treat.filterExh": "Filter in exhibitor directory",
      "treat.moreNote": "More hospitals and specialist clinics are confirmed regularly ahead of London 2027.",
      "treat.gEy": "Patient guides",
      "treat.gT": "Reading before your visit",
      "treat.allGuides": "All guides",
      "treat.readGuide": "Read guide",
      "treat.guideTag": "Guide",
      "treat.ctaT": "Compare written treatment plans face to face",
      "treat.ctaL": "Bring recent reports or scans to the QEII Centre on 5–6 February 2027. Free Visitor Pass takes under 2 minutes."
    },
    tr: {
      "treat.docTitle": "Tedavini Bul · ALZ Health Tourism Expos",
      "treat.breadcrumb": "Sayfa yolu",
      "treat.home": "Anasayfa",
      "treat.crumb": "Tedaviler",
      "treat.eyebrow": "16 branş · Londra 2027",
      "treat.title": "Londra 2027'de doğru tedaviyi bulun",
      "treat.lead": "Fuarda yer alan 16 tedavi alanından birini seçerek ilgili akredite hastaneleri görün, profillerini inceleyin ve 5–6 Şubat 2027 görüşmelerinize hazırlanın.",
      "treat.ctaPass": "Ücretsiz biletinizi alın",
      "treat.allExh": "Tüm katılımcıları gör",
      "treat.catEy": "Tıbbi branşlar",
      "treat.catT": "Bir tedavi alanı seçin",
      "treat.searchLbl": "Tedavileri filtrele",
      "treat.searchPh": "16 branş içinde ara…",
      "treat.tabAria": "Tedavi kategorileri",
      "treat.oneHosp": "1 hastane",
      "treat.manyHosp": "{n} hastane",
      "treat.viewProfile": "Profili gör",
      "treat.filterExh": "Katılımcı rehberinde filtrele",
      "treat.moreNote": "Londra 2027 öncesinde yeni hastane ve uzman klinikler listeye eklenmeye devam ediyor.",
      "treat.gEy": "Hasta rehberleri",
      "treat.gT": "Ziyaret öncesi okuma",
      "treat.allGuides": "Tüm rehberler",
      "treat.readGuide": "Rehberi oku",
      "treat.guideTag": "Rehber",
      "treat.ctaT": "Yazılı tedavi planlarını yüz yüze karşılaştırın",
      "treat.ctaL": "Güncel rapor veya tetkiklerinizi 5–6 Şubat 2027'de QEII Centre'a getirin. Ücretsiz bilet 2 dakikadan kısa sürer."
    }
  });

  const DESC = {
    aesthetic: { en: "Rhinoplasty, facial rejuvenation, body contouring and reconstructive aesthetic surgery.", tr: "Rinoplasti, yüz gençleştirme, vücut şekillendirme ve rekonstrüktif estetik cerrahi." },
    dental: { en: "Dental implants, porcelain veneers, crowns, smile design and full-arch restorations.", tr: "Diş implantı, porselen lamina, zirkonyum kaplama, gülüş tasarımı ve tam çene restorasyonları." },
    hair: { en: "FUE and DHI hair transplantation, eyebrow and beard restoration with aftercare.", tr: "FUE ve DHI saç ekimi, kaş ve sakal ekimi ile işlem sonrası takip." },
    ivf: { en: "In-vitro fertilisation, reproductive medicine, genetic screening and fertility consultations.", tr: "Tüp bebek, üreme sağlığı, genetik tarama ve doğurganlık ön değerlendirmeleri." },
    oncology: { en: "Multidisciplinary cancer care, surgical oncology, medical oncology and radiotherapy.", tr: "Multidisipliner kanser tedavisi, cerrahi onkoloji, medikal onkoloji ve radyoterapi." },
    cardio: { en: "Interventional cardiology, heart valve procedures, bypass surgery and cardiac diagnostics.", tr: "Girişimsel kardiyoloji, kalp kapak işlemleri, bypass cerrahisi ve ileri kalp taramaları." },
    ortho: { en: "Joint replacements, spine surgery, sports traumatology and orthopaedic rehabilitation.", tr: "Eklem protezleri, omurga cerrahisi, spor yaralanmaları ve ortopedik rehabilitasyon." },
    bariatric: { en: "Sleeve gastrectomy, gastric bypass and medically supervised weight-loss programmes.", tr: "Tüp mide, gastrik bypass ve hekim kontrollü kilo yönetimi programları." },
    eye: { en: "Laser vision correction, cataract and smart lens surgery, cornea and retina care.", tr: "Lazer göz tedavileri, katarakt ve akıllı mercek cerrahisi, kornea ve retina bakımı." },
    neuro: { en: "Neurosurgery, stroke recovery, movement disorders and advanced neurological diagnostics.", tr: "Beyin ve sinir cerrahisi, inme rehabilitasyonu, hareket bozuklukları ve nörolojik tanı." },
    uro: { en: "Robotic urology, prostate care, kidney stone treatment and reconstructive urology.", tr: "Robotik üroloji, prostat tedavileri, böbrek taşı ve rekonstrüktif üroloji." },
    gyn: { en: "Minimally invasive gynaecological surgery, women's health and preventive screenings.", tr: "Minimal invaziv jinekolojik cerrahi, kadın sağlığı ve koruyucu taramalar." },
    stem: { en: "Cellular and regenerative medicine protocols offered in accredited hospital centres.", tr: "Akredite hastane merkezlerinde sunulan hücresel ve rejeneratif tıp protokolleri." },
    checkup: { en: "Executive and comprehensive preventive health screenings completed in 1–2 days.", tr: "1–2 günde tamamlanan kapsamlı koruyucu sağlık taramaları ve check-up paketleri." },
    transplant: { en: "Liver, kidney and bone marrow transplantation at high-volume tertiary centres.", tr: "Yüksek hacimli üçüncü basamak merkezlerde karaciğer, böbrek ve kemik iliği nakli." },
    wellness: { en: "Thermal springs, physical therapy, musculoskeletal rehabilitation and recovery stays.", tr: "Termal kür, fizik tedavi, kas-iskelet rehabilitasyonu ve iyileşme konaklamaları." }
  };

  const qp = new URLSearchParams(location.search);
  const initialSpec = qp.get("spec");
  let activeSpec = (initialSpec && H.data.SPEC[initialSpec]) ? initialSpec : "cardio";
  let query = "";

  function countFor(specId) {
    return (H.data.HOSPITALS || []).filter((h) => (h.specs || []).includes(specId)).length;
  }

  function renderGrid() {
    const specs = H.data.SPECS || [];
    const q = query.trim().toLowerCase();
    const filtered = q
      ? specs.filter((s) => `${s.name.en} ${s.name.tr} ${DESC[s.id]?.en || ""} ${DESC[s.id]?.tr || ""}`.toLowerCase().includes(q))
      : specs;

    $("#treatGrid").innerHTML = filtered.map((sp) => {
      const n = countFor(sp.id);
      const cntTxt = n === 1 ? H.t("treat.oneHosp") : H.t("treat.manyHosp").replace("{n}", String(n));
      const sel = sp.id === activeSpec;
      return `<button type="button" role="tab" class="treat-btn" data-tspec="${sp.id}" aria-selected="${sel}">
        <span class="ic">${H.svg(sp.id, "ico")}</span>
        <span><strong>${H.esc(H.L(sp.name))}</strong><small>${H.esc(cntTxt)}</small></span>
      </button>`;
    }).join("");
  }

  function renderResults() {
    const sp = H.data.SPEC[activeSpec] || (H.data.SPECS || [])[0];
    if (!sp) return;
    const matches = (H.data.HOSPITALS || []).filter((h) => (h.specs || []).includes(sp.id));
    const desc = DESC[sp.id] ? H.L(DESC[sp.id]) : "";

    $("#treatResHead").innerHTML = `
      <div class="treat-res-title">
        <span class="treat-res-ic">${H.svg(sp.id, "ico")}</span>
        <div>
          <h2 id="treatResTitle">${H.esc(H.L(sp.name))}</h2>
          <p>${H.esc(desc)}</p>
        </div>
      </div>
      <a class="btn-link" href="exhibitors.html?spec=${encodeURIComponent(sp.id)}">
        <span>${H.esc(H.t("treat.filterExh"))}</span>${H.svg("arrow", "gl")}
      </a>`;

    $("#treatHospGrid").innerHTML = matches.map((h) => `
      <article class="pg-card th-card">
        <img src="${H.esc(h.img)}" alt="${H.esc(h.name)} — ${H.esc(H.L(h.city))}" width="800" height="500" loading="lazy">
        <div class="th-body">
          <h3>${H.esc(h.name)}</h3>
          <p class="th-loc">${H.svg("pin", "ico")}<span>${H.esc(H.L(h.city))}</span></p>
          <div class="th-tags">
            ${(h.specs || []).slice(0, 4).map((sid) =>
              `<span class="th-tag${sid === sp.id ? " is-hit" : ""}">${H.esc(H.L(H.data.SPEC[sid]?.name || sid))}</span>`
            ).join("")}
          </div>
          <div class="th-foot">
            <a class="btn btn-sec btn-sm" href="exhibitor.html?id=${encodeURIComponent(h.id)}"><span>${H.esc(H.t("treat.viewProfile"))}</span>${H.svg("arrow", "gl")}</a>
          </div>
        </div>
      </article>`).join("") +
      (matches.length < 3 ? `
      <article class="pg-card hc-fill">
        <b>${H.esc(H.t("treat.allExh"))}</b>
        <span>${H.esc(H.t("treat.moreNote"))}</span>
        <a class="btn-link" href="exhibitors.html"><span>${H.esc(H.t("treat.allExh"))}</span>${H.svg("arrow", "gl")}</a>
      </article>` : "");
  }

  function renderGuides() {
    const guides = H.data.GUIDES || [];
    $("#treatGuidesGrid").innerHTML = guides.map((g) => `
      <a class="pg-card guide" href="article.html?id=${encodeURIComponent(g.id)}">
        <span class="g-img"><img src="${H.esc(g.img)}" alt="${H.esc(H.L(g.t))}" width="640" height="360" loading="lazy"></span>
        <span class="g-meta">${H.esc(H.t("treat.guideTag"))}</span>
        <h3>${H.esc(H.L(g.t))}</h3>
        <span class="btn-link"><span>${H.esc(H.t("treat.readGuide"))}</span>${H.svg("arrow", "gl")}</span>
      </a>`).join("");
  }

  function renderAll() {
    renderGrid();
    renderResults();
    renderGuides();
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tspec]");
    if (!btn) return;
    activeSpec = btn.dataset.tspec;
    renderGrid();
    renderResults();
    $("#treatResultsSec")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  $("#treatQ").addEventListener("input", (e) => {
    query = e.target.value;
    renderGrid();
  });

  renderAll();
  H.onLang(renderAll);
})();
