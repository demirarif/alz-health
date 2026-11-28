// Source-backed additions and verified city/event photography for calendar and detail pages.
const { EVENTS } = window.HTE.data;
const legacy = "https://healthtourismexpos.com";

export const EVENT_MEDIA = {
  london: {
    card: "assets/media/event/london-westminster.webp",
    hero: "assets/media/event/london-westminster.webp",
    venue: "assets/media/event/london-qeii.webp",
    alt: { en: "Health Tourism Expo flags outside Westminster Abbey in London", tr: "Londra'da Westminster Abbey önünde Health Tourism Expo bayrakları" },
    note: { en: "Previous London edition · ALZ International", tr: "Önceki Londra fuarı · ALZ International" }
  },
  dus: {
    card: "assets/media/city/duesseldorf-1.webp",
    hero: "assets/media/city/duesseldorf-1.webp",
    venue: "assets/media/event/duesseldorf-b2b.webp",
    alt: { en: "Düsseldorf Medienhafen waterfront skyline", tr: "Düsseldorf Medienhafen sahil silüeti" },
    note: { en: "Düsseldorf · Dietmar Rabich (CC BY-SA 4.0)", tr: "Düsseldorf · Dietmar Rabich (CC BY-SA 4.0)" }
  },
  man26: {
    card: "assets/media/city/manchester-3.webp",
    hero: "assets/media/city/manchester-3.webp",
    alt: { en: "Manchester city skyline", tr: "Manchester şehir silüeti" },
    note: { en: "Manchester · Anthony Parkes (CC BY-SA 2.0)", tr: "Manchester · Anthony Parkes (CC BY-SA 2.0)" }
  },
  dus26: {
    card: "assets/media/event/duesseldorf-b2b.webp",
    hero: "assets/media/event/duesseldorf-b2b.webp",
    alt: { en: "B2B meeting area at the Düsseldorf edition", tr: "Düsseldorf fuarında B2B görüşme alanı" },
    note: { en: "Düsseldorf 2026 · ALZ International", tr: "Düsseldorf 2026 · ALZ International" }
  },
  kz26: {
    card: "assets/media/city/almatyb-2.webp",
    hero: "assets/media/city/almatyb-2.webp",
    alt: { en: "Almaty skyline viewed from Kök Töbe hill", tr: "Kök Töbe tepesinden Almatı şehir silüeti" },
    note: { en: "Almaty · Dauren Nabijan (CC0)", tr: "Almatı · Dauren Nabijan (CC0)" }
  },
  lon26: {
    card: "assets/media/event/london-qeii.webp",
    hero: "assets/media/event/london-qeii.webp",
    alt: { en: "ALZ banner at the QEII Centre entrance in London", tr: "Londra QEII Centre girişinde ALZ afişi" },
    note: { en: "London 2026 · ALZ International", tr: "Londra 2026 · ALZ International" }
  },
  fra25: {
    card: "assets/media/city/frankfurt-3.webp",
    hero: "assets/media/city/frankfurt-3.webp",
    alt: { en: "Frankfurt am Main skyline illuminated at night", tr: "Frankfurt am Main gece silüeti" },
    note: { en: "Frankfurt · Jörg Braukmann (CC BY-SA 4.0)", tr: "Frankfurt · Jörg Braukmann (CC BY-SA 4.0)" }
  },
  kz25: {
    card: "assets/media/city/almaty-1.webp",
    hero: "assets/media/city/almaty-1.webp",
    alt: { en: "Mountain panorama above Almaty, Kazakhstan", tr: "Almatı, Kazakistan dağ manzarası" },
    note: { en: "Almaty · Matti Blume (CC BY-SA 4.0)", tr: "Almatı · Matti Blume (CC BY-SA 4.0)" }
  },
  ber25: {
    card: "assets/media/city/berlin-2.webp",
    hero: "assets/media/city/berlin-2.webp",
    alt: { en: "Brandenburg Gate in Berlin at morning light", tr: "Sabah ışığında Berlin Brandenburg Kapısı" },
    note: { en: "Berlin · Thomas Wolf (CC BY-SA 3.0)", tr: "Berlin · Thomas Wolf (CC BY-SA 3.0)" }
  },
  lon25: {
    card: "assets/media/event/london-2025.webp",
    hero: "assets/media/event/london-2025.webp",
    alt: { en: "Visitors at the 2nd London Health Tourism Expo", tr: "2. Londra Sağlık Turizmi Fuarı ziyaretçileri" },
    note: { en: "London 2025 · ALZ International", tr: "Londra 2025 · ALZ International" }
  },
  fra24: {
    card: "assets/media/city/frankfurt-1.webp",
    hero: "assets/media/city/frankfurt-1.webp",
    alt: { en: "Frankfurt financial district skyline along the Main river", tr: "Main Nehri boyunca Frankfurt şehir silüeti" },
    note: { en: "Frankfurt · Thomas Wolf (CC BY-SA 3.0)", tr: "Frankfurt · Thomas Wolf (CC BY-SA 3.0)" }
  },
  mos24: {
    card: "assets/media/city/moscowb-1.webp",
    hero: "assets/media/city/moscowb-1.webp",
    alt: { en: "St. Basil's Cathedral on Red Square in Moscow", tr: "Moskova Kızıl Meydan'da Aziz Vasil Katedrali" },
    note: { en: "Moscow · Юрий Д.К. (CC BY 4.0)", tr: "Moskova · Юрий Д.К. (CC BY 4.0)" }
  },
  lon24: {
    card: "assets/media/city/london-1.webp",
    hero: "assets/media/city/london-1.webp",
    alt: { en: "St Paul's Cathedral and City of London from the River Thames", tr: "Thames Nehri'nden St Paul Katedrali ve Londra silüeti" },
    note: { en: "London · Ввласенко (CC BY-SA 3.0)", tr: "Londra · Ввласенко (CC BY-SA 3.0)" }
  },
  baku24: {
    card: "assets/media/city/baku-1.webp",
    hero: "assets/media/city/baku-1.webp",
    alt: { en: "Flame Towers viewed from Baku boulevard", tr: "Bakü Bulvarı'ndan Alev Kuleleri görünümü" },
    note: { en: "Baku · Xoncha (CC BY-SA 4.0)", tr: "Bakü · Xoncha (CC BY-SA 4.0)" }
  },
  ber24: {
    card: "assets/media/city/berlin-1.webp",
    hero: "assets/media/city/berlin-1.webp",
    alt: { en: "Brandenburg Gate in Berlin at night", tr: "Gece aydınlatmasıyla Berlin Brandenburg Kapısı" },
    note: { en: "Berlin · Thomas Wolf (CC BY-SA 3.0)", tr: "Berlin · Thomas Wolf (CC BY-SA 3.0)" }
  },
  fra23: {
    card: "assets/media/city/frankfurt-2.webp",
    hero: "assets/media/city/frankfurt-2.webp",
    alt: { en: "Panoramic view of Frankfurt am Main skyline", tr: "Frankfurt am Main panoramik şehir görünümü" },
    note: { en: "Frankfurt · Nicolas Scheuer (CC BY-SA 2.5)", tr: "Frankfurt · Nicolas Scheuer (CC BY-SA 2.5)" }
  },
  ams23: {
    card: "assets/media/city/amsterdam-2.webp",
    hero: "assets/media/city/amsterdam-2.webp",
    alt: { en: "Canal houses along Damrak in Amsterdam at golden hour", tr: "Gün batımında Amsterdam Damrak kanal evleri" },
    note: { en: "Amsterdam · Basile Morin (CC BY-SA 4.0)", tr: "Amsterdam · Basile Morin (CC BY-SA 4.0)" }
  },
  ber23: {
    card: "assets/media/city/berlin-3.webp",
    hero: "assets/media/city/berlin-3.webp",
    alt: { en: "Illuminated Brandenburg Gate in Berlin", tr: "Berlin Brandenburg Kapısı akşam görünümü" },
    note: { en: "Berlin · Thomas Wolf (CC BY-SA 3.0)", tr: "Berlin · Thomas Wolf (CC BY-SA 3.0)" }
  },
  ams22: {
    card: "assets/media/city/amsterdam-1.webp",
    hero: "assets/media/city/amsterdam-1.webp",
    alt: { en: "Water reflection of historic canal houses in Amsterdam at blue hour", tr: "Mavi saatte Amsterdam kanal evlerinin su yansıması" },
    note: { en: "Amsterdam · Basile Morin (CC BY-SA 4.0)", tr: "Amsterdam · Basile Morin (CC BY-SA 4.0)" }
  }
};

