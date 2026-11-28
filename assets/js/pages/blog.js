/* blog.html · Guides list (Claude · K4). */
(() => {
  const H = window.HTE; if (!H) return;
  H.addDict({
    en: { "blog.docTitle": "Guides · ALZ Health Tourism Expos", "blog.crumb": "Guides", "blog.lead": "Practical guides for patients who are planning treatment abroad, written by the Health Tourism Expos team.", "blog.read": "Read the guide" },
    tr: { "blog.docTitle": "Rehberler · ALZ Health Tourism Expos", "blog.crumb": "Rehberler", "blog.lead": "Yurt dışında tedavi planlayan hastalar için Health Tourism Expos ekibinin hazırladığı pratik rehberler.", "blog.read": "Rehberi okuyun" }
  });
  const fmt = (iso) => new Intl.DateTimeFormat(H.lang === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso + "T00:00:00Z"));
  function render() {
    document.getElementById("blogList").innerHTML = H.data.GUIDES.map((g) => {
      const p = (H.L(g.p) || [])[0] || "";
      return `<a class="pg-card guide" href="article.html?id=${encodeURIComponent(g.id)}">
        <span class="g-img"><img src="${g.img}" alt="" width="800" height="450"></span>
        <span class="g-meta">${H.esc(H.t("g.kind"))} · ${H.esc(fmt(g.date))}</span>
        <h3>${H.esc(H.L(g.t))}</h3>
        <p>${H.esc(p.length > 180 ? p.slice(0, 177).trim() + "…" : p)}</p>
        <span class="btn-link"><span>${H.esc(H.t("blog.read"))}</span>${H.svg("arrow")}</span>
      </a>`;
    }).join("");
  }
  render(); H.onLang(render);
})();
