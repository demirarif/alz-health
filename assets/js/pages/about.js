/* about.html · ALZ International & Health Tourism Expos (Gemini · G6 + M17-g visual track record) */
import { events } from "./_event-data.js";

(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s) => document.querySelector(s);

  H.addDict({
    en: {
      "about.docTitle": "About ALZ International · Health Tourism Expos",
      "about.breadcrumb": "Breadcrumb",
      "about.home": "Home",
      "about.crumb": "About ALZ International",
      "about.eyebrow": "ALZ International · Since 2022",
      "about.title": "Setting the standard for international health tourism expos",
      "about.lead": "ALZ International is the first private-sector fair company licensed by the Ministry of Trade of Türkiye to organise fairs abroad — connecting accredited hospitals, clinics and health tourism agencies with thousands of visitors across Europe and Asia.",
      "about.ctaEvents": "Explore all 19 expos",
      "about.ctaContact": "Contact ALZ",
      "about.numsAria": "Key milestones since 2022",
      "about.n1": "international expos since 2022",
      "about.n2": "cities across 6 countries",
      "about.n3": "visitors welcomed to date",
      "about.n4": "treatment agreements facilitated",
      "about.storyEy": "Who we are",
      "about.storyT": "One trusted meeting point for patients and healthcare leaders",
      "about.p1": "Health Tourism Expos brings internationally accredited hospitals, specialist clinics, thermal resorts and health tourism agencies together with individuals actively seeking dental care, aesthetic surgery, hair transplantation, eye care, oncology, orthopaedics, bariatric surgery and IVF.",
      "about.p2": "Across Amsterdam, Berlin, Frankfurt, Baku, Moscow, Almaty, Düsseldorf, Manchester and London, our expos have earned recognition from both healthcare institutions and the public for transparent face-to-face consultations and structured B2B cooperation.",
      "about.p3": "Every edition is backed by institutional licensing, pre-event market promotion in the host city and dedicated on-site coordination by our Ankara and İstanbul teams.",
      "about.imgAlt": "ALZ Health Tourism Expo flags at Westminster Abbey in London",
      "about.figT": "Ministry of Trade Licensed Organiser",
      "about.figS": "Strategic alliance with Global Healthcare Accreditation (GHA) and supported by Türkiye's leading trade bodies.",
      "about.licEy": "Licences & institutional support",
      "about.licT": "Official authorisation and international accreditation alliance",
      "about.licL": "ALZ International operates with full Ministry of Trade authorisation and institutional backing from Türkiye's foremost commerce and service-export unions.",
      "about.supEy": "Supporting institutions & strategic partner",
      "about.l1": "Ministry of Trade of Türkiye",
      "about.timeEy": "Track record · 2022–2027",
      "about.timeT": "19 expos across 9 cities and 6 countries",
      "about.timeL": "From our first Amsterdam edition in 2022 to London and Düsseldorf in 2027 — select any edition to explore details.",
      "about.allCalendar": "Open full calendar",
      "about.upcoming": "Upcoming",
      "about.past": "Past",
      "about.offEy": "Our offices",
      "about.offT": "ALZ International in Ankara and İstanbul",
      "about.ankT": "Ankara Headquarters",
      "about.istT": "İstanbul Office",
      "about.ctaT": "Join us at London 2027",
      "about.ctaL": "Whether you are visiting for treatment guidance or representing a hospital, our team is ready to help.",
      "about.ctaPass": "Get your free pass",
      "about.ctaExhibit": "Exhibit with us"
    },
    tr: {
      "about.docTitle": "Hakkımızda · ALZ International · Health Tourism Expos",
      "about.breadcrumb": "Sayfa yolu",
      "about.home": "Anasayfa",
      "about.crumb": "Hakkımızda",
      "about.eyebrow": "ALZ International · 2022'den beri",
      "about.title": "Uluslararası sağlık turizmi fuarlarında standardı belirliyoruz",
      "about.lead": "ALZ International, T.C. Ticaret Bakanlığı'ndan yurt dışında fuar düzenleme yetkisi alan ilk özel sektör fuarcılık kuruluşu olarak akredite hastane, klinik ve sağlık turizmi acentelerini Avrupa ve Asya'da binlerce ziyaretçiyle buluşturur.",
      "about.ctaEvents": "19 fuarın tamamını inceleyin",
      "about.ctaContact": "İletişime geçin",
      "about.numsAria": "2022'den bu yana dönüm noktaları",
      "about.n1": "uluslararası fuar · 2022'den beri",
      "about.n2": "şehir · 6 ülke",
      "about.n3": "ağırlanan ziyaretçi",
      "about.n4": "gerçekleşen tedavi anlaşması",
      "about.storyEy": "Biz kimiz",
      "about.storyT": "Hastalar ve sağlık sektörü liderleri için güvenilir buluşma noktası",
      "about.p1": "Health Tourism Expos; uluslararası akreditasyona sahip hastaneleri, uzman klinikleri, termal tesisleri ve sağlık turizmi acentelerini diş sağlığı, estetik cerrahi, saç ekimi, göz tedavileri, onkoloji, ortopedi, bariatrik cerrahi ve tüp bebek arayan bireylerle bir araya getirir.",
      "about.p2": "Amsterdam, Berlin, Frankfurt, Bakü, Moskova, Almatı, Düsseldorf, Manchester ve Londra'da düzenlenen fuarlarımız; şeffaf yüz yüze görüşmeler ve planlı B2B iş birlikleriyle hem sağlık kurumlarının hem de ziyaretçilerin yüksek takdirini kazanmıştır.",
      "about.p3": "Her fuar; resmi yetki belgeleri, ev sahibi şehirde etkinlik öncesi tanıtım çalışmaları ve Ankara ile İstanbul ekiplerimizin saha koordinasyonuyla yürütülür.",
      "about.imgAlt": "Londra Westminster Abbey önünde ALZ Sağlık Turizmi Fuarı bayrakları",
      "about.figT": "T.C. Ticaret Bakanlığı Yetkili Organizatörü",
      "about.figS": "Global Healthcare Accreditation (GHA) ile stratejik iş birliği ve Türkiye'nin önde gelen kurumlarının desteğiyle.",
      "about.licEy": "Lisanslar ve kurumsal destek",
      "about.licT": "Resmi yetki belgeleri ve uluslararası akreditasyon iş birliği",
      "about.licL": "ALZ International, T.C. Ticaret Bakanlığı yetkisi ve Türkiye'nin en güçlü ticaret ve hizmet ihracatı kuruluşlarının desteğiyle faaliyet gösterir.",
      "about.supEy": "Destekçi kurumlar ve stratejik ortak",
      "about.l1": "T.C. Ticaret Bakanlığı",
      "about.timeEy": "Fuar geçmişi · 2022–2027",
      "about.timeT": "9 şehir ve 6 ülkede 19 fuar",
      "about.timeL": "2022'deki ilk Amsterdam fuarından 2027 Londra ve Düsseldorf'a — detayları görmek için herhangi bir fuara tıklayın.",
      "about.allCalendar": "Tüm fuar takvimi",
      "about.upcoming": "Yaklaşan",
      "about.past": "Geçmiş",
      "about.offEy": "Ofislerimiz",
      "about.offT": "Ankara ve İstanbul'daki ALZ International ofisleri",
      "about.ankT": "Ankara Merkez Ofis",
      "about.istT": "İstanbul Ofisi",
      "about.ctaT": "Londra 2027'de yerinizi alın",
      "about.ctaL": "Tedavi araştırması için ziyaretçi olarak gelin veya kurumunuzla katılımcı olun; ekibimiz yardıma hazır.",
      "about.ctaPass": "Ücretsiz biletinizi alın",
      "about.ctaExhibit": "Katılımcı olun"
    }
  });

  const CREDS = [
    { i: "ministry",
      t: { en: "First private-sector foreign-fair licence", tr: "İlk özel sektör yurt dışı fuar yetkisi" },
      d: { en: "ALZ International is the first private-sector fair company licensed by the Ministry of Trade of Türkiye to organise fairs abroad.", tr: "ALZ International, T.C. Ticaret Bakanlığı'ndan yurt dışında fuar düzenleme yetkisi alan ilk özel sektör fuarcılık şirketidir." } },
    { i: "verified",
      t: { en: "National participation licence (2024)", tr: "Milli katılım yetki belgesi (2024)" },
      d: { en: "Authorised by the Ministry of Trade of Türkiye for national participation in international fairs abroad since 2024.", tr: "2024 itibarıyla T.C. Ticaret Bakanlığı yurt dışı fuarlarda milli katılım organizasyonu yetkisine sahiptir." } },
    { i: "accredited",
      t: { en: "Strategic alliance with GHA", tr: "GHA ile stratejik iş birliği" },
      d: { en: "Partnering with Global Healthcare Accreditation (GHA) to champion international patient safety and quality standards.", tr: "Uluslararası hasta güvenliği ve kalite standartlarını desteklemek amacıyla Global Healthcare Accreditation (GHA) ile stratejik iş birliği yürütür." } },
    { i: "globe",
      t: { en: "Backed by Türkiye's trade bodies", tr: "Türkiye'nin öncü kurumlarının desteği" },
      d: { en: "Supported by the Ministry of Trade of Türkiye, TOBB, DEİK, TÜRSAB and the Service Exporters' Association (HİB).", tr: "T.C. Ticaret Bakanlığı, TOBB, DEİK, TÜRSAB ve Hizmet İhracatçıları Birliği (HİB) desteğiyle düzenlenir." } }
  ];

  function render() {
    $("#abCredGrid").innerHTML = CREDS.map((c) =>
      `<article class="pg-card who"><span class="ic">${H.svg(c.i, "ico")}</span><h3>${H.esc(H.L(c.t))}</h3><p>${H.esc(H.L(c.d))}</p></article>`
    ).join("");

    const byYear = {};
    events.forEach((e) => { (byYear[e.year] = byYear[e.year] || []).push(e); });
    const years = Object.keys(byYear).sort((a, b) => Number(b) - Number(a));

    $("#abTimeline").innerHTML = years.map((yr) => {
      const items = byYear[yr].sort((a, b) => a.up ? a.iso.localeCompare(b.iso) : b.iso.localeCompare(a.iso));
      return `<div class="ab-year-row">
        <div class="ab-year-lbl">${yr}</div>
        <div class="ab-year-items" data-count="${items.length}">
          ${items.map((ev) => {
            const city = H.L(H.data.CITIES[ev.city]?.name || ev.city);
            return `<a class="ab-ev-pill${ev.up ? " is-up" : " is-past"}" href="event.html?id=${encodeURIComponent(ev.id)}">
              <span class="ab-ev-thumb">
                <img src="${H.esc(ev.cardImg)}" alt="" width="320" height="200">
                <em class="ab-ev-tag ${ev.up ? "up" : "past"}">${H.esc(H.t(ev.up ? "about.upcoming" : "about.past"))}</em>
              </span>
              <span class="ab-ev-info">
                <b>${H.esc(city)}</b>
                <span class="ab-ev-meta">${H.svg("calendar", "ico")}<span>${H.esc(H.L(ev.dates))}</span></span>
                <span class="ab-ev-meta">${H.svg("pin", "ico")}<span>${H.esc(ev.venue)}</span></span>
              </span>
            </a>`;
          }).join("")}
        </div>
      </div>`;
    }).join("");
  }

  render();
  H.onLang(render);
})();
