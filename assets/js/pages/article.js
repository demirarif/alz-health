/* article.html?id=g1 · one blog article (Claude · K4 + Gemini editorial companion card). */
(() => {
  const H = window.HTE; if (!H) return;
  H.addDict({
    en: {
      "article.docTitle": "Blog · ALZ Health Tourism Expos",
      "art.kind": "Blog",
      "art.more": "More articles", "blog.crumb": "Blog",
      "art.missing": "This article could not be found.",
      "art.read": "Read article",
      "art.sideTag": "FREE ENTRY",
      "art.sideEy": "London 2027",
      "art.sideT": "Meet international healthcare specialists face to face",
      "art.sideDate": "5–6 February 2027 · 11:00–18:00",
      "art.sideVenue": "QEII Centre, Westminster",
      "art.sideBtn": "Get your free pass"
    },
    tr: {
      "article.docTitle": "Blog · ALZ Health Tourism Expos",
      "art.kind": "Blog",
      "art.more": "Diğer yazılar", "blog.crumb": "Blog",
      "art.missing": "Bu yazı bulunamadı.",
      "art.read": "Yazıyı oku",
      "art.sideTag": "ÜCRETSİZ GİRİŞ",
      "art.sideEy": "Londra 2027",
      "art.sideT": "Uluslararası sağlık uzmanlarıyla yüz yüze görüşün",
      "art.sideDate": "5–6 Şubat 2027 · 11:00–18:00",
      "art.sideVenue": "QEII Centre, Westminster",
      "art.sideBtn": "Ücretsiz biletinizi alın"
    }
  });
  const id = new URLSearchParams(location.search).get("id") || "g1";
  const fmt = (iso) => new Intl.DateTimeFormat(H.lang === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso + "T00:00:00Z"));
  function render() {
    const G = H.data.GUIDES, g = G.find((x) => x.id === id) || G[0];
    document.getElementById("pgTitle").textContent = H.L(g.t);
    document.getElementById("artMeta").textContent = `${H.t("art.kind")} · ${fmt(g.date)}`;
    document.title = `${H.L(g.t)} · ALZ Health Tourism Expos`;
    const img = document.getElementById("artImg"); img.src = g.img; img.alt = H.L(g.t);
    document.getElementById("artBody").innerHTML = (H.L(g.p) || []).map((p) => `<p>${H.esc(p)}</p>`).join("");

    /* Balanced editorial sidebar card on desktop */
    const artWrap = document.querySelector(".wrap.art");
    if (artWrap) {
      let col = artWrap.querySelector(".art-main");
      if (!col) {
        col = document.createElement("div");
        col.className = "art-main";
        const fig = artWrap.querySelector(".art-fig");
        const body = document.getElementById("artBody");
        if (fig) col.appendChild(fig);
        if (body) col.appendChild(body);
        artWrap.appendChild(col);
      }
      let aside = artWrap.querySelector(".art-aside");
      if (!aside) {
        aside = document.createElement("aside");
        aside.className = "art-aside";
        artWrap.appendChild(aside);
      }
      const globalWa = document.querySelector(".wa-fab[data-wa], .site-actions [data-wa], [data-wa]");
      const waHref = globalWa?.href && !globalWa.href.endsWith("wa.me/") ? globalWa.href : "https://wa.me/903122190200";
      aside.innerHTML = `<div class="pg-card art-promo">
        <div class="art-promo-img">
          <img src="assets/media/event/london-qeii.webp" alt="QEII Centre, Westminster" width="640" height="400">
          <span class="art-promo-tag">${H.esc(H.t("art.sideTag"))}</span>
        </div>
        <div class="art-promo-body">
          <p class="eyebrow">${H.esc(H.t("art.sideEy"))}</p>
          <h3>${H.esc(H.t("art.sideT"))}</h3>
          <ul class="art-promo-meta">
            <li>${H.svg("calendar", "ico")}<span>${H.esc(H.t("art.sideDate"))}</span></li>
            <li>${H.svg("pin", "ico")}<span>${H.esc(H.t("art.sideVenue"))}</span></li>
          </ul>
          <a class="btn btn-cta" href="free-pass.html"><span>${H.esc(H.t("art.sideBtn"))}</span>${H.svg("arrow", "gl")}</a>
          <a class="btn btn-sec wa" data-wa href="${H.esc(waHref)}" target="_blank" rel="noopener">${H.svg("whatsapp", "ico")}<span>${H.esc(H.t("wa.tip"))}</span></a>
        </div>
      </div>`;
    }

    document.getElementById("artMoreList").innerHTML = G.filter((x) => x.id !== g.id).map((x) => `<a class="pg-card guide row" href="article.html?id=${encodeURIComponent(x.id)}">
        <span class="g-img"><img src="${x.img}" alt="" width="400" height="300"></span>
        <span class="art-more-txt">
          <span class="g-meta">${H.esc(H.t("art.kind"))} · ${H.esc(fmt(x.date))}</span>
          <h3>${H.esc(H.L(x.t))}</h3>
          <span class="btn-link"><span>${H.esc(H.t("art.read"))}</span>${H.svg("arrow")}</span>
        </span>
      </a>`).join("");
  }
  render(); H.onLang(render);
})();
