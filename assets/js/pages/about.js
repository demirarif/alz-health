/* about.html · ALZ International & Health Tourism Expos (Gemini · G6 + M17-g visual track record) */
(() => {
  const H = window.HTE; if (!H) return;
  const $ = (s) => document.querySelector(s);

  H.addDict({
    en: {
      "about.docTitle": "About ALZ International · Health Tourism Expos",
      "about.breadcrumb": "Breadcrumb",
      "about.home": "Home",
      "about.crumb": "About ALZ International",
      "about.eyebrow": "ALZ International",
      "about.title": "Setting the standard for international health tourism expos",
      "about.lead": "ALZ International is the first private-sector fair company licensed by the Ministry of Trade of Türkiye to organise fairs abroad — connecting hospitals, clinics, health centres and health tourism agencies with thousands of visitors across Europe and Asia.",
      "about.ctaEvents": "Explore all 19 expos",
      "about.ctaContact": "Contact ALZ",
      "about.numsTitle": "Our global reach in numbers",
      "about.n1": "international expos",
      "about.n2": "cities across 6 countries",
      "about.n3": "visitors welcomed",
      "about.n4": "treatment agreements facilitated",
      "about.storyEy": "Who we are",
      "about.storyT": "One trusted meeting point for visitors and healthcare leaders",
      "about.p1": "Health Tourism Expos brings hospitals, specialist clinics, health centres and health tourism agencies together with visitors exploring dental care, aesthetic surgery, hair transplantation, eye care, oncology, orthopaedics, obesity surgery and IVF.",
      "about.p2": "Across Amsterdam, Berlin, Frankfurt, Baku, Moscow, Almaty, Düsseldorf, Manchester and London, our expos connect visitors and industry professionals through face-to-face meetings and ALZ-coordinated B2B programmes.",
      "about.p3": "Every edition is backed by official licensing, targeted promotion in the host city and dedicated on-site coordination by our Ankara team.",
      "about.imgAlt": "ALZ Health Tourism Expo flags at Westminster Abbey in London",
      "about.figT": "Ministry of Trade Licensed Organiser",
      "about.figS": "Authorised by the Ministry of Trade of the Republic of Türkiye to organise international fairs abroad.",
      "about.licEy": "Official authorisation",
      "about.licT": "Licensed international fair organiser",
      "about.licL": "ALZ International operates with official Ministry of Trade of the Republic of Türkiye authorisation for international fairs abroad.",
      "about.timeEy": "Track record · 2022–2027",
      "about.timeT": "19 expos across 9 cities and 6 countries",
      "about.timeL": "From our first Amsterdam edition in 2022 to London and Düsseldorf in 2027 — select any edition to explore details.",
      "about.allCalendar": "Open full calendar",
      "about.upcoming": "Upcoming",
      "about.past": "Past",
      "about.offEy": "Our office",
      "about.offT": "ALZ International in Ankara",
      "about.ankT": "Ankara Headquarters",
      "about.ankAddr": "Dumlupınar Blv. No:6, Armada İş Merkezi K:6, Söğütözü, Ankara",
      "about.ctaT": "Join us at London 2027",
      "about.ctaL": "Whether you are visiting to explore healthcare options or representing a healthcare provider, our team is ready to help.",
      "about.ctaPass": "Get your free pass",
      "about.ctaExhibit": "Exhibit with us"
    },
    tr: {
      "about.docTitle": "Hakkımızda · ALZ International · Health Tourism Expos",
      "about.breadcrumb": "Sayfa yolu",
      "about.home": "Anasayfa",
      "about.crumb": "Hakkımızda",
      "about.eyebrow": "ALZ International",
      "about.title": "Uluslararası sağlık turizmi fuarlarında standardı belirliyoruz",
      "about.lead": "ALZ International, T.C. Ticaret Bakanlığı'ndan yurt dışında fuar düzenleme yetkisi alan ilk özel sektör fuarcılık kuruluşu olarak hastane, klinik, sağlık merkezi ve sağlık turizmi acentelerini Avrupa ve Asya'da binlerce ziyaretçiyle buluşturur.",
      "about.ctaEvents": "19 fuarın tamamını inceleyin",
      "about.ctaContact": "İletişime geçin",
      "about.numsTitle": "Sayılarla Küresel Başarımız",
      "about.n1": "uluslararası fuar",
      "about.n2": "şehir · 6 ülke",
      "about.n3": "ağırlanan ziyaretçi",
      "about.n4": "gerçekleşen tedavi anlaşması",
      "about.storyEy": "Biz kimiz",
      "about.storyT": "Ziyaretçiler ve sağlık sektörü liderleri için güvenilir buluşma noktası",
      "about.p1": "Health Tourism Expos; hastaneleri, uzman klinikleri, sağlık merkezlerini ve sağlık turizmi acentelerini diş sağlığı, estetik cerrahi, saç ekimi, göz tedavileri, onkoloji, ortopedi, obezite cerrahisi ve tüp bebek seçeneklerini araştıran ziyaretçilerle bir araya getirir.",
      "about.p2": "Amsterdam, Berlin, Frankfurt, Bakü, Moskova, Almatı, Düsseldorf, Manchester ve Londra'da düzenlenen fuarlarımız; yüz yüze görüşmeler ve ALZ'nin koordine ettiği B2B programlarıyla ziyaretçileri ve sektör profesyonellerini buluşturur.",
      "about.p3": "Her fuar; resmi yetki belgeleri, ev sahibi şehirde tanıtım çalışmaları ve Ankara merkezli ekibimizin saha koordinasyonuyla yürütülür.",
      "about.imgAlt": "Londra Westminster Abbey önünde ALZ Sağlık Turizmi Fuarı bayrakları",
      "about.figT": "T.C. Ticaret Bakanlığı Yetkili Organizatörü",
      "about.figS": "T.C. Ticaret Bakanlığı tarafından yurt dışında uluslararası fuar düzenlemek üzere yetkilendirilmiş organizatör.",
      "about.licEy": "Resmi yetki",
      "about.licT": "Yetkili uluslararası fuar organizatörü",
      "about.licL": "ALZ International, yurt dışında uluslararası fuar düzenleme alanında T.C. Ticaret Bakanlığı yetkisiyle faaliyet gösterir.",
      "about.timeEy": "Fuar geçmişi · 2022–2027",
      "about.timeT": "9 şehir ve 6 ülkede 19 fuar",
      "about.timeL": "2022'deki ilk Amsterdam fuarından 2027 Londra ve Düsseldorf'a — detayları görmek için herhangi bir fuara tıklayın.",
      "about.allCalendar": "Tüm fuar takvimi",
      "about.upcoming": "Yaklaşan",
      "about.past": "Geçmiş",
      "about.offEy": "Ofisimiz",
      "about.offT": "Ankara'daki ALZ International merkez ofisi",
      "about.ankT": "Ankara Merkez Ofis",
      "about.ankAddr": "Dumlupınar Blv. No:6, Armada İş Merkezi K:6, Söğütözü, Ankara",
      "about.ctaT": "Londra 2027'de yerinizi alın",
      "about.ctaL": "Sağlık seçeneklerini keşfetmek için ziyaretçi olarak gelin veya kurumunuzla katılımcı olun; ekibimiz yardıma hazır.",
      "about.ctaPass": "Ücretsiz biletinizi alın",
      "about.ctaExhibit": "Katılımcı olun"
    }
  });

  const EV_IMG = {
    london: "assets/media/event/london-westminster.webp",
    dus: "assets/media/city/duesseldorf-1.webp",
    man26: "assets/media/city/manchester-3.webp",
    dus26: "assets/media/event/duesseldorf-b2b.webp",
    kz26: "assets/media/city/almatyb-2.webp",
    lon26: "assets/media/event/london-qeii.webp",
    fra25: "assets/media/city/frankfurt-3.webp",
    kz25: "assets/media/city/almaty-1.webp",
    ber25: "assets/media/city/berlin-2.webp",
    lon25: "assets/media/event/london-2025.webp",
    fra24: "assets/media/city/frankfurt-1.webp",
    mos24: "assets/media/city/moscowb-1.webp",
    lon24: "assets/media/city/london-1.webp",
    baku24: "assets/media/city/baku-1.webp",
    ber24: "assets/media/city/berlin-1.webp",
    fra23: "assets/media/city/frankfurt-2.webp",
    ams23: "assets/media/city/amsterdam-2.webp",
    ber23: "assets/media/city/berlin-3.webp",
    ams22: "assets/media/city/amsterdam-1.webp"
  };

  const CREDS = [
    {
      i: "ministry",
      t: { en: "Authorised organiser by the Ministry of Trade of Türkiye", tr: "T.C. Ticaret Bakanlığı tarafından yetkilendirilmiş organizatör" },
      d: { en: "ALZ International is the first private-sector fair company licensed by the Ministry of Trade of the Republic of Türkiye to organise fairs abroad.", tr: "ALZ International, T.C. Ticaret Bakanlığı'ndan yurt dışında fuar düzenleme yetkisi alan ilk özel sektör fuarcılık şirketidir." }
    },
    {
      i: "verified",
      t: { en: "National participation licence (2024)", tr: "Milli katılım yetki belgesi (2024)" },
      d: { en: "Authorised by the Ministry of Trade of the Republic of Türkiye for national participation in international fairs abroad.", tr: "T.C. Ticaret Bakanlığı tarafından yurt dışı fuarlarda milli katılım organizasyonu yetkisine sahiptir." }
    }
  ];

  function render() {
    $("#abCredGrid").innerHTML = CREDS.map((c) =>
      `<article class="pg-card who"><span class="ic">${H.svg(c.i, "ico")}</span><h3>${H.esc(H.L(c.t))}</h3><p>${H.esc(H.L(c.d))}</p></article>`
    ).join("");

    const events = H.data.EVENTS || [];
    const byYear = {};
    events.forEach((e) => { (byYear[e.year] = byYear[e.year] || []).push(e); });
    const years = Object.keys(byYear).sort((a, b) => Number(b) - Number(a));

    $("#abTimeline").innerHTML = years.map((yr) => {
      const items = byYear[yr].sort((a, b) => b.iso.localeCompare(a.iso));
      return `<div class="ab-year-row">
        <div class="ab-year-lbl">${yr}</div>
        <div class="ab-year-items" data-count="${items.length}">
          ${items.map((ev) => {
        const city = H.L(H.data.CITIES[ev.city]?.name || ev.city);
        const img = EV_IMG[ev.id] || "assets/media/city/london-1.webp";
        return `<a class="ab-ev-pill${ev.up ? " is-up" : " is-past"}" href="event.html?id=${encodeURIComponent(ev.id)}">
              <span class="ab-ev-thumb">
                <img src="${H.esc(img)}" alt="" width="320" height="200">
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