const additions = {
  ams22: {
    iso: "2022-05-20",
    dates: { en: "20–21 May 2022", tr: "20–21 Mayıs 2022" },
    venue: "Postillion Hotel & Convention Centre",
    addr: "Paul van Vlissingenstraat 9-11, Amsterdam",
    source: "https://www.ayto.org.tr/tr/haber/3034"
  },
  ber23: {
    iso: "2023-01-16",
    dates: { en: "16–17 January 2023", tr: "16–17 Ocak 2023" },
    source: "https://td-ihk.de/Content/MainSite/assets/files/BERLIN%20HEALTH%20TOURI%CC%87SM%20EXPO%20BROCHURE%20GERMAN.pdf"
  },
  mos24: {
    iso: "2024-10-04",
    dates: { en: "4–5 October 2024", tr: "4–5 Ekim 2024" },
    venue: "Radisson Slavyanskaya Hotel & Business Center",
    addr: "Square of Europe 2, Moscow",
    source: `${legacy}/tr/etkinlikler-2024/`
  },
  london: { source: `${legacy}/events/4th-london-international-health-tourism-expo/` },
  dus: { source: `${legacy}/events/2nd-dusseldorf-international-health-tourism-expo/` }
};

export const events = EVENTS.map((event) => {
  const media = EVENT_MEDIA[event.id] || {};
  return {
    ...event,
    source: event.year >= 2023 && event.year <= 2026 ? `${legacy}/tr/etkinlikler-${event.year}/` : null,
    ...additions[event.id],
    cardImg: media.card || event.img || "assets/media/city/london-1.webp",
    heroImg: media.hero || media.card || event.img || "assets/media/city/london-1.webp",
    venueImg: media.venue || media.card || event.img || "assets/media/city/london-1.webp",
    mediaAlt: media.alt || event.alt || { en: event.edition.en, tr: event.edition.tr },
    mediaNote: media.note || event.note || null
  };
});
