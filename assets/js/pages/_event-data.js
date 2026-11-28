// Source-backed additions for the calendar and detail pages.
const { EVENTS } = window.HTE.data;
const legacy = "https://healthtourismexpos.com";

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

export const events = EVENTS.map((event) => ({
  ...event,
  source: event.year >= 2023 && event.year <= 2026 ? `${legacy}/tr/etkinlikler-${event.year}/` : null,
  ...additions[event.id]
}));
