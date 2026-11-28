/* article.html?id=g1 · one guide (Claude · K4). */
(() => {
  const H = window.HTE; if (!H) return;
  H.addDict({
    en: { "article.docTitle": "Guide · ALZ Health Tourism Expos", "art.more": "More guides", "blog.crumb": "Guides", "art.missing": "This guide could not be found." },
    tr: { "article.docTitle": "Rehber · ALZ Health Tourism Expos", "art.more": "Diğer rehberler", "blog.crumb": "Rehberler", "art.missing": "Bu rehber bulunamadı." }
  });
  const id = new URLSearchParams(location.search).get("id") || "g1";
  const fmt = (iso) => new Intl.DateTimeFormat(H.lang === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso + "T00:00:00Z"));
  function render() {
    const G = H.data.GUIDES, g = G.find((x) => x.id === id) || G[0];
    document.getElementById("pgTitle").textContent = H.L(g.t);
    document.getElementById("artMeta").textContent = `${H.t("g.kind")} · ${fmt(g.date)}`;
    document.title = `${H.L(g.t)} · ALZ Health Tourism Expos`;
    const img = document.getElementById("artImg"); img.src = g.img; img.alt = H.L(g.t);
    document.getElementById("artBody").innerHTML = (H.L(g.p) || []).map((p) => `<p>${H.esc(p)}</p>`).join("");
    document.getElementById("artMoreList").innerHTML = G.filter((x) => x.id !== g.id).map((x) => `<a class="pg-card guide row" href="article.html?id=${encodeURIComponent(x.id)}">
        <span class="g-img"><img src="${x.img}" alt="" loading="lazy"></span>
        <span><span class="g-meta">${H.esc(H.t("g.kind"))} · ${H.esc(fmt(x.date))}</span><h3>${H.esc(H.L(x.t))}</h3></span>
      </a>`).join("");
  }
  render(); H.onLang(render);
})();
