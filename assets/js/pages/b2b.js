/* b2b.html · B2B / Professionals (Claude · K2 + Gemini M17-g visual showcase). */
(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s) => document.querySelector(s);
  H.addDict({
    en: {
      "b2b.docTitle": "B2B meetings · ALZ Health Tourism Expos", "b2b.crumb": "B2B meetings",
      "b2bp.title": "B2B meetings that open new partnerships",
      "b2bp.lead": "On the B2B day of every expo, ALZ brings exhibiting hospitals, clinics and agencies together with local health tourism agencies, insurers and doctors in pre-arranged one-to-one meetings.",
      "b2bp.howEy": "How it works", "b2bp.howT": "Three steps, arranged by ALZ",
      "b2bp.s1t": "Tell us who you are and which markets you want to reach.",
      "b2bp.s2t": "We match you with agencies, insurers and doctors from the host country and set the appointments.",
      "b2bp.s3": "Meet at the expo", "b2bp.s3t": "On the B2B day you sit down for pre-scheduled one-to-one meetings at the venue.",
      "b2bp.whoEy": "Who you meet", "b2bp.whoT": "The people who send patients",
      "b2bp.whoL": "Every meeting is set by appointment between exhibitors and professionals working in the host country.",
      "b2bp.profEy": "Exhibitor profile", "b2bp.profT": "Who exhibits and joins the meetings",
      "b2bp.profL": "Senior representatives of healthcare providers and health tourism agencies take part; private-sector and NGO representatives join as visitors.",
      "b2bp.dayEy": "London 2027 · B2B day", "b2bp.dayT": "Saturday 6 February 2027", "b2bp.dayL": "10:15–19:00 · QEII Centre, Westminster · by appointment, arranged by ALZ",
      "b2bp.photoAlt": "Pre-scheduled one-to-one B2B meetings at Health Tourism Expos",
      "b2bp.photoT": "Dedicated B2B Lounge · QEII Centre",
      "b2bp.photoS": "Pre-matched tables with UK agencies, insurance representatives and physicians.",
      "b2bp.n1": "pre-scheduled meetings", "b2bp.n2": "treatment agreements at past expos", "b2bp.n3": "expos since 2022",
      "b2bp.ctaT": "Reserve your place in the B2B meetings", "b2bp.ctaL": "Our sales team replies within one working day."
    },
    tr: {
      "b2b.docTitle": "B2B görüşmeleri · ALZ Health Tourism Expos", "b2b.crumb": "B2B görüşmeleri",
      "b2bp.title": "Yeni iş birliklerinin kapısını açan B2B görüşmeleri",
      "b2bp.lead": "Her fuarın B2B gününde ALZ; standlı katılımcı hastane, klinik ve acenteleri, fuarın düzenlendiği ülkedeki sağlık turizmi acenteleri, sigorta şirketleri ve hekimlerle önceden planlanmış ikili görüşmelerde buluşturur.",
      "b2bp.howEy": "Nasıl işler", "b2bp.howT": "ALZ'nin planladığı üç adım",
      "b2bp.s1t": "Kim olduğunuzu ve hangi pazarlara ulaşmak istediğinizi bize iletin.",
      "b2bp.s2t": "Sizi fuarın düzenlendiği ülkedeki acente, sigorta ve hekimlerle eşleştirir, randevuları ayarlarız.",
      "b2bp.s3": "Fuarda buluşun", "b2bp.s3t": "B2B gününde fuar alanında önceden planlanmış ikili görüşmelere katılırsınız.",
      "b2bp.whoEy": "Kimlerle görüşürsünüz", "b2bp.whoT": "Hasta yönlendiren profesyoneller",
      "b2bp.whoL": "Her görüşme, katılımcılar ile fuarın düzenlendiği ülkede çalışan profesyoneller arasında randevuyla planlanır.",
      "b2bp.profEy": "Katılımcı profili", "b2bp.profT": "Kimler katılıyor ve görüşmelere giriyor",
      "b2bp.profL": "Sağlık hizmeti sunan kuruluşların ve sağlık turizmi acentelerinin üst düzey temsilcileri katılır; özel sektör ve STK temsilcileri ziyaretçi olarak yer alır.",
      "b2bp.dayEy": "Londra 2027 · B2B günü", "b2bp.dayT": "6 Şubat 2027 Cumartesi", "b2bp.dayL": "10:15–19:00 · QEII Centre, Westminster · randevulu, ALZ planlar",
      "b2bp.photoAlt": "Health Tourism Expos kapsamında önceden planlanmış ikili B2B görüşmeleri",
      "b2bp.photoT": "Özel B2B Görüşme Alanı · QEII Centre",
      "b2bp.photoS": "Birleşik Krallık acenteleri, sigorta yetkilileri ve hekimlerle eşleştirilmiş masalar.",
      "b2bp.n1": "önceden planlanmış görüşme", "b2bp.n2": "geçmiş fuarlarda tedavi anlaşması", "b2bp.n3": "fuar · 2022'den beri",
      "b2bp.ctaT": "B2B görüşmelerindeki yerinizi ayırtın", "b2bp.ctaL": "Satış ekibimiz bir iş günü içinde dönüş yapar."
    }
  });
  const WHO = [
    { i: "users", t: { en: "Local health tourism agencies", tr: "Yerel sağlık turizmi acenteleri" }, d: { en: "Facilitators who send patients abroad from the host country.", tr: "Fuarın düzenlendiği ülkeden yurt dışına hasta yönlendiren acenteler." } },
    { i: "verified", t: { en: "Insurance companies", tr: "Sigorta şirketleri" }, d: { en: "Insurers looking for partner hospitals and treatment packages.", tr: "Anlaşmalı hastane ve tedavi paketi arayan sigorta şirketleri." } },
    { i: "cardio", t: { en: "Doctors", tr: "Hekimler" }, d: { en: "Family physicians first, and doctors from every speciality.", tr: "Başta aile hekimleri olmak üzere tüm branşlardan hekimler." } },
    { i: "building", t: { en: "Hospitals and clinics", tr: "Hastaneler ve klinikler" }, d: { en: "Exhibiting providers meet one another for referrals and partnerships.", tr: "Standlı katılımcılar yönlendirme ve iş birliği için birbirleriyle de görüşür." } }
  ];
  const PROF = [
    ["Hospitals", "Hastaneler"], ["Aesthetic & reconstructive surgery clinics", "Estetik ve rekonstrüktif cerrahi klinikleri"], ["Dental health & aesthetic clinics", "Diş sağlığı ve estetik klinikleri"],
    ["Eye hospitals", "Göz hastaneleri"], ["Hair transplant clinics", "Saç ekimi klinikleri"], ["IVF and infertility centres", "Tüp bebek ve infertilite merkezleri"],
    ["Health tourism agencies", "Sağlık turizmi acenteleri"], ["Elderly care and living centres", "Yaşlı bakım ve yaşam merkezleri"], ["Bariatric surgery clinics", "Bariatrik cerrahi klinikleri"],
    ["Gastroenterology clinics", "Gastroenteroloji klinikleri"], ["Transplant services", "Organ nakli hizmetleri"], ["Oncology clinics", "Onkoloji klinikleri"],
    ["Physiotherapy & rehabilitation centres", "Fizik tedavi ve rehabilitasyon merkezleri"], ["Spa and wellness centres", "SPA ve sağlık merkezleri"], ["Hotels", "Oteller"],
    ["Weight-loss and diet clinics", "Zayıflama ve diyet klinikleri"], ["Thermal health and spa resorts", "Termal sağlık ve kür merkezleri"], ["Disability and geriatric centres", "Engelli ve geriatri merkezleri"]
  ];
  const NUM_ICONS = ["briefcase", "verified", "globe"];
  function render() {
    const lang = H.lang;
    $("#b2bWhoList").innerHTML = WHO.map((w) => `<div class="pg-card who"><span class="ic">${H.svg(w.i, "ico")}</span><h3>${H.esc(H.L(w.t))}</h3><p>${H.esc(H.L(w.d))}</p></div>`).join("");
    $("#b2bProfList").innerHTML = PROF.map((p) => `<li>${H.esc(lang === "tr" ? p[1] : p[0])}</li>`).join("");

    /* Enrich B2B Day section with real ALZ B2B networking photography + KPI card icons */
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
