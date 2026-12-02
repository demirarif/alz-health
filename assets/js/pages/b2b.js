/* b2b.html · B2B Event (Gemini · ALZ 2. PDF Revizyon 2 Ara 2026) */
(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s) => document.querySelector(s);

  H.addDict({
    en: {
      "b2b.docTitle": "B2B Event · ALZ Health Tourism Expos",
      "b2b.crumb": "B2B Event",
      "b2bp.eyebrowTag": "B2B Event",
      "b2bp.eyebrowSub": "Exhibitors with stands & invited professionals",
      "b2bp.title": "Meet international health tourism agencies one-to-one at the B2B Event",
      "b2bp.lead": "Across two days of the B2B Event, ALZ connects exhibiting hospitals, clinics and agencies in pre-arranged one-to-one meetings with health tourism agencies and healthcare specialists from the host country and more than 15 countries.",
      "b2bp.joinCta": "Join the B2B Event",
      "b2bp.howEy": "B2B Meeting System",
      "b2bp.howT": "How Does the B2B Meeting System Work?",
      "b2bp.sys1T": "Profile Review",
      "b2bp.sys1D": "Exhibiting hospitals, clinics and health tourism agencies review B2B participant profiles in advance and learn about their areas of activity.",
      "b2bp.sys2T": "Meeting Selection",
      "b2bp.sys2D": "Exhibitors select matching organisations by country, specialty and area of activity to schedule 20-minute appointments. Health tourism agencies from more than 15 countries participate alongside those from the host country.",
      "b2bp.sys3T": "On-Site Meetings",
      "b2bp.sys3D": "A dedicated meeting table is assigned to each B2B participant. Face-to-face meetings are held with selected organisations according to the pre-arranged schedule.",
      "b2bp.sys4T": "Post-Meeting Follow-Up",
      "b2bp.sys4D": "Following the meetings, participants continue communication, strengthen newly established business relationships and, where appropriate, visit healthcare institutions to finalise collaborations and agreements.",
      "b2bp.whoEy": "Who you meet",
      "b2bp.whoT": "B2B Participant Profile",
      "b2bp.whoL": "B2B access is curated by ALZ exclusively for exhibitors with stands and invited healthcare professionals.",
      "b2bp.profEy": "Exhibitor profile",
      "b2bp.profT": "Who exhibits and joins the meetings",
      "b2bp.profL": "Senior representatives of exhibiting healthcare providers and health tourism agencies meet invited industry partners in the B2B area.",
      "b2bp.dayEy": "Programme · London",
      "b2bp.dayT": "5–6 February 2027 · Friday – Saturday",
      "b2bp.dayL": "Fri 5 Feb 14:00–18:00 · Sat 6 Feb 11:00–18:00 (London time) · QEII Centre, Westminster · Exhibitors with stands and invited professionals only.",
      "b2bp.photoAlt": "One-to-one B2B meetings at Health Tourism Expos",
      "b2bp.photoT": "Dedicated B2B Area · QEII Centre",
      "b2bp.photoS": "Matched one-to-one meeting tables for exhibiting providers, invited health tourism agencies and physicians.",
      "b2bp.n1b": "One-to-One",
      "b2bp.n1": "pre-arranged meetings",
      "b2bp.n2": "treatment agreements across expos",
      "b2bp.n3": "countries participating",
      "b2bp.n4": "health tourism agencies",
      "b2bp.ctaT": "Join the B2B Event",
      "b2bp.ctaL": "Contact the ALZ team for B2B participation criteria and application details. Our team replies within one working day."
    },
    tr: {
      "b2b.docTitle": "B2B Etkinliği · ALZ Health Tourism Expos",
      "b2b.crumb": "B2B Etkinliği",
      "b2bp.eyebrowTag": "B2B Etkinliği",
      "b2bp.eyebrowSub": "Standlı katılımcılar ve davetli sektör profesyonelleri",
      "b2bp.title": "Uluslararası sağlık turizmi acenteleriyle B2B etkinliğinde bire bir görüşün",
      "b2bp.lead": "ALZ, iki gün boyunca düzenlenen B2B etkinliğinde stantlı katılımcı hastane, klinik ve acenteleri; fuarın düzenlendiği ülke başta olmak üzere 15’ten fazla ülkeden sağlık turizmi acenteleri ve sağlık uzmanlarıyla önceden planlanmış bire bir görüşmelerde buluşturur.",
      "b2bp.joinCta": "B2B Etkinliğine Katılın",
      "b2bp.howEy": "B2B Görüşme Sistemi",
      "b2bp.howT": "B2B Görüşme Sistemi Nasıl Çalışır?",
      "b2bp.sys1T": "Profil İnceleme",
      "b2bp.sys1D": "Stantlı katılımcı hastane, klinik ve sağlık turizmi acenteleri, B2B katılımcılarının profillerini önceden inceler ve faaliyet alanları hakkında bilgi edinir.",
      "b2bp.sys2T": "Görüşme Seçimi",
      "b2bp.sys2D": "Stantlı katılımcılar; ülke, branş ve faaliyet alanı kriterlerine göre hedeflerine uygun kurumları seçerek 20’şer dakikalık randevular oluşturur. Etkinliğe, fuarın düzenlendiği ülkenin yanı sıra 15’ten fazla ülkeden sağlık turizmi acentesi katılır.",
      "b2bp.sys3T": "Etkinlikteki Görüşmeler",
      "b2bp.sys3D": "Her B2B katılımcısına özel bir görüşme masası tahsis edilir. Önceden oluşturulan randevu programı doğrultusunda belirlenen kurumlarla yüz yüze görüşmeler gerçekleştirilir.",
      "b2bp.sys4T": "Görüşme Sonrası",
      "b2bp.sys4D": "Görüşmelerin ardından taraflar iletişimlerini sürdürür, kurulan iş bağlantılarını güçlendirir ve gerektiğinde sağlık kuruluşlarına ziyaretler gerçekleştirerek iş birliği ve anlaşma süreçlerini tamamlar.",
      "b2bp.whoEy": "Kimlerle görüşürsünüz",
      "b2bp.whoT": "B2B Katılımcı Profili",
      "b2bp.whoL": "B2B alanı yalnızca standlı katılımcılar ve ALZ tarafından davet edilen sağlık sektörü profesyonellerine açıktır.",
      "b2bp.profEy": "Katılımcı profili",
      "b2bp.profT": "Kimler katılıyor ve görüşmelere giriyor",
      "b2bp.profL": "Standlı sağlık kuruluşları ve sağlık turizmi acentelerinin üst düzey temsilcileri, davetli sektör ortaklarıyla B2B alanında bir araya gelir.",
      "b2bp.dayEy": "Program · Londra",
      "b2bp.dayT": "5–6 Şubat 2027 · Cuma – Cumartesi",
      "b2bp.dayL": "5 Şubat Cuma 14:00–18:00 · 6 Şubat Cumartesi 11:00–18:00 (Londra yerel saati) · QEII Centre, Westminster · Yalnızca standlı katılımcılar ve davetli profesyoneller.",
      "b2bp.photoAlt": "Health Tourism Expos kapsamında ikili B2B iş görüşmeleri",
      "b2bp.photoT": "Özel B2B Görüşme Alanı · QEII Centre",
      "b2bp.photoS": "Standlı katılımcılar ile davetli sağlık turizmi acenteleri ve hekimler için eşleştirilmiş ikili görüşme masaları.",
      "b2bp.n1b": "Bire Bir",
      "b2bp.n1": "önceden planlanmış görüşme",
      "b2bp.n2": "fuarlarda tedavi anlaşması",
      "b2bp.n3": "ülkeden katılım",
      "b2bp.n4": "sağlık turizmi acentesi",
      "b2bp.ctaT": "B2B Etkinliğine Katılın",
      "b2bp.ctaL": "B2B katılım koşulları ve başvuru süreci için ALZ ekibine ulaşın. Ekibimiz bir iş günü içinde dönüş yapar."
    }
  });

  const WHO = [
    {
      i: "users",
      t: { en: "Health Tourism Agencies", tr: "Sağlık Turizmi Acenteleri" },
      d: {
        en: "Agencies specialising in health tourism that facilitate international patient referrals.",
        tr: "Uluslararası hasta yönlendirmesi yapan ve sağlık turizmi alanında faaliyet gösteren acenteler."
      }
    },
    {
      i: "briefcase",
      t: { en: "Facilitators & Intermediary Organisations", tr: "Aracı Kurumlar" },
      d: {
        en: "Organisations that connect patients with healthcare providers and coordinate international medical travel processes.",
        tr: "Hastalar ile sağlık kuruluşları arasında bağlantı kuran ve uluslararası sağlık hizmetleri süreçlerini koordine eden kurumlar."
      }
    },
    {
      i: "cardio",
      t: { en: "Physicians", tr: "Hekimler" },
      d: {
        en: "Physicians across specialties, particularly family physicians, who are open to international collaborations.",
        tr: "Başta aile hekimleri olmak üzere farklı branşlarda faaliyet gösteren, uluslararası iş birliklerine açık hekimler."
      }
    }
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
    ["Orthopaedics", "Ortopedi"],
    ["Cardiology", "Kardiyoloji"],
    ["Neurology", "Nöroloji"],
    ["Psychiatry & mental health", "Psikiyatri ve ruh sağlığı"],
    ["Addiction treatment centres", "Bağımlılık tedavi merkezleri"],
    ["Longevity centres", "Longevity merkezleri"],
    ["Physiotherapy & rehabilitation centres", "Fizik tedavi ve rehabilitasyon merkezleri"],
    ["Thermal health & wellness resorts", "Termal sağlık ve kür merkezleri"],
    ["Hotels", "Oteller"]
  ];

  const NUM_ICONS = ["briefcase", "verified", "globe", "users"];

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

    document.querySelectorAll(".b2b-kpis .pg-card").forEach((card, idx) => {
      if (!card.querySelector(".b2b-kpi-ic")) {
        const ic = document.createElement("span");
        ic.className = "b2b-kpi-ic";
        ic.innerHTML = H.svg(NUM_ICONS[idx] || "briefcase", "ico");
        card.prepend(ic);
      }
    });
  }
  render(); H.onLang(render);
})();
