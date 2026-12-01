/* b2b.html · B2B Event (Gemini · ALZ Revizyon 1 Ara 2026) */
(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s) => document.querySelector(s);

  H.addDict({
    en: {
      "b2b.docTitle": "B2B Event · ALZ Health Tourism Expos",
      "b2b.crumb": "B2B Event",
      "b2bp.eyebrowTag": "B2B Event",
      "b2bp.eyebrowSub": "Exhibitors with stands & invited professionals",
      "b2bp.title": "B2B meetings that open new partnerships",
      "b2bp.lead": "The B2B Event is open exclusively to exhibitors with stands and invited industry professionals. ALZ connects exhibiting hospitals, clinics, health centres and health tourism agencies with local agencies and physicians in pre-arranged one-to-one meetings. A free Professionals expo pass does not grant B2B access.",
      "b2bp.joinCta": "Join the B2B Event",
      "b2bp.howEy": "How it works",
      "b2bp.howT": "Three steps, coordinated by ALZ",
      "b2bp.s1t": "Share your organisation details, target markets and the expo you wish to join.",
      "b2bp.s2t": "Our team reviews eligibility and matches exhibitors with invited health tourism agencies and physicians from the host country.",
      "b2bp.s3": "Meet at the expo",
      "b2bp.s3t": "Hold structured one-to-one meetings in the dedicated B2B area across both expo days.",
      "b2bp.whoEy": "Who you meet",
      "b2bp.whoT": "Industry professionals in the B2B area",
      "b2bp.whoL": "B2B access is curated by ALZ exclusively for exhibitors with stands and invited healthcare professionals.",
      "b2bp.profEy": "Exhibitor profile",
      "b2bp.profT": "Who exhibits and joins the meetings",
      "b2bp.profL": "Senior representatives of exhibiting healthcare providers and health tourism agencies meet invited industry partners in the B2B area.",
      "b2bp.dayEy": "Programme · London",
      "b2bp.dayT": "5–6 February 2027 · B2B Event",
      "b2bp.dayL": "Fri 5 Feb 14:00–18:00 · Sat 6 Feb 11:00–18:00 (London time) · QEII Centre, Westminster · Exhibitors with stands and invited professionals only.",
      "b2bp.photoAlt": "One-to-one B2B meetings at Health Tourism Expos",
      "b2bp.photoT": "Dedicated B2B Area · QEII Centre",
      "b2bp.photoS": "Matched one-to-one meeting tables for exhibiting providers, invited health tourism agencies and physicians.",
      "b2bp.n1b": "One-to-one",
      "b2bp.n1": "one-to-one B2B meetings",
      "b2bp.n2": "treatment agreements across expos",
      "b2bp.n3": "expos",
      "b2bp.ctaT": "Join the B2B Event",
      "b2bp.ctaL": "Contact the ALZ team for B2B participation criteria and application details. Our team replies within one working day."
    },
    tr: {
      "b2b.docTitle": "B2B Etkinliği · ALZ Health Tourism Expos",
      "b2b.crumb": "B2B Etkinliği",
      "b2bp.eyebrowTag": "B2B Etkinliği",
      "b2bp.eyebrowSub": "Standlı katılımcılar ve davetli sektör profesyonelleri",
      "b2bp.title": "Yeni iş birliklerinin kapısını açan B2B görüşmeleri",
      "b2bp.lead": "B2B Etkinliği, yalnızca standlı katılımcılara ve özel olarak davet edilen sektör profesyonellerine açıktır. ALZ; standlı hastane, klinik, sağlık merkezi ve sağlık turizmi acentelerini yerel acenteler ve hekimlerle önceden planlanmış ikili görüşmelerde buluşturur. Ücretsiz profesyonel fuar bileti B2B daveti yerine geçmez.",
      "b2bp.joinCta": "B2B Etkinliğine Katılın",
      "b2bp.howEy": "Nasıl işler",
      "b2bp.howT": "ALZ’nin yürüttüğü üç adım",
      "b2bp.s1t": "Kurum bilgilerinizi, hedef pazarlarınızı ve ilgilendiğiniz fuarı ekibimize iletin.",
      "b2bp.s2t": "Ekibimiz uygunluk ve davet sürecini yürütür; standlı katılımcıları ev sahibi ülkedeki sağlık turizmi acenteleri ve hekimlerle eşleştirir.",
      "b2bp.s3": "Fuarda buluşun",
      "b2bp.s3t": "Fuarın iki gününde ayrı B2B alanında planlanan ikili iş görüşmelerinizi gerçekleştirin.",
      "b2bp.whoEy": "Kimlerle görüşürsünüz",
      "b2bp.whoT": "B2B alanında sektör profesyonelleri",
      "b2bp.whoL": "B2B alanı yalnızca standlı katılımcılar ve ALZ tarafından davet edilen sağlık sektörü profesyonellerine açıktır.",
      "b2bp.profEy": "Katılımcı profili",
      "b2bp.profT": "Kimler katılıyor ve görüşmelere giriyor",
      "b2bp.profL": "Standlı sağlık kuruluşları ve sağlık turizmi acentelerinin üst düzey temsilcileri, davetli sektör ortaklarıyla B2B alanında bir araya gelir.",
      "b2bp.dayEy": "Program · Londra",
      "b2bp.dayT": "5–6 Şubat 2027 · B2B Etkinliği",
      "b2bp.dayL": "5 Şubat Cuma 14:00–18:00 · 6 Şubat Cumartesi 11:00–18:00 (Londra yerel saati) · QEII Centre, Westminster · Yalnızca standlı katılımcılar ve davetli profesyoneller.",
      "b2bp.photoAlt": "Health Tourism Expos kapsamında ikili B2B iş görüşmeleri",
      "b2bp.photoT": "Özel B2B Görüşme Alanı · QEII Centre",
      "b2bp.photoS": "Standlı katılımcılar ile davetli sağlık turizmi acenteleri ve hekimler için eşleştirilmiş ikili görüşme masaları.",
      "b2bp.n1b": "Bire bir",
      "b2bp.n1": "ikili B2B görüşmeleri",
      "b2bp.n2": "fuarlarda tedavi anlaşması",
      "b2bp.n3": "fuar",
      "b2bp.ctaT": "B2B Etkinliğine Katılın",
      "b2bp.ctaL": "B2B katılım koşulları ve başvuru süreci için ALZ ekibine ulaşın. Ekibimiz bir iş günü içinde dönüş yapar."
    }
  });

  const WHO = [
    { i: "users",
      t: { en: "Health tourism agencies", tr: "Sağlık turizmi acenteleri" },
      d: { en: "Invited facilitators and partner agencies active in the host country.", tr: "Fuarın düzenlendiği ülkede faaliyet gösteren davetli sağlık turizmi acenteleri." } },
    { i: "cardio",
      t: { en: "Physicians & specialists", tr: "Hekimler ve uzmanlar" },
      d: { en: "Invited physicians across specialties exploring clinical collaborations.", tr: "Klinik iş birlikleri ve yönlendirme ağları için davet edilen hekimler." } },
    { i: "building",
      t: { en: "Exhibiting hospitals & clinics", tr: "Standlı hastane ve klinikler" },
      d: { en: "Exhibiting providers connect for international referrals and partnerships.", tr: "Standlı sağlık kuruluşları uluslararası iş birliği için bir araya gelir." } },
    { i: "briefcase",
      t: { en: "Health centres & medical coordinators", tr: "Sağlık merkezleri ve koordinatörler" },
      d: { en: "Invited healthcare representatives and international coordination teams.", tr: "Davetli sağlık merkezi yöneticileri ve uluslararası koordinasyon ekipleri." } }
  ];

  const PROF = [
    ["Hospitals", "Hastaneler"],
    ["Clinics", "Klinikler"],
    ["Health centres", "Sağlık merkezleri"],
    ["Health tourism agencies", "Sağlık turizmi acenteleri"],
    ["Aesthetic & reconstructive surgery clinics", "Estetik ve rekonstrüktif cerrahi klinikleri"],
    ["Dental health & aesthetic clinics", "Diş sağlığı ve estetik klinikleri"],
    ["Eye hospitals", "Göz hastaneleri"],
    ["Hair transplant clinics", "Saç ekimi klinikleri"],
    ["IVF and fertility centres", "Tüp bebek ve doğurganlık merkezleri"],
    ["Bariatric surgery clinics", "Obezite cerrahisi klinikleri"],
    ["Oncology centres", "Onkoloji merkezleri"],
    ["Organ transplant centres", "Organ nakli merkezleri"],
    ["Physiotherapy & rehabilitation centres", "Fizik tedavi ve rehabilitasyon merkezleri"],
    ["Thermal health & wellness resorts", "Termal sağlık ve kür merkezleri"],
    ["Hotels", "Oteller"]
  ];

  const NUM_ICONS = ["briefcase", "verified", "globe"];

  function formatB2BLine() {
    const prog = H.data.PROGRAMME || [];
    const slots = [];
    prog.forEach((day) => {
      const b2b = (day.items || []).find((it) => /b2b/i.test(it.t?.en || "") || /b2b/i.test(it.t?.tr || ""));
      if (!b2b) return;
      const dayLabel = (H.L(day.day) || "").split(" · ").slice(1).join(" · ") || H.L(day.day);
      slots.push(`${dayLabel} ${b2b.time}`);
    });
    if (!slots.length) return H.t("b2bp.dayL");
    return H.lang === "tr"
      ? `${slots.join(" · ")} (Londra yerel saati) · QEII Centre, Westminster · Yalnızca standlı katılımcılar ve davetli sektör profesyonelleri.`
      : `${slots.join(" · ")} (London time) · QEII Centre, Westminster · Exhibitors with stands and invited professionals only.`;
  }

  function render() {
    const lang = H.lang;
    $("#b2bWhoList").innerHTML = WHO.map((w) =>
      `<div class="pg-card who"><span class="ic">${H.svg(w.i, "ico")}</span><h3>${H.esc(H.L(w.t))}</h3><p>${H.esc(H.L(w.d))}</p></div>`
    ).join("");
    $("#b2bProfList").innerHTML = PROF.map((p) => `<li>${H.esc(lang === "tr" ? p[1] : p[0])}</li>`).join("");

    const schedEl = $("#b2bScheduleLine");
    if (schedEl) schedEl.textContent = formatB2BLine();

    const dayWrap = document.querySelector(".wrap.day");
    if (dayWrap) {
      let split = dayWrap.querySelector(".b2b-day-split");
      if (!split) {
        const head = dayWrap.querySelector(".pg-head");
        const nums = dayWrap.querySelector(".nums");
        split = document.createElement("div");
        split.className = "b2b-day-split";
        const left = document.createElement("div");
        left.className = "b2b-day-left";
        if (head) left.appendChild(head);
        if (nums) left.appendChild(nums);
        const fig = document.createElement("figure");
        fig.className = "b2b-day-fig ticks";
        split.appendChild(left);
        split.appendChild(fig);
        dayWrap.appendChild(split);
      }
      const fig = dayWrap.querySelector(".b2b-day-fig");
      if (fig) {
        fig.innerHTML = `
          <img src="assets/media/expo/b2b-meeting.jpg" alt="${H.esc(H.t("b2bp.photoAlt"))}" width="960" height="640">
          <figcaption>
            <strong>${H.esc(H.t("b2bp.photoT"))}</strong>
            <span>${H.esc(H.t("b2bp.photoS"))}</span>
          </figcaption>`;
      }
      dayWrap.querySelectorAll(".nums .pg-card").forEach((card, idx) => {
        if (!card.querySelector(".b2b-kpi-ic")) {
          const ic = document.createElement("span");
          ic.className = "b2b-kpi-ic";
          ic.innerHTML = H.svg(NUM_ICONS[idx] || "briefcase", "ico");
          card.prepend(ic);
        }
      });
    }
  }
  render(); H.onLang(render);
})();
