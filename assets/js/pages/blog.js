/* blog.html · Blog list (Claude · K4 + Gemini rev). */
(() => {
  const H = window.HTE; if (!H) return;
  H.addDict({
    en: {
      "blog.docTitle": "Blog · ALZ Health Tourism Expos",
      "blog.crumb": "Blog",
      "blog.eyebrow": "Blog",
      "blog.title": "From the HTE blog",
      "blog.kind": "Blog",
      "blog.lead": "Practical articles for visitors exploring international healthcare options, written by the Health Tourism Expos team.",
      "blog.read": "Read article"
    },
    tr: {
      "blog.docTitle": "Blog · ALZ Health Tourism Expos",
      "blog.crumb": "Blog",
      "blog.eyebrow": "Blog",
      "blog.title": "HTE blogundan",
      "blog.kind": "Blog",
      "blog.lead": "Yurt dışında sağlık seçeneklerini araştıran ziyaretçiler için Health Tourism Expos ekibinin hazırladığı yazılar.",
      "blog.read": "Yazıyı oku"
    }
  });
  const fmt = (iso) => new Intl.DateTimeFormat(H.lang === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso + "T00:00:00Z"));
  function render() {
    document.getElementById("blogList").innerHTML = H.data.GUIDES.map((g) => {
      const p = (H.L(g.p) || [])[0] || "";
      return `<a class="pg-card guide" href="article.html?id=${encodeURIComponent(g.id)}">
        <span class="g-img"><img src="${g.img}" alt="" width="800" height="450"></span>
        <span class="g-meta">${H.esc(H.t("blog.kind"))} · ${H.esc(fmt(g.date))}</span>
        <h3>${H.esc(H.L(g.t))}</h3>
        <p>${H.esc(p.length > 180 ? p.slice(0, 177).trim() + "…" : p)}</p>
        <span class="btn-link"><span>${H.esc(H.t("blog.read"))}</span>${H.svg("arrow")}</span>
      </a>`;
    }).join("");
  }
  render(); H.onLang(render);
})();
