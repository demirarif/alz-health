/* ALZ Health Tourism Expos · homepage demo. Everything works inside this page: no links to other pages. */
(() => {
  "use strict";
  // inner pages (body.inner) reuse this script: homepage-only elements resolve to harmless detached nodes there
  const INNER = document.body.classList.contains("inner");
  const $ = (s, r = document) => r.querySelector(s) || (INNER ? document.createElement(/video/i.test(s) ? "video" : "div") : null);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const ICONS = window.HTE_ICONS || {};
  const svg = (n, c = "gl") => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[n] || ""}</svg>`;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fill = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => (o[k] ?? ""));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mqMobile = matchMedia("(max-width: 767px)");
  const ARROW = () => svg("arrow");

  /* =============================== i18n =============================== */
  const DICT = {
    en: {
      "nav.b2bEvent": "B2B event", "st.title": "Our global reach in numbers", "care.ourExhibitors": "Our exhibitors", "b2b.join": "Enquire about B2B participation", "action.social": "Social links and tickets", "action.chat": "Expo assistant", "chat.title": "ALZ Expo Assistant", "chat.online": "AI-generated replies", "chat.today": "Today", "chat.reset": "New conversation", "chat.quickAria": "Suggested questions", "chat.directLabel": "Prefer direct support?", "chat.passSub": "London 2027 · Free QR entry", "chat.hint": "I can help with questions about the expo.", "chat.preview": "Chat is unavailable right now. Check the FAQ or contact the ALZ team.", "chat.input": "Type your message…", "chat.send": "Send", "chat.faq": "View FAQ",
      "doc.title": "ALZ Health Tourism Expos · London 2027", skip: "Skip to content",
      "wa.exAria": "Chat with the exhibitor team on WhatsApp",
      "rule.ctx": "London · Feb 2027", "trust.line": "Licensed by the Republic of Türkiye Ministry of Trade to organise fairs abroad · Strategic alliance with GHA · Supported by TOBB, DEİK, TÜRSAB and HİB", "trust.src": "Sources", "care.fillB2B": "Find B2B matches", "care.fillB2Bs": "Meet {x} specialists on the B2B day", "care.fillAll": "All exhibitors", "care.fillAlls": "Browse every exhibitor", "g.topic": "Guide",
      "nav.visitors": "Visitors", "nav.exhibitors": "Exhibitors", "nav.programme": "Programme", "nav.contact": "Contact",
      "nav.hospitals": "Exhibitors", "nav.events": "Expos", "nav.exhibit": "Exhibit with a stand", "nav.freepass": "Free pass",
      "header.events": "Our expos", "header.visit": "Visit", "header.exhibit": "Exhibit with a stand", "header.b2b": "B2B event", "header.pass": "Get a free pass",
      "menu.b2b": "Enquire about B2B",
      "aria.search": "Search", "aria.menu": "Menu", "aria.pause": "Pause background video", "aria.play": "Play background video", "aria.close": "Close",
      "aria.island": "Quick actions", "aria.clear": "Clear search", "aria.zin": "Zoom in", "aria.zout": "Zoom out", "aria.zfit": "Show all cities", "aria.prev": "Previous", "aria.next": "Next",
      "deck.choose": "Choose a card", "deck.card": "Card {i} of {n}", "deck.next": "Show next card",
      "hero.eyebrow": "4th International Health Tourism Expo", "hero.city": "London", "hero.meta": "5–6 February 2027 · QEII Centre, Westminster", "hero.date": "5–6 February 2027", "hero.dateDM": "5–6 February", "hero.venue": "QEII Centre, Westminster", "hero.free": "Free entry", "pg.home": "Home", "nav.about": "About ALZ", "nav.guides": "Blog", "lg.terms": "Terms and Conditions", "lg.privacy": "Privacy Statement", "lg.cookies": "Cookie Policy", "lg.imprint": "Imprint", "lg.disclaimer": "Disclaimer", "lg.group": "Legal", "aud.pub": "Visitor", "aud.b2b": "Professionals", "aud.b2bSub": "Hospitals, Clinics & Health Tourism Agencies", "wa.tip": "Write on WhatsApp", "wa.bubble": "Hi! Can I get information about the London expo?", "wa.aria": "Write to us on WhatsApp", "wa.ex": "Write on WhatsApp", "wa.now": "Chat with the exhibitor team", "wa.msg": "Hello! I have a question about Health Tourism Expo London 2027.", "f.phoneReq": "Mobile phone (with country code)",
      "cd.d": "Days", "cd.h": "Hours", "cd.m": "Min", "cd.s": "Sec", "hero.programme": "View programme", "hero.all": "All 2027 expos",
      "ev.eyebrow": "Expos", "ev.title": "Meet us in your city", "ev.all": "All", "ev.up": "Upcoming", "ev.past": "Past", "ev.legendUp": "Upcoming", "ev.legendPast": "Past",
      "ev.details": "Details", "ev.pass": "Free pass", "ev.free": "Free entry", "ev.twoDays": "2 days", "ev.b2b": "B2B day", "ev.cal": "Add to calendar", "ev.programme": "Programme",
      "ev.passed": "This expo has taken place.", "ev.next": "Next: London 2027", "ev.mapFail": "The map could not load. The event list still works.",
      "pop.up": "UPCOMING", "pop.past": "PAST", "pop.also": "Also here:", "pop.photo": "Photo: {x}",
      "st.s1": "expos", "st.s2": "cities · 6 countries", "st.s3": "visitors", "st.s4": "treatment agreements",
      "st.n3": "30,000+", "st.n4": "8,000+",
      "care.eyebrow": "Treatments and exhibitors · London 2027", "care.title": "Find the right care", "care.byT": "By treatment", "care.byH": "By organisation", "care.all": "View all",
      "care.featured": "Featured exhibitors · London 2027", "care.offer": "{n} exhibitors offer {x}", "care.offer1": "1 exhibitor offers {x}", "care.treats": "{name} · {n} treatments",
      "care.nHosp": "{n} exhibitors at London 2027", "care.nHosp1": "1 exhibitor at London 2027", "care.nTreat": "{city} · {n} treatments", "care.nTreat1": "{city} · 1 treatment", "care.treats1": "{name} · 1 treatment", "care.hint": "Select to see the exhibitors",
      "care.hintH": "Select to see the treatments", "care.allT": "All treatments", "care.allH": "All exhibitors", "care.more": "more", "care.profile": "Profile", "care.meet": "B2B enquiry",
      "b2b.eyebrow": "B2B business meetings", "b2b.title": "Meet healthcare professionals face to face",
      "b2b.lead": "ALZ coordinates one-to-one meetings for exhibitors with stands and invited healthcare professionals.",
      "b2b.s1": "Contact our sales team", "b2b.s1t": "Our sales team arranges your place in the B2B meetings.", "b2b.s2": "ALZ arranges the meetings", "b2b.s2t": "ALZ coordinates meetings with healthcare professionals and health tourism agencies.",
      "b2b.s3": "Meet in London", "b2b.s3t": "5–6 February · QEII Centre, Westminster.", "b2b.apply": "Enquire about B2B", "b2b.exhibit": "Exhibit with us",
      "b2b.alt": "A B2B meeting at a past Health Tourism Expo", "b2b.capT": "5–6 February", "b2b.capS": "One-to-one meetings · London",
      "tk.eyebrow": "Free entry", "tk.title": "Get your free pass", "tk.lead": "Free on both days. Create your QR pass for quick entry.",
      "tk.v": "Visitor", "tk.free": "Free", "tk.vFor": "For visitors and families.", "tk.v1": "Both expo days, 11:00–18:00", "tk.v2": "Meet specialists face to face",
      "tk.v3": "Explore your healthcare options", "tk.p": "Professionals", "tk.pFor": "For industry professionals.", "tk.p1": "Access to the expo on both days",
      "tk.p2": "Meet exhibitors and healthcare professionals", "tk.p3": "Separate invitation required for B2B",
      "tk.vAlt": "HTE flags outside Westminster Abbey, next to the QEII Centre", "tk.venue": "Venue", "tk.hours": "5–6 Feb 2027 · 11:00–18:00", "tk.tube": "Nearest stations: Westminster and St James's Park.", "tk.cal": "Add to calendar",
      "nl.title": "News from the expos", "nl.lead": "New cities, exhibitor lists and programme updates.", "nl.btn": "Subscribe",
      "nl.note": "One email a month. Unsubscribe anytime.", "nl.privacy": "Privacy", "nl.err": "Please enter a valid email address.",
      "nl.sent": "We received your subscription request.", "nl.verify": "Complete the security check to subscribe.",
      "nl.retry": "Couldn’t subscribe. Try again or email contact@healthtourismexpos.com.", "f.email": "Email",
      "ft.about": "International health tourism expos by ALZ International in London, Manchester, Düsseldorf, Frankfurt, Berlin, Amsterdam, Moscow, Almaty and Baku.", "ft.visitors": "Visitors", "ft.pass": "Free pass",
      "ft.treat": "Treatments", "ft.business": "Business", "ft.exhibit": "Exhibit with us", "ft.b2b": "B2B invitation", "ft.contact": "Contact",
      "ft.credits": "Hospital photos: Wikimedia Commons (CeeGee, CD kimyevi, Reise Reise, Grendelkhan, Philip Tellis · CC BY-SA). Expo photos: ALZ International. Map: OpenFreeMap © OpenMapTiles © OpenStreetMap contributors.",
      "isl.im": "I'm a", "isl.roleLabel": "Who are you?", "isl.lookingFor": "looking for", "isl.goingTo": "going to", "isl.for": "for", "isl.secLabelB2B": "Treatment", "isl.secLabelEv": "Expo",
      "isl.matches": "B2B enquiry", "isl.exhibit": "Exhibit with us",
      "role.grpB2B": "Business", "role.grpVis": "Visitors", "spec.all": "All specialties",
      "s.label": "Search treatments, exhibitors and expos", "s.ph": "Search treatments, exhibitors, expos", "s.treat": "Treatments", "s.hosp": "Exhibitors", "s.events": "Expos", "s.pages": "Sections",
      "s.popular": "Popular", "s.none": "No results for “{q}”.",
      "m.ticket.eyebrow": "Free pass", "m.ticket.title": "Get your free pass", "m.b2b.eyebrow": "B2B business meetings", "m.b2b.title": "Enquire about B2B meetings",
      "m.ex.eyebrow": "Exhibitors", "m.ex.title": "Exhibit at Health Tourism Expos",
      "f.type": "Ticket type", "f.visitor": "Visitor", "f.visitorS": "Visitors and families", "f.pro": "Professionals", "f.proS": "Industry professionals",
      "f.event": "Event", "f.first": "First name", "f.last": "Last name", "f.country": "Country", "f.chooseCountry": "Select a country", "f.company": "Company", "f.job": "Job title",
      "f.role": "Your role", "f.name": "Full name", "f.workEmail": "Work email", "f.phone": "Phone (optional)", "f.org": "Hospital or clinic", "f.contact": "Contact person",
      "f.interest": "Areas of interest", "f.hospitals": "Hospitals you'd like to meet", "f.msg": "Message (optional)", "f.stand": "Stand interest",
      "f.standStd": "Standard stand", "f.standStdS": "Shell scheme", "f.standPre": "Premium stand", "f.standPreS": "Corner or island", "f.standNs": "Not sure yet", "f.standNsS": "We'll advise you",
      "f.consent": "I agree to receive my pass and event updates by email.", "f.consentB": "I agree to be contacted by ALZ International about B2B meetings.",
      "f.consentE": "I agree to be contacted by the exhibitor team.", "f.req": "This field is required.", "f.emailErr": "Please enter a valid email.", "f.consentErr": "Please tick the box to continue.",
      "f.submitB": "Send B2B enquiry", "f.submitE": "Send stand enquiry",
      "f.contactPhone": "Phone number", "f.contactPhoneError": "Enter a valid phone number.", "f.sending": "Sending…",
      "f.contactVerify": "Complete the security check, then send your enquiry.",
      "f.contactRetry": "We couldn’t send your enquiry. Try again or email contact@healthtourismexpos.com.",
      "f.contactReceived": "We received your enquiry", "f.contactReply": "The ALZ team will get back to you.",
      "role.employer": "Employer / HR", "role.other": "Other",
      "done.close": "Close",
      "d.prog": "Programme", "d.matches": "B2B matches · London 2027", "d.matchesSub": "{n} exhibitors offering {spec}. Select who you'd like to meet.",
      "d.matchesAll": "{n} exhibitors at London 2027. Select who you'd like to meet.", "d.request": "Request meetings ({n})", "d.noMatch": "No exhibitor in this list offers {spec} yet. Apply anyway and we'll look for one.",
      "d.matchNote": "B2B meetings run on 5–6 February. ALZ coordinates meetings for exhibitors with stands and invited professionals.",
      "d.specs": "Treatments", "d.about": "About", "d.meet": "B2B enquiry", "d.photo": "Photo: Wikimedia Commons · {c}", "d.applyB2B": "Apply for B2B",
      "toast.cal": "Calendar file downloaded", "toast.lang": "Language: English", "toast.copied": "Copied: {x}", "b2b.note": "ALZ coordinates participation by invitation.", "b2b.noteBtn": "Get in touch", "m.b2b.titleA": "Enquire about B2B meetings", "f.selected": "Exhibitors you selected: {x}",
      "pg.events": "Expos", "pg.hospitals": "Exhibitors", "pg.treat": "Treatments", "pg.b2b": "B2B meetings", "pg.pass": "Free pass", "pg.prog": "Programme",
      "pg.exhibit": "Exhibit at HTE", "pg.voices": "Exhibitor videos", "pg.faq": "FAQ", "pg.guides": "Blog",
      "nav.faq": "FAQ", "nav.exhibitMenu": "Exhibit at HTE", "aria.zoom": "Map zoom", "ev.showAll": "Show all cities", "ev.openAll": "All expos & map", "nav.search": "Search",
      "care.viewAllH": "View all {n} exhibitors", "care.viewAllT": "View all {n} treatments",
      "ex.eyebrow": "Exhibit with a stand", "ex.title": "Meet visitors and industry professionals",
      "ex.lead": "Meet visitors exploring their healthcare options and join ALZ-coordinated B2B meetings.",
      "ex.s1n": "2 days", "ex.s1": "Expo access", "ex.s2n": "One-to-one", "ex.s2": "Scheduled meetings", "ex.s3n": "98%", "ex.s3": "of visitors report a very positive experience",
      "ex.q1": "“The expo was very good for us. If we persist with the same discipline and determination at these expos, we believe that health tourism will be the next biggest source of income for our hospital.”",
      "ex.q1a": "TOBB ETÜ Hospital",
      "ex.q2": "“At the fair, we met local and international participants, opening up new business opportunities and a visionary perspective. We also observed how other health tourism businesses operate and manage their work.”",
      "ex.q2a": "Ankara Güven Hospital",
      "ex.next": "Next expo", "ex.nextT": "London · 5–6 February 2027", "ex.nextS": "QEII Centre, Westminster · 5–6 February",
      "ex.b1": "Face-to-face meetings with visitors", "ex.b2": "Scheduled B2B meetings with industry professionals",
      "ex.b3": "Brand visibility in the source market before and during the expo",
      "ex.cta": "Contact us", "ex.call": "Call the exhibitor team", "ex.mail": "Email", "ex.past": "Our exhibitors",
      "vo.eyebrow": "Exhibitor voices", "vo.title": "Heard on the show floor",
      "vo.lead": "Exhibitors describe the one-to-one meetings they held, the visitors they met at their stands and the new business relationships they built. Their accounts from the show floor explain why they return.",
      "vo.cta": "Exhibit at HTE", "vo.listLabel": "Exhibitor quotes", "vo.next": "Next quote: {x}", "vo.dots": "Choose a quote", "vo.dot": "Quote {i} of {n}: {x}",
      "faq.eyebrow": "FAQ", "faq.title": "Questions before your visit", "faq.helpT": "Still have questions?",
      "faq.helpS": "Our team is happy to help you before and during the expo.", "faq.email": "Email us", "faq.call": "Call us",
      "g.eyebrow": "Blog", "g.title": "From the HTE blog", "g.kind": "Blog", "g.more": "The full article is on the HTE blog.",
      "ft.credT": "Licences and partners", "ft.logos": "Supporting institutions", "ft.ank": "Ankara", "ft.ist": "İstanbul",
      "ft.cred1": "First private-sector fair company licensed by the Ministry of Trade of Türkiye to organise fairs abroad",
      "ft.cred2": "Ministry of Trade licence for national participation in fairs abroad (2024)",
      "ft.cred3": "Strategic alliance with Global Healthcare Accreditation (GHA)",
      "ft.cred4": "Supported by the Ministry of Trade of Türkiye, TOBB, DEİK, TÜRSAB and HİB",
      "f.category": "Category of the company", "f.catHosp": "Hospital", "f.catClinic": "Clinic", "f.catAgency": "Health tourism agency",
      "f.catWell": "Wellness / spa / thermal centre", "f.catOther": "Other", "f.website": "Website (optional)", "f.countryOpt": "Country (optional)",
      "f.privacy": "I accept the privacy statement."
    },
    tr: {
      "nav.b2bEvent": "B2B Etkinliği", "st.title": "Sayılarla Küresel Başarımız", "care.ourExhibitors": "Katılımcılarımız", "b2b.join": "B2B Etkinliğine Katılın", "action.social": "Sosyal bağlantılar ve bilet", "action.chat": "Fuar asistanı", "chat.title": "ALZ Fuar Asistanı", "chat.online": "Yapay zekâ destekli yanıtlar", "chat.today": "Bugün", "chat.reset": "Yeni sohbet", "chat.quickAria": "Önerilen sorular", "chat.directLabel": "Doğrudan destek:", "chat.passSub": "Londra 2027 · Ücretsiz QR giriş", "chat.hint": "Fuarla ilgili sorularınızı yanıtlayabilirim.", "chat.preview": "Sohbet şu anda kullanılamıyor. SSS’ye bakabilir veya ALZ ekibine ulaşabilirsiniz.", "chat.input": "Mesajınızı yazın…", "chat.send": "Gönder", "chat.faq": "SSS’yi aç",
      "doc.title": "ALZ Health Tourism Expos · Londra 2027", skip: "İçeriğe geç",
      "wa.exAria": "WhatsApp'tan katılımcı ekibiyle yazışın",
      "rule.ctx": "Londra · Şubat 2027", "trust.line": "T.C. Ticaret Bakanlığı'ndan yurt dışında fuar düzenleme yetkisi · GHA ile stratejik iş birliği · TOBB, DEİK, TÜRSAB ve HİB desteğiyle", "trust.src": "Kaynaklar", "care.fillB2B": "B2B eşleşmesi bul", "care.fillB2Bs": "B2B gününde {x} uzmanlarıyla görüşün", "care.fillAll": "Tüm katılımcılar", "care.fillAlls": "Bütün katılımcılara göz atın", "g.topic": "Rehber",
      "nav.visitors": "Ziyaretçiler", "nav.exhibitors": "Katılımcılar", "nav.programme": "Program", "nav.contact": "İletişim",
      "nav.hospitals": "Katılımcılar", "nav.events": "Fuarlar", "nav.exhibit": "Standlı Katılımcı Ol", "nav.freepass": "Ücretsiz bilet",
      "header.events": "Fuarlarımız", "header.visit": "Ziyaretçi Ol", "header.exhibit": "Standlı Katılımcı Ol", "header.b2b": "B2B Etkinliği", "header.pass": "Ücretsiz Bilet Al",
      "menu.b2b": "B2B bilgisi al",
      "aria.search": "Ara", "aria.menu": "Menü", "aria.pause": "Arka plan videosunu durdur", "aria.play": "Arka plan videosunu oynat", "aria.close": "Kapat",
      "aria.island": "Hızlı işlemler", "aria.clear": "Aramayı temizle", "aria.zin": "Yakınlaştır", "aria.zout": "Uzaklaştır", "aria.zfit": "Tüm şehirleri göster", "aria.prev": "Önceki", "aria.next": "Sonraki",
      "deck.choose": "Kart seçin", "deck.card": "{n} karttan {i}. kart", "deck.next": "Sonraki kartı göster",
      "hero.eyebrow": "4. Uluslararası Sağlık Turizmi Fuarı", "hero.city": "Londra", "hero.meta": "5–6 Şubat 2027 · QEII Centre, Westminster", "hero.date": "5–6 Şubat 2027", "hero.dateDM": "5–6 Şubat", "hero.venue": "QEII Centre, Westminster", "hero.free": "Giriş ücretsiz", "pg.home": "Anasayfa", "nav.about": "ALZ hakkında", "nav.guides": "Blog", "lg.terms": "Şartlar ve Koşullar", "lg.privacy": "Gizlilik Bildirimi", "lg.cookies": "Çerez Politikası", "lg.imprint": "Künye", "lg.disclaimer": "Sorumluluk Reddi", "lg.group": "Yasal", "aud.pub": "Ziyaretçi", "aud.b2b": "Profesyoneller", "aud.b2bSub": "Hastaneler, Klinikler ve Sağlık Turizmi Acenteleri", "wa.tip": "WhatsApp'tan yazın", "wa.bubble": "Merhaba! Londra fuarı hakkında bilgi alabilir miyim?", "wa.aria": "Bize WhatsApp'tan yazın", "wa.ex": "WhatsApp'tan yazın", "wa.now": "Katılımcı ekibiyle yazışın", "wa.msg": "Merhaba! Health Tourism Expo Londra 2027 hakkında bir sorum var.", "f.phoneReq": "Cep telefonu (ülke koduyla)",
      "cd.d": "Gün", "cd.h": "Saat", "cd.m": "Dk", "cd.s": "Sn", "hero.programme": "Programı gör", "hero.all": "Tüm 2027 fuarları",
      "ev.eyebrow": "Fuarlar", "ev.title": "Şehrinizde buluşalım", "ev.all": "Tümü", "ev.up": "Yaklaşan", "ev.past": "Geçmiş", "ev.legendUp": "Yaklaşan", "ev.legendPast": "Geçmiş",
      "ev.details": "Detaylar", "ev.pass": "Ücretsiz bilet", "ev.free": "Giriş ücretsiz", "ev.twoDays": "2 gün", "ev.b2b": "B2B günü", "ev.cal": "Takvime ekle", "ev.programme": "Program",
      "ev.passed": "Bu fuar tamamlandı.", "ev.next": "Sıradaki: Londra 2027", "ev.mapFail": "Harita yüklenemedi. Fuar listesi çalışmaya devam ediyor.",
      "pop.up": "YAKLAŞAN", "pop.past": "GEÇMİŞ", "pop.also": "Burada ayrıca:", "pop.photo": "Fotoğraf: {x}",
      "st.s1": "fuar", "st.s2": "şehir · 6 ülke", "st.s3": "ziyaretçi", "st.s4": "tedavi anlaşması",
      "st.n3": "30.000+", "st.n4": "8.000+",
      "care.eyebrow": "Tedaviler ve katılımcılar · Londra 2027", "care.title": "Doğru tedaviyi bulun", "care.byT": "Tedaviye göre", "care.byH": "Kuruma göre", "care.all": "Tümünü gör",
      "care.featured": "Öne çıkan katılımcılar · Londra 2027", "care.offer": "{x} sunan {n} kurum", "care.offer1": "{x} sunan 1 kurum", "care.treats": "{name} · {n} tedavi",
      "care.nHosp": "Londra 2027'de {n} kurum", "care.nHosp1": "Londra 2027'de 1 kurum", "care.nTreat": "{city} · {n} tedavi", "care.nTreat1": "{city} · 1 tedavi", "care.treats1": "{name} · 1 tedavi", "care.hint": "Kurumları görmek için seçin",
      "care.hintH": "Tedavilerini görmek için seçin", "care.allT": "Tüm tedaviler", "care.allH": "Tüm katılımcılar", "care.more": "daha", "care.profile": "Profil", "care.meet": "B2B bilgisi",
      "b2b.eyebrow": "B2B iş görüşmeleri", "b2b.title": "Sektör profesyonelleriyle yüz yüze görüşün",
      "b2b.lead": "ALZ, standlı katılımcılar ve davetli sektör profesyonelleri için ikili görüşmeler düzenler.",
      "b2b.s1": "Satış ekibimize ulaşın", "b2b.s1t": "Satış ekibimiz B2B görüşmelerindeki yerinizi ayarlar.", "b2b.s2": "Görüşmeleri ALZ planlar", "b2b.s2t": "ALZ, sektör profesyonelleri ve sağlık turizmi acenteleriyle görüşmeleri planlar.",
      "b2b.s3": "Londra'da buluşun", "b2b.s3t": "5–6 Şubat · QEII Centre, Westminster.", "b2b.apply": "B2B katılımı için bilgi al", "b2b.exhibit": "Katılımcı olun",
      "b2b.alt": "Geçmiş bir Health Tourism Expo'da B2B görüşmesi", "b2b.capT": "5–6 Şubat", "b2b.capS": "İkili iş görüşmeleri · Londra",
      "tk.eyebrow": "Ücretsiz giriş", "tk.title": "Ücretsiz biletinizi alın", "tk.lead": "İki gün boyunca ücretsiz. Hızlı giriş için QR biletinizi oluşturun.",
      "tk.v": "Ziyaretçi", "tk.free": "Ücretsiz", "tk.vFor": "Ziyaretçiler ve aileler için.", "tk.v1": "İki fuar günü, 11:00–18:00", "tk.v2": "Uzmanlarla yüz yüze görüşün",
      "tk.v3": "Sağlık seçenekleriniz hakkında bilgi alın", "tk.p": "Profesyoneller", "tk.pFor": "Sektör profesyonelleri için.", "tk.p1": "Her iki gün fuar alanına giriş",
      "tk.p2": "Katılımcılar ve sektör profesyonelleriyle tanışın", "tk.p3": "B2B için ayrı davet gerekir",
      "tk.vAlt": "Westminster Abbey önünde HTE bayrakları, QEII Centre'ın yanında", "tk.venue": "Mekân", "tk.hours": "5–6 Şubat 2027 · 11:00–18:00", "tk.tube": "En yakın istasyonlar: Westminster ve St James's Park.", "tk.cal": "Takvime ekle",
      "nl.title": "Fuarlardan haberler", "nl.lead": "Yeni şehirler, katılımcı listeleri ve program güncellemeleri.", "nl.btn": "Abone ol",
      "nl.note": "Ayda bir e-posta. Dilediğiniz zaman abonelikten çıkabilirsiniz.", "nl.privacy": "Gizlilik",
      "nl.err": "Lütfen geçerli bir e-posta adresi girin.", "nl.sent": "Abonelik talebiniz alındı.",
      "nl.verify": "Abone olmak için güvenlik doğrulamasını tamamlayın.",
      "nl.retry": "Aboneliğiniz alınamadı. Tekrar deneyin veya contact@healthtourismexpos.com adresine yazın.", "f.email": "E-posta",
      "ft.about": "ALZ International'ın Londra, Manchester, Düsseldorf, Frankfurt, Berlin, Amsterdam, Moskova, Almatı ve Bakü'de düzenlediği uluslararası sağlık turizmi fuarları.", "ft.visitors": "Ziyaretçiler", "ft.pass": "Ücretsiz bilet",
      "ft.treat": "Tedaviler", "ft.business": "İş dünyası", "ft.exhibit": "Katılımcı olun", "ft.b2b": "B2B daveti", "ft.contact": "İletişim",
      "ft.credits": "Hastane fotoğrafları: Wikimedia Commons (CeeGee, CD kimyevi, Reise Reise, Grendelkhan, Philip Tellis · CC BY-SA). Fuar fotoğrafları: ALZ International. Harita: OpenFreeMap © OpenMapTiles © OpenStreetMap katkıcıları.",
      "isl.im": "Rolüm", "isl.roleLabel": "Rolünüz", "isl.lookingFor": "İlgi alanı", "isl.goingTo": "Fuar", "isl.for": "Fuar", "isl.secLabelB2B": "Tedavi", "isl.secLabelEv": "Fuar",
      "isl.matches": "B2B başvurusu", "isl.exhibit": "Katılımcı olun",
      "role.grpB2B": "İş dünyası", "role.grpVis": "Ziyaretçiler", "spec.all": "Tüm branşlar",
      "s.label": "Tedavi, katılımcı ve fuar ara", "s.ph": "Tedavi, katılımcı ve fuar ara", "s.treat": "Tedaviler", "s.hosp": "Katılımcılar", "s.events": "Fuarlar", "s.pages": "Bölümler",
      "s.popular": "Popüler", "s.none": "“{q}” için sonuç yok.",
      "m.ticket.eyebrow": "Ücretsiz bilet", "m.ticket.title": "Ücretsiz biletinizi alın", "m.b2b.eyebrow": "B2B iş görüşmeleri", "m.b2b.title": "B2B görüşmeleri için bilgi alın",
      "m.ex.eyebrow": "Katılımcılar", "m.ex.title": "Health Tourism Expos'ta yer alın",
      "f.type": "Bilet türü", "f.visitor": "Ziyaretçi", "f.visitorS": "Ziyaretçiler ve aileler", "f.pro": "Profesyoneller", "f.proS": "Sektör profesyonelleri",
      "f.event": "Fuar", "f.first": "Ad", "f.last": "Soyad", "f.country": "Ülke", "f.chooseCountry": "Ülke seçin", "f.company": "Şirket", "f.job": "Unvan",
      "f.role": "Rolünüz", "f.name": "Ad soyad", "f.workEmail": "İş e-postası", "f.phone": "Telefon (isteğe bağlı)", "f.org": "Hastane veya klinik", "f.contact": "İletişim kişisi",
      "f.interest": "İlgi alanları", "f.hospitals": "Görüşmek istediğiniz hastaneler", "f.msg": "Mesaj (isteğe bağlı)", "f.stand": "Stand tercihi",
      "f.standStd": "Standart stand", "f.standStdS": "Hazır stand", "f.standPre": "Premium stand", "f.standPreS": "Köşe ya da ada", "f.standNs": "Henüz emin değilim", "f.standNsS": "Size önerelim",
      "f.consent": "Biletimi ve fuar bilgilerini e-postayla almayı kabul ediyorum.", "f.consentB": "ALZ International'ın B2B görüşmeleri için benimle iletişime geçmesini kabul ediyorum.",
      "f.consentE": "Katılımcı ekibinin benimle iletişime geçmesini kabul ediyorum.", "f.req": "Bu alan zorunlu.", "f.emailErr": "Geçerli bir e-posta girin.", "f.consentErr": "Devam etmek için kutuyu işaretleyin.",
      "f.submitB": "B2B talebini gönder", "f.submitE": "Stand talebini gönder",
      "f.contactPhone": "Telefon numarası", "f.contactPhoneError": "Geçerli bir telefon numarası girin.", "f.sending": "Gönderiliyor…",
      "f.contactVerify": "Güvenlik doğrulamasını tamamlayıp talebinizi gönderin.",
      "f.contactRetry": "Talebiniz gönderilemedi. Tekrar deneyin veya contact@healthtourismexpos.com adresine yazın.",
      "f.contactReceived": "Talebinizi aldık", "f.contactReply": "ALZ ekibi size geri dönüş yapacak.",
      "role.employer": "İşveren / İK", "role.other": "Diğer",
      "done.close": "Kapat",
      "d.prog": "Program", "d.matches": "B2B eşleşmeleri · Londra 2027", "d.matchesSub": "{spec} sunan {n} katılımcı. Görüşmek istediklerinizi seçin.",
      "d.matchesAll": "Londra 2027'de {n} katılımcı. Görüşmek istediklerinizi seçin.", "d.request": "Görüşme talep et ({n})", "d.noMatch": "Bu listede henüz {spec} sunan katılımcı yok. Yine de başvurun, sizin için arayalım.",
      "d.matchNote": "B2B görüşmeleri 5–6 Şubat’ta yapılır. ALZ, standlı katılımcılar ve davetli profesyoneller için görüşmeleri planlar.",
      "d.specs": "Tedaviler", "d.about": "Hakkında", "d.meet": "B2B bilgisi al", "d.photo": "Fotoğraf: Wikimedia Commons · {c}", "d.applyB2B": "B2B'ye başvur",
      "toast.cal": "Takvim dosyası indirildi", "toast.lang": "Dil: Türkçe", "toast.copied": "Kopyalandı: {x}", "b2b.note": "Katılımı ALZ davetle düzenler.", "b2b.noteBtn": "Bize ulaşın", "m.b2b.titleA": "B2B görüşmeleri için bilgi alın", "f.selected": "Seçtiğiniz katılımcılar: {x}",
      "pg.events": "Fuarlar", "pg.hospitals": "Katılımcılar", "pg.treat": "Tedaviler", "pg.b2b": "B2B görüşmeleri", "pg.pass": "Ücretsiz bilet", "pg.prog": "Program",
      "pg.exhibit": "Katılımcı olun", "pg.voices": "Katılımcı videoları", "pg.faq": "SSS", "pg.guides": "Blog",
      "nav.faq": "SSS", "nav.exhibitMenu": "Katılımcı olun", "aria.zoom": "Harita yakınlaştırma", "ev.showAll": "Tüm şehirleri göster", "ev.openAll": "Tüm fuarlar ve harita", "nav.search": "Ara",
      "care.viewAllH": "{n} kurumun tümünü gör", "care.viewAllT": "{n} tedavinin tümünü gör",
      "ex.eyebrow": "Standlı Katılım", "ex.title": "Kurumunuzu ziyaretçiler ve sektör profesyonelleriyle buluşturun",
      "ex.lead": "Sağlık seçeneklerini araştıran ziyaretçilerle tanışın ve ALZ’nin düzenlediği ikili görüşmelere katılın.",
      "ex.s1n": "2 gün", "ex.s1": "Fuar ziyareti", "ex.s2n": "Bire bir", "ex.s2": "Planlı iş görüşmeleri", "ex.s3n": "%98", "ex.s3": "ziyaretçinin deneyimi çok olumlu",
      "ex.q1": "“Fuar bizim için çok iyi geçti. Bu fuarlarda aynı disiplin ve kararlılıkla devam edersek, sağlık turizminin hastanemizin bir sonraki en büyük gelir kaynağı olacağına inanıyoruz.”",
      "ex.q1a": "TOBB ETÜ Hastanesi",
      "ex.q2": "“Fuarda yerli ve yabancı katılımcılarla tanıştık; yeni iş fırsatları ve vizyoner bir bakış açısı kazandık. Diğer sağlık turizmi işletmelerinin nasıl çalıştığını ve işlerini nasıl yönettiğini de gözlemledik.”",
      "ex.q2a": "Ankara Güven Hastanesi",
      "ex.next": "Sıradaki fuar", "ex.nextT": "Londra · 5–6 Şubat 2027", "ex.nextS": "QEII Centre, Westminster · 5–6 Şubat",
      "ex.b1": "Ziyaretçilerle yüz yüze görüşmeler", "ex.b2": "Sektör profesyonelleriyle planlı B2B görüşmeleri",
      "ex.b3": "Fuar öncesinde ve fuar süresince hedef pazarda marka görünürlüğü",
      "ex.cta": "Hemen bize ulaşın", "ex.call": "Katılımcı ekibini arayın", "ex.mail": "E-posta", "ex.past": "Katılımcılarımız",
      "vo.eyebrow": "Katılımcılar anlatıyor", "vo.title": "Fuar alanından",
      "vo.lead": "Katılımcılar, fuarda yaptıkları bire bir görüşmeleri, stantlarında tanıştıkları ziyaretçileri ve kurdukları yeni iş bağlantılarını anlatıyor. Fuar alanında kaydedilen bu deneyimler, katılımcıların neden yeniden geldiğini de gösteriyor.",
      "vo.cta": "Katılımcı olun", "vo.listLabel": "Katılımcı yorumları", "vo.next": "Sonraki yorum: {x}", "vo.dots": "Yorum seçin", "vo.dot": "Yorum {i} / {n}: {x}",
      "faq.eyebrow": "SSS", "faq.title": "Ziyaretten önce merak edilenler", "faq.helpT": "Başka sorunuz mu var?",
      "faq.helpS": "Ekibimiz fuar öncesinde ve fuar süresince size yardımcı olmaktan memnuniyet duyar.", "faq.email": "E-posta gönderin", "faq.call": "Bizi arayın",
      "g.eyebrow": "Blog", "g.title": "HTE blogundan", "g.kind": "Blog", "g.more": "Yazının tamamı HTE blogunda.",
      "ft.credT": "Yetki belgeleri ve iş birlikleri", "ft.logos": "Destekleyen kurumlar", "ft.ank": "Ankara", "ft.ist": "İstanbul",
      "ft.cred1": "T.C. Ticaret Bakanlığı'ndan Yurt Dışında Fuar Düzenleme Yetki Belgesi alan ilk özel sektör fuar şirketi",
      "ft.cred2": "Ticaret Bakanlığı Yurt Dışı Fuar Milli Katılım Yetki Belgesi (2024)",
      "ft.cred3": "Global Healthcare Accreditation (GHA) ile stratejik iş birliği",
      "ft.cred4": "T.C. Ticaret Bakanlığı, TOBB, DEİK, TÜRSAB ve HİB desteğiyle",
      "f.category": "Şirket kategorisi", "f.catHosp": "Hastane", "f.catClinic": "Klinik", "f.catAgency": "Sağlık turizmi acentesi",
      "f.catWell": "Wellness / spa / termal merkez", "f.catOther": "Diğer", "f.website": "Web sitesi (isteğe bağlı)", "f.countryOpt": "Ülke (isteğe bağlı)",
      "f.privacy": "Gizlilik bildirimini kabul ediyorum."
    }
  };
  let lang = "en";
  const translation = (key) => DICT[lang][key] ?? DICT.en[key];
  const t = (key) => translation(key) ?? key;
  const L = (o) => (o && typeof o === "object" ? (o[lang] !== undefined ? o[lang] : o.en) : o);

  /* =============================== data =============================== */
  const SPECS = [
    { id: "aesthetic", name: { en: "Aesthetic surgery", tr: "Estetik cerrahi" } }, { id: "dental", name: { en: "Dental care", tr: "Diş sağlığı" } },
    { id: "hair", name: { en: "Hair transplant", tr: "Saç ekimi" } }, { id: "ivf", name: { en: "IVF & fertility", tr: "Tüp bebek" } },
    { id: "oncology", name: { en: "Oncology", tr: "Onkoloji" } }, { id: "cardio", name: { en: "Cardiology", tr: "Kardiyoloji" } },
    { id: "ortho", name: { en: "Orthopaedics", tr: "Ortopedi" } }, { id: "bariatric", name: { en: "Obesity surgery", tr: "Obezite cerrahisi" } },
    { id: "eye", name: { en: "Eye care", tr: "Göz sağlığı" } }, { id: "neuro", name: { en: "Neurology", tr: "Nöroloji" } },
    { id: "uro", name: { en: "Urology", tr: "Üroloji" } }, { id: "gyn", name: { en: "Gynaecology", tr: "Kadın hastalıkları" } },
    { id: "stem", name: { en: "Stem cell", tr: "Kök hücre" } }, { id: "checkup", name: { en: "Check-up", tr: "Check-up" } },
    { id: "transplant", name: { en: "Organ transplant", tr: "Organ nakli" } }, { id: "wellness", name: { en: "Thermal & rehab", tr: "Termal & rehabilitasyon" } }
  ];
  const SPEC = Object.fromEntries(SPECS.map((s) => [s.id, s]));
  /* exhibitor quotes: one text-free still per interview and a short part of what was said, in the site language */
  const VOICES = [
    {
      id: "elit-istanbul", img: "assets/media/voices/still-elit-istanbul.jpg", name: { en: "Elit İstanbul Medical Center", tr: "Özel Elit İstanbul Tıp Merkezi" },
      quote: { tr: "Beklediğimizin çok üzerinde bir ilgiyle karşılaştık; dört kişilik ekiple yetişmekte zorlandık. Başka fuarlara da katıldık ama bizim için zirve noktası burası.", en: "Demand far exceeded our expectations; our four-person team could barely keep up. We have exhibited elsewhere, yet this expo is our top benchmark." }
    },
    {
      id: "bayparker", img: "assets/media/voices/still-bayparker.jpg", name: { en: "Bayparker Medical Travel Consulting", tr: "Bayparker Medical Travel Consulting" },
      quote: { tr: "Londra'daki bu fuara üçüncü katılışım. Yalnızca bugün 47 görüşme yaptım; Türkiye'den ve dünyadan tanınmış kliniklerle yeni iş birlikleri kurduk.", en: "It is my third time in London. Today alone I held 47 meetings and built new partnerships with well-known clinics from Türkiye and worldwide." }
    },
    {
      id: "dentakay", img: "assets/media/voices/still-dentakay.jpg", name: { en: "Dentakay", tr: "Dentakay" },
      quote: { tr: "Yüz yüze B2B görüşmeleri çok daha değerli. Amerika'dan ve Arap Emirlikleri'nden gelen firmalarla bu ağa dâhil olmak bizim için çok etkili.", en: "Face-to-face B2B meetings are far more valuable. Joining this network alongside companies from the Americas and the UAE is very impactful for us." }
    },
    {
      id: "cakirtepe", img: "assets/media/voices/still-cakirtepe.jpg", name: { en: "Private Çakırtepe Hospital", tr: "Özel Çakırtepe Hastanesi" },
      quote: { tr: "ALZ'nin ilk katıldığımız fuarından sonuncusuna kadar hepsinde yer alıyoruz. Her gelişimizde farklı alanlardan profesyonellerle ağımızı büyütüyoruz; bugün sekiz verimli görüşme yaptık.", en: "We have exhibited at every ALZ expo since our first. Each time we expand our network across new disciplines, holding eight productive meetings today." }
    },
    {
      id: "gha", img: "assets/media/voices/still-gha.jpg", name: { en: "Global Healthcare Accreditation (GHA)", tr: "Global Healthcare Accreditation (GHA)" },
      quote: { tr: "Çok sayıda fırsat, güçlü iş ağı ve harika hastane ile klinikler vardı. Kurumumuzun görünürlüğünü artırmak açısından son derece olumlu bir deneyimdi.", en: "A lot of opportunities, networking, and great hospitals and clinics. The experience has been very positive for increasing our visibility." }
    },
    {
      id: "imithea", img: "assets/media/voices/still-imithea.jpg", name: { en: "Imithea Health Group", tr: "Imithea Health Group" },
      quote: { tr: "Pek çok hasta ve acenteyle buluştuk, verimli B2B görüşmeleri yaptık. İlk katılımımız için bizim adımıza gerçekten çok başarılı bir fuar oldu.", en: "We connected with many patients and agents and held productive B2B meetings. For our first time here, it was a job well done." }
    },
    {
      id: "postop-bridge", img: "assets/media/voices/still-postop-bridge.jpg", name: { en: "Post-Op Bridge", tr: "Post-Op Bridge" },
      quote: { tr: "Fuara ilk katılımımız iş ağı kurmak açısından harika geçti. Gerçekten güçlü bağlantılar edindik ve toplamda on bir B2B görüşmesi gerçekleştirdik.", en: "Our first time at the expo has been amazing for networking. We made really strong leads and held eleven B2B meetings in total." }
    },
    {
      id: "hlc", img: "assets/media/voices/still-hlc.jpg", name: { en: "HLC Polyclinic", tr: "Özel HLC Polikliniği" },
      quote: { tr: "Benim için B2B görüşmeleri bugün çok verimliydi.", en: "For me, today's B2B meetings were very productive." }
    },
    {
      id: "esteteeth", img: "assets/media/voices/still-esteteeth.jpg", name: { en: "Esteteeth Oral & Dental Health Polyclinic", tr: "Esteteeth Ağız ve Diş Sağlığı Polikliniği" },
      quote: { tr: "40 hastayla görüştük… 5 tanesiyle randevulaştık.", en: "We met 40 patients… we booked appointments with 5 of them." }
    },
    {
      id: "memorial", img: "assets/media/voices/still-memorial.jpg", name: { en: "Memorial Healthcare Group", tr: "Memorial Sağlık Grubu" },
      quote: { en: "This year is getting better because we have more people coming in.", tr: "Bu yıl daha çok insan geldiği için daha da iyi gidiyor." }
    },
    {
      id: "moodist", img: "assets/media/voices/still-moodist.jpg", name: { en: "Moodist Hospital", tr: "Özel Moodist Hastanesi" },
      quote: { tr: "Çok fazla sayıda katılımcı geliyor. Bunlardan da bize hasta olarak dönen fazla sayıda hastamız oluyor.", en: "So many visitors come. And many of them come back to us as patients." }
    }
  ];
  /* exhibitors seen in the client's photos and videos, on the old site and in the client's website draft (PDF) */
  const PAST_EXH = ["Acıbadem", { en: "Memorial Healthcare Group", tr: "Memorial Sağlık Grubu" }, "Medicana", "Medical Park", "Liv Hospital", { en: "Dünyagöz Hospital", tr: "Dünyagöz Hastanesi" },
    { en: "Okan University Hospital", tr: "Okan Üniversitesi Hastanesi" }, { en: "TOBB ETÜ Hospital", tr: "TOBB ETÜ Hastanesi" }, { en: "Ankara Güven Hospital", tr: "Ankara Güven Hastanesi" },
    "Bangkok Hospital", "Lilavati Hospital", { en: "Moodist Hospital", tr: "Özel Moodist Hastanesi" }, { en: "HLC Polyclinic", tr: "Özel HLC Polikliniği" },
    "İstanbul Dental Center", "Esteteeth", "Tantalya Dental Clinic", { en: "İstinye University", tr: "İstinye Üniversitesi" }, "BAU Tıp", "Emsey Hospital", "Bupa", "Breyer"];
  const FAQ = [
    {
      q: { en: "Is entry to the expo free?", tr: "Fuara giriş ücretsiz mi?" },
      a: { en: "Yes. Entry is free on both days. Register online in advance and have your QR pass ready when you arrive.", tr: "Evet. Giriş iki gün boyunca ücretsiz. Önceden kayıt olun ve fuara gelirken QR biletinizi hazır bulundurun." }
    },
    {
      q: { en: "Do I need to register in advance?", tr: "Önceden kayıt olmam gerekiyor mu?" },
      a: { en: "We recommend registering in advance. It takes about a minute to create your QR pass for quick entry.", tr: "Önceden kayıt olmanızı öneririz. Hızlı giriş için QR biletinizi yaklaşık bir dakikada oluşturabilirsiniz." }
    },
    {
      q: { en: "Can I bring my medical records or X-rays?", tr: "Tıbbi raporlarımı veya röntgenlerimi getirebilir miyim?" },
      a: { en: "Yes. You can bring reports, X-rays or test results to discuss with the specialists you meet at the expo.", tr: "Evet. Dilerseniz fuarda tanıştığınız uzmanlarla görüşmek üzere rapor, röntgen veya tetkik sonuçlarınızı getirebilirsiniz." }
    },
    {
      q: { en: "Are interpreters available at the expo?", tr: "Fuarda tercüman var mı?" },
      a: { en: "Ask the team what language support is available before your visit.", tr: "Mevcut dil desteğini ziyaretinizden önce ekibimize sorabilirsiniz." }
    },
    {
      q: { en: "Can I bring family members with me?", tr: "Ailemi de getirebilir miyim?" },
      a: { en: "Yes, family members are welcome. Each adult needs their own free Visitor Pass.", tr: "Evet, aileniz de gelebilir. Her yetişkinin kendi ücretsiz ziyaretçi biletini alması yeterli." }
    },
    {
      q: { en: "How can my hospital or clinic exhibit?", tr: "Hastanem veya kliniğim nasıl katılımcı olabilir?" },
      a: { en: "Contact our exhibitor team to discuss stand options and prices for your chosen expo. You can call +44 7426 975794.", tr: "Seçtiğiniz fuarın stand seçeneklerini ve fiyatlarını öğrenmek için katılımcı ekibimize +44 7426 975794 numarasından ulaşabilirsiniz." }
    }
  ];
  /* three posts from the old HTE blog (English originals; Turkish translations of the title and first two paragraphs) */
  const GUIDES = [
    {
      id: "g1", img: "assets/media/blog/guide-1.jpg", date: "2024-05-27",
      t: { en: "Why Londoners Are Flocking to Turkey for Healthcare Solutions: 3 Jaw-Dropping Reasons", tr: "Londralılar Neden Tedavi İçin Türkiye'ye Akın Ediyor? 3 Çarpıcı Neden" },
      p: {
        en: ["As Londoners search for affordable and high-quality healthcare options, Turkey has emerged as a top health tourism destination. From dental work and weight-loss surgeries to cosmetic enhancements and fertility treatments, Turkey offers a medical utopia for those seeking quality care without emptying their wallets. So, buckle up as we embark on a journey to uncover why Londoners are flocking to Turkey for their healthcare needs!",
          "Turkey’s got it all – dazzling smiles, slimmer waistlines, luscious locks, and more – at prices that won’t make you gasp. It’s no wonder Londoners are boarding flights to save up to 70% on their medical bills. Imagine getting dental implants for just £700, a fraction of the £2,000 you’d pay back home. That’s what we call a win-win situation!"],
        tr: ["Uygun fiyatlı ve kaliteli sağlık hizmeti arayan Londralılar için Türkiye, sağlık turizminde öne çıkan bir destinasyon haline geldi. Diş tedavilerinden kilo verme ameliyatlarına, estetik uygulamalardan tüp bebek tedavilerine kadar Türkiye, cüzdanını boşaltmadan kaliteli bakım arayanlar için adeta bir sağlık cenneti sunuyor. Hazırsanız, Londralıların sağlık ihtiyaçları için neden Türkiye'ye akın ettiğini birlikte keşfedelim!",
          "Türkiye'de her şey var: göz kamaştıran gülüşler, incelen beller, gür saçlar ve daha fazlası, üstelik nefesinizi kesmeyecek fiyatlarla. Londralıların tedavi masraflarında %70'e varan tasarruf için uçağa binmesi şaşırtıcı değil. İngiltere'de ödeyeceğiniz 2.000 sterlin yerine yalnızca 700 sterline diş implantı yaptırdığınızı düşünün. İşte buna kazan-kazan denir!"]
      }
    },
    {
      id: "g2", img: "assets/media/blog/guide-2.jpg", date: "2023-05-05",
      t: { en: "Affordable Dental Treatments in Global Medical Tourism Destinations: A Comprehensive Guide for International Patients", tr: "Sağlık Turizmi Destinasyonlarında Uygun Fiyatlı Diş Tedavileri: Uluslararası Hastalar İçin Kapsamlı Rehber" },
      p: {
        en: ["For patients around the world seeking affordable dental treatments without sacrificing quality, countries like Hungary, Thailand, and India, similar to Turkey, have become popular destinations. These nations offer a blend of state-of-the-art facilities, highly skilled dental professionals, and competitive pricing, making them ideal choices for patients looking to enhance their oral health while experiencing diverse travel opportunities. This comprehensive guide explores the various aspects of dental care in these countries and the benefits they offer to international patients.",
          "A primary reason patients choose these destinations for dental treatments is the significant cost savings. Procedures like implants, crowns, veneers, and orthodontic treatments are often more affordable in these countries compared to Western Europe and North America. This cost-effectiveness allows patients worldwide to access high-quality dental care economically."],
        tr: ["Kaliteden ödün vermeden uygun fiyatlı diş tedavisi arayan dünyanın dört bir yanındaki hastalar için Türkiye gibi Macaristan, Tayland ve Hindistan da popüler destinasyonlar haline geldi. Bu ülkeler son teknoloji tesisleri, yetkin diş hekimliği uzmanlarını ve rekabetçi fiyatları bir araya getiriyor; ağız sağlığını iyileştirirken farklı seyahat deneyimleri yaşamak isteyen hastalar için ideal seçenekler sunuyor. Bu kapsamlı rehber, bu ülkelerdeki diş tedavisinin farklı yönlerini ve uluslararası hastalara sağladığı avantajları ele alıyor.",
          "Hastaların diş tedavisi için bu destinasyonları seçmesinin başlıca nedeni ciddi maliyet tasarrufu. İmplant, kron, lamina ve ortodonti gibi tedaviler bu ülkelerde Batı Avrupa ve Kuzey Amerika'ya kıyasla çoğu zaman daha uygun fiyatlı. Bu da dünyanın her yerinden hastaların kaliteli diş tedavisine ekonomik biçimde ulaşmasını sağlıyor."]
      }
    },
    {
      id: "g3", img: "assets/media/blog/guide-3.jpg", date: "2023-05-05",
      t: { en: "Navigating Health Tourism in Turkey: Tips and Tricks for European Patients", tr: "Türkiye'de Sağlık Turizmi: Avrupalı Hastalar İçin İpuçları ve Püf Noktaları" },
      p: {
        en: ["Turkey is becoming a popular destination for medical tourists, particularly those from Europe, thanks to its high-quality healthcare, affordable treatments, and attractive travel opportunities. If you’re a European patient considering health tourism in Turkey, this guide will provide valuable tips and tricks to help you navigate the process and ensure a smooth, successful experience.",
          "Before embarking on your medical tourism journey, it’s crucial to research and select the right healthcare provider. Look for hospitals and clinics with a proven track record, positive patient reviews, and international accreditations like Joint Commission International (JCI). Don’t hesitate to ask for patient testimonials or contact previous patients to gather firsthand information about their experiences."],
        tr: ["Türkiye; kaliteli sağlık hizmetleri, uygun fiyatlı tedavileri ve cazip seyahat olanaklarıyla başta Avrupa olmak üzere sağlık turistleri için giderek daha popüler bir destinasyon oluyor. Türkiye'de sağlık turizmini düşünen Avrupalı bir hastaysanız, bu rehber süreci kolayca yönetmeniz ve sorunsuz, başarılı bir deneyim yaşamanız için değerli ipuçları sunuyor.",
          "Sağlık turizmi yolculuğunuza başlamadan önce doğru sağlık kuruluşunu araştırıp seçmek çok önemli. Kanıtlanmış bir geçmişe, olumlu hasta yorumlarına ve Joint Commission International (JCI) gibi uluslararası akreditasyonlara sahip hastane ve klinikleri tercih edin. Hasta deneyimlerini sormaktan ya da daha önce tedavi olmuş hastalarla iletişime geçip ilk elden bilgi almaktan çekinmeyin."]
      }
    }
  ];
  const HOSPITALS = [
    {
      id: "acibadem",
      name: "Acıbadem Sağlık Grubu",
      nameEn: "Acıbadem Healthcare Group",
      short: "Acıbadem",
      type: "hospital",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      img: "assets/media/hospitals/acibadem.webp",
      credit: {en: "Image: Acıbadem Healthcare Group official website", tr: "Görsel: Acıbadem Sağlık Grubu resmi sitesi"},
      specs: ["dental", "aesthetic", "hair", "ivf", "eye", "oncology", "cardio", "ortho", "neuro", "checkup", "bariatric", "transplant", "gyn", "uro", "stem"],
      about: {en: "An Istanbul-based hospital group. Its specialty directory covers services including oncology, cardiac care and organ transplantation.", tr: "İstanbul merkezli hastane grubu. Uzmanlık listesinde onkoloji, kalp sağlığı ve organ nakli hizmetleri bulunur."}
    },
    {
      id: "koc-healthcare",
      name: "Koç Healthcare",
      type: "hospital",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      img: "assets/media/hospitals/koc-healthcare.webp",
      credit: {en: "Image: Koç Healthcare official website", tr: "Görsel: Koç Healthcare resmi sitesi"},
      specs: ["ivf", "eye", "oncology", "cardio", "neuro", "gyn"],
      about: {en: "A healthcare network within the Vehbi Koç Foundation, including American Hospital and Koç University Hospital.", tr: "Vehbi Koç Vakfı bünyesindeki sağlık ağı, Amerikan Hastanesi ve Koç Üniversitesi Hastanesi gibi kurumları kapsar."}
    },
    {
      id: "medicana",
      name: "Medicana Sağlık Grubu",
      nameEn: "Medicana Health Group",
      short: "Medicana",
      type: "hospital",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      img: "assets/media/hospitals/medicana.webp",
      credit: {en: "Image: Medicana Health Group official website", tr: "Görsel: Medicana Sağlık Grubu resmi sitesi"},
      specs: ["dental", "aesthetic", "eye", "oncology", "cardio", "ortho", "neuro", "checkup", "bariatric", "transplant", "gyn", "uro", "ivf"],
      about: {en: "A hospital group with facilities in Istanbul and other cities. Its directory includes oncology, ophthalmology and organ transplantation.", tr: "İstanbul dâhil farklı şehirlerde hastaneleri bulunan sağlık grubu. Hizmet listesinde onkoloji, göz hastalıkları ve organ nakli yer alır."}
    },
    {
      id: "erdem",
      name: "Erdem Hastanesi",
      nameEn: "Erdem Hospital",
      type: "hospital",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      img: "assets/media/hospitals/erdem.webp",
      credit: {en: "Image: Erdem Hospital official website", tr: "Görsel: Erdem Hastanesi resmi sitesi"},
      specs: ["dental", "aesthetic", "hair", "eye", "cardio", "ortho", "neuro", "bariatric", "gyn", "uro", "ivf", "checkup"],
      about: {en: "An Istanbul hospital group with facilities in Ümraniye, Çamlıca and Güneşli. It offers dentistry, orthopaedics, ophthalmology and surgical services.", tr: "Ümraniye, Çamlıca ve Güneşli’de hizmet veren İstanbul hastane grubu. Diş sağlığı, ortopedi, göz hastalıkları ve cerrahi hizmetler sunar."}
    },
    {
      id: "galata-dis",
      name: "İstanbul Galata Üniversitesi Diş Hekimliği Fakültesi Hastanesi",
      short: "Galata Üniversitesi Diş Hastanesi",
      type: "hospital",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      img: "assets/media/hospitals/galata-dis.webp",
      credit: {en: "Image: İstanbul Galata Üniversitesi Diş Hekimliği Fakültesi Hastanesi official website", tr: "Görsel: İstanbul Galata Üniversitesi Diş Hekimliği Fakültesi Hastanesi resmi sitesi"},
      specs: ["dental"],
      about: {en: "Istanbul Galata University’s teaching hospital for oral and dental care.", tr: "İstanbul Galata Üniversitesi’nin ağız ve diş sağlığı hizmetleri sunan fakülte hastanesi."}
    },
    {
      id: "maya-dis",
      name: "Maya Diş Hastanesi",
      type: "hospital",
      country: "tr",
      cityKey: "kayseri",
      city: {en: "Kayseri, Türkiye", tr: "Kayseri, Türkiye"},
      img: "assets/media/hospitals/maya-dis.webp",
      credit: {en: "Image: Maya Diş Hastanesi official website", tr: "Görsel: Maya Diş Hastanesi resmi sitesi"},
      specs: ["dental"],
      about: {en: "A private dental hospital in Kayseri offering implantology, orthodontics, paediatric dentistry and oral surgery.", tr: "Kayseri’de implantoloji, ortodonti, çocuk diş hekimliği ve ağız cerrahisi hizmetleri sunan özel diş hastanesi."}
    },
    {
      id: "akva-dent",
      name: "AkvaDent Ağız ve Diş Sağlığı Polikliniği",
      short: "AkvaDent",
      type: "clinic",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      img: "assets/media/hospitals/akva-dent.webp",
      credit: {en: "Image: AkvaDent Ağız ve Diş Sağlığı Polikliniği official website", tr: "Görsel: AkvaDent Ağız ve Diş Sağlığı Polikliniği resmi sitesi"},
      specs: ["dental"],
      about: {en: "A dental clinic in Beylikdüzü offering implants, orthodontics and oral surgery.", tr: "Beylikdüzü’nde implant, ortodonti ve ağız cerrahisi hizmetleri sunan diş kliniği."}
    },
    {
      id: "aliadent",
      name: "Aliadent Ağız ve Diş Sağlığı Kliniği",
      nameEn: "Aliadent Dental Clinic",
      short: "Aliadent",
      type: "clinic",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      img: "assets/media/hospitals/aliadent.webp",
      credit: {en: "Image: Aliadent Dental Clinic official website", tr: "Görsel: Aliadent Ağız ve Diş Sağlığı Kliniği resmi sitesi"},
      specs: ["dental"],
      about: {en: "An Istanbul dental clinic offering implants, orthodontics and cosmetic dentistry.", tr: "İstanbul’da implant, ortodonti ve estetik diş hekimliği hizmetleri sunan diş kliniği."}
    },
    {
      id: "alk-dental",
      name: "Özel ALK Dental Ağız ve Diş Sağlığı Polikliniği",
      short: "ALK Dental",
      type: "clinic",
      country: "tr",
      cityKey: "kusadasi",
      city: {en: "Kuşadası, Aydın, Türkiye", tr: "Kuşadası, Aydın, Türkiye"},
      img: "assets/media/hospitals/alk-dental.webp",
      credit: {en: "Image: Özel ALK Dental Ağız ve Diş Sağlığı Polikliniği official website", tr: "Görsel: Özel ALK Dental Ağız ve Diş Sağlığı Polikliniği resmi sitesi"},
      specs: ["dental"],
      about: {en: "A private oral and dental health clinic in Kuşadası.", tr: "Kuşadası’nda ağız ve diş sağlığı hizmeti sunan özel poliklinik."}
    },
    {
      id: "breyer",
      name: "Poliklinika Breyer",
      type: "center",
      country: "hr",
      cityKey: "zagreb",
      city: {en: "Zagreb, Croatia", tr: "Zagreb, Hırvatistan"},
      img: "assets/media/hospitals/breyer.webp",
      credit: {en: "Image: Poliklinika Breyer official website", tr: "Görsel: Poliklinika Breyer resmi sitesi"},
      specs: ["checkup"],
      about: {en: "A Zagreb-based diagnostics and laboratory provider offering medical testing and health screening packages.", tr: "Zagreb merkezli tanı ve laboratuvar merkezi. Tıbbi analizler ve sağlık kontrolü paketleri sunar."}
    },
    {
      id: "dentaneva",
      name: "Dentaneva",
      type: "clinic",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      img: "assets/media/hospitals/dentaneva.webp",
      credit: {en: "Image: Dentaneva official website", tr: "Görsel: Dentaneva resmi sitesi"},
      specs: ["dental"],
      about: {en: "A dental clinic at Porta Vadi, Istanbul, offering implants and cosmetic dentistry.", tr: "İstanbul Porta Vadi’de implant ve estetik diş tedavileri sunan diş kliniği."}
    },
    {
      id: "dentasay",
      name: "Dentasay",
      type: "clinic",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      img: "assets/media/hospitals/dentasay.webp",
      credit: {en: "Image: Dentasay official website", tr: "Görsel: Dentasay resmi sitesi"},
      specs: ["dental"],
      about: {en: "Dental clinics offering implants, veneers and smile design.", tr: "İmplant, kaplama ve gülüş tasarımı hizmetlerini sunan diş klinikleri."}
    },
    {
      id: "dentoper-fethiye",
      name: "Dentoper Fethiye",
      type: "clinic",
      country: "tr",
      cityKey: "fethiye",
      city: {en: "Fethiye, Muğla, Türkiye", tr: "Fethiye, Muğla, Türkiye"},
      img: "assets/media/hospitals/dentoper-fethiye.webp",
      credit: {en: "Image: Dentoper Fethiye official website", tr: "Görsel: Dentoper Fethiye resmi sitesi"},
      specs: ["dental"],
      about: {en: "A clinic in Fethiye offering dental implants and cosmetic dentistry.", tr: "Fethiye’de implant ve estetik diş hekimliği hizmetleri sunan klinik."}
    },
    {
      id: "ebru-topuz",
      name: "KBBest Klinik",
      nameEn: "KBBest Clinic",
      type: "clinic",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      img: "assets/media/hospitals/ebru-topuz.webp",
      credit: {en: "Image: KBBest Clinic official website", tr: "Görsel: KBBest Klinik resmi sitesi"},
      specs: ["aesthetic"],
      about: {en: "The Bahçelievler clinic of ENT specialist Dr Ebru Topuz, offering rhinoplasty and nasal surgery.", tr: "KBB uzmanı Op. Dr. Ebru Topuz’un Bahçelievler’deki kliniği. Burun estetiği ve burun cerrahisi hizmetleri sunar."}
    },
    {
      id: "es-munzur-dental",
      name: "Es Munzur Dental",
      type: "clinic",
      country: "tr",
      cityKey: "didim",
      city: {en: "Didim, Aydın, Türkiye", tr: "Didim, Aydın, Türkiye"},
      img: "assets/media/hospitals/es-munzur-dental.webp",
      credit: {en: "Image: Es Munzur Dental official website", tr: "Görsel: Es Munzur Dental resmi sitesi"},
      specs: ["dental"],
      about: {en: "A clinic in Didim offering orthodontics and other dental care.", tr: "Didim’de ortodonti ve diğer ağız ve diş sağlığı hizmetleri sunan klinik."}
    },
    {
      id: "estetik-international",
      name: "Estetik International",
      type: "clinic",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      img: "assets/media/hospitals/estetik-international.webp",
      credit: {en: "Image: Estetik International official website", tr: "Görsel: Estetik International resmi sitesi"},
      specs: ["aesthetic", "hair", "dental"],
      about: {en: "Offers aesthetic surgery, hair transplantation and dentistry through its Istanbul and Bursa clinics.", tr: "İstanbul ve Bursa’daki kliniklerinde estetik cerrahi, saç ekimi ve diş tedavileri sunar."}
    },
    {
      id: "hadi-nural",
      name: "Op. Dr. Hadi Nural",
      type: "clinic",
      country: "tr",
      cityKey: "antalya",
      city: {en: "Antalya, Türkiye", tr: "Antalya, Türkiye"},
      img: "assets/media/hospitals/hadi-nural.webp",
      credit: {en: "Image: Op. Dr. Hadi Nural official website", tr: "Görsel: Op. Dr. Hadi Nural resmi sitesi"},
      specs: ["aesthetic"],
      about: {en: "An ENT surgeon based in Antalya offering facial aesthetic procedures, eyelid surgery and nasal surgery.", tr: "Antalya’da çalışan KBB cerrahı. Yüz estetiği, göz kapağı ameliyatı ve burun cerrahisi alanlarında hizmet sunar."}
    },
    {
      id: "hmc-dental",
      name: "HMC Dental Clinic",
      type: "clinic",
      country: "al",
      cityKey: "tirana",
      city: {en: "Tirana, Albania", tr: "Tiran, Arnavutluk"},
      img: "assets/media/hospitals/hmc-dental.webp",
      credit: {en: "Image: HMC Dental Clinic official website", tr: "Görsel: HMC Dental Clinic resmi sitesi"},
      specs: ["dental"],
      about: {en: "A dental clinic in Tirana offering dental implants, crowns and veneers.", tr: "Tiran’da diş implantı, kron ve kaplama uygulamaları sunan klinik."}
    },
    {
      id: "mehmet-bekir-sen",
      name: "Op. Dr. Mehmet Bekir Şen Muayenehanesi",
      short: "Op. Dr. Mehmet Bekir Şen",
      type: "clinic",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      img: "assets/media/hospitals/mehmet-bekir-sen.webp",
      credit: {en: "Image: Op. Dr. Mehmet Bekir Şen Muayenehanesi official website", tr: "Görsel: Op. Dr. Mehmet Bekir Şen Muayenehanesi resmi sitesi"},
      specs: ["gyn", "aesthetic"],
      about: {en: "The Beşiktaş practice of obstetrician and gynaecologist Dr Mehmet Bekir Şen, offering gynaecology and cosmetic gynaecology services.", tr: "Kadın hastalıkları ve doğum uzmanı Op. Dr. Mehmet Bekir Şen’in Beşiktaş’taki muayenehanesi. Jinekoloji ve kozmetik jinekoloji alanlarında hizmet verir."}
    },
    {
      id: "mrk-dental",
      name: "MRK Dental",
      type: "clinic",
      country: "tr",
      cityKey: "antalya",
      city: {en: "Antalya, Türkiye", tr: "Antalya, Türkiye"},
      img: "assets/media/hospitals/mrk-dental.webp",
      credit: {en: "Image: MRK Dental official website", tr: "Görsel: MRK Dental resmi sitesi"},
      specs: ["dental"],
      about: {en: "An oral and dental health clinic in Antalya offering implants, veneers and periodontal treatment.", tr: "Antalya’da implant, kaplama ve periodontal tedaviler sunan ağız ve diş sağlığı kliniği."}
    },
    {
      id: "oya-ozkoc",
      name: "Oya Hira Diş Kliniği",
      nameEn: "Oya Hira Dental Clinic",
      short: "Oya Hira",
      type: "clinic",
      country: "tr",
      cityKey: "samsun",
      city: {en: "Samsun, Türkiye", tr: "Samsun, Türkiye"},
      img: "assets/media/hospitals/oya-ozkoc.webp",
      credit: {en: "Image: Oya Hira Dental Clinic official website", tr: "Görsel: Oya Hira Diş Kliniği resmi sitesi"},
      specs: ["dental"],
      about: {en: "The Samsun practice of dentist Oya Hira Özkoç Kademoğlu, offering implants and cosmetic dentistry.", tr: "Diş hekimi Oya Hira Özkoç Kademoğlu’nun Samsun’daki kliniği. İmplant ve estetik diş hekimliği hizmetleri sunar."}
    },
    {
      id: "avicenna",
      name: "Avicenna Hastanesi",
      nameEn: "Avicenna Hospital",
      type: "hospital",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      specs: ["dental", "aesthetic", "eye", "cardio", "ortho", "neuro", "gyn", "uro", "oncology"],
      about: {en: "An Istanbul hospital group with facilities in Esenler, Ataşehir and Kartal. Departments include cardiac surgery, orthopaedics and ophthalmology.", tr: "İstanbul’da Esenler, Ataşehir ve Kartal’da hastaneleri bulunan grup. Tıbbi birimleri arasında kalp cerrahisi, ortopedi ve göz hastalıkları bulunur."}
    },
    {
      id: "fatih-kirar",
      name: "Op. Dr. Fatih Kırar",
      type: "clinic",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      specs: ["neuro"],
      about: {en: "In Istanbul, neurosurgeon Dr Fatih Kırar offers spine and neurosurgery assessments.", tr: "Beyin ve sinir cerrahisi uzmanı Op. Dr. Fatih Kırar, İstanbul’da omurga ve sinir cerrahisi değerlendirmeleri yapar."}
    },
    {
      id: "laser-dental",
      name: "Laser Dental",
      type: "clinic",
      country: "ro",
      cityKey: "satu-mare",
      city: {en: "Satu Mare, Romania", tr: "Satu Mare, Romanya"},
      specs: ["dental"],
      about: {en: "A dental clinic in Satu Mare offering oral and dental care.", tr: "Satu Mare’de ağız ve diş sağlığı hizmetleri sunan klinik."}
    },
    {
      id: "zirve-dental",
      name: "Zirve Dental",
      type: "clinic",
      country: "tr",
      cityKey: "didim",
      city: {en: "Didim, Aydın, Türkiye", tr: "Didim, Aydın, Türkiye"},
      specs: ["dental"],
      about: {en: "A dental clinic in Didim.", tr: "Didim’de ağız ve diş sağlığı polikliniği."}
    },
    {
      id: "all-on-dental",
      name: "All On Dental",
      type: "agency",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      specs: ["dental"],
      about: {en: "Coordinates clinic appointments, visits and follow-up for dental treatment in Istanbul.", tr: "İstanbul’da diş tedavisi için klinik randevuları, ziyaret ve takip süreçlerini koordine eder."}
    },
    {
      id: "booking-surgery",
      name: "Booking Surgery",
      type: "agency",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      specs: ["bariatric", "aesthetic", "dental", "eye", "hair"],
      about: {en: "Coordinates international treatment visits in Istanbul. Its service areas include bariatric surgery, plastic surgery and dentistry.", tr: "İstanbul’da uluslararası tedavi ziyaretlerini koordine eder. Hizmet alanları arasında obezite cerrahisi, estetik cerrahi ve diş tedavileri yer alır."}
    },
    {
      id: "ds-wellness",
      name: "DS Wellness",
      type: "agency",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      specs: ["wellness"],
      about: {en: "An Istanbul-based company coordinating wellness and longevity programmes with healthcare providers.", tr: "İstanbul merkezli şirket, iyi yaşam ve sağlıklı yaş alma programları için sağlık kuruluşlarıyla koordinasyon sağlar."}
    },
    {
      id: "medcarya",
      name: "MedCarya",
      type: "agency",
      country: "tr",
      cityKey: "antalya",
      city: {en: "Antalya, Türkiye", tr: "Antalya, Türkiye"},
      specs: ["dental", "aesthetic", "hair", "eye", "ivf", "oncology", "ortho"],
      about: {en: "An Antalya-based medical travel company coordinating dentistry, aesthetic procedures, eye care and other treatments at partner facilities.", tr: "Antalya merkezli sağlık turizmi şirketi. Diş, estetik, göz ve diğer uzmanlık alanlarında anlaşmalı kurumlarda tedavi süreçlerini koordine eder."}
    },
    {
      id: "mira-clinic",
      name: "Mira Clinic",
      type: "agency",
      country: "tr",
      cityKey: "istanbul",
      city: {en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye"},
      specs: ["dental", "aesthetic", "hair"],
      about: {en: "An Istanbul-based medical tourism company listing cosmetic dentistry, aesthetic surgery and hair transplantation.", tr: "İstanbul merkezli sağlık turizmi şirketi. Diş estetiği, estetik cerrahi ve saç ekimi alanlarında hizmetler listeler."}
    },
    {
      id: "tunicure",
      name: "Tunicure",
      type: "agency",
      country: "tn",
      cityKey: "hammam-sousse",
      city: {en: "Hammam Sousse, Tunisia", tr: "Hammam Sousse, Tunus"},
      specs: ["aesthetic", "bariatric", "dental", "hair"],
      about: {en: "A medical travel company based in Hammam Sousse that coordinates aesthetic surgery, bariatric surgery, dentistry and hair transplantation with partner clinics.", tr: "Hammam Sousse merkezli sağlık turizmi şirketi. Estetik cerrahi, obezite cerrahisi, diş ve saç ekimi için anlaşmalı kliniklerle tedavi sürecini koordine eder."}
    }
  ];
  const HOSP = Object.fromEntries(HOSPITALS.map((h) => [h.id, h]));
  const hospitalName = (h) => lang === "en" && h.nameEn ? h.nameEn : h.name;
  const hospitalShort = (h) => h.short || hospitalName(h);
  const hospitalCountry = (h) => L(h.city).split(", ").at(-1);
  const hospitalCity = (h) => L(h.city).split(", ")[0];
  const hospitalSearch = (text) => String(text).normalize("NFD").replace(/\p{M}/gu, "").replaceAll("ı", "i").toLowerCase();
  function hospitalMedia(h, alt = "") {
    if (h.img) return `<img src="${esc(h.img)}" alt="${esc(alt)}" loading="lazy" draggable="false">`;
    const words = hospitalShort(h).match(/[\p{L}\p{N}]+/gu) || [];
    const letters = words.length > 1 ? words.slice(0, 2).map((word) => word[0]).join("") : words[0]?.slice(0, 2) || "";
    return `<span class="institution-monogram" aria-hidden="true">${esc(letters.toLocaleUpperCase(lang))}</span>`;
  }
  const CITIES = {
    london: { name: { en: "London", tr: "Londra" }, ll: [-0.129, 51.5005], side: "l" },
    man: { name: { en: "Manchester", tr: "Manchester" }, ll: [-2.2426, 53.4808], side: "l" },
    ams: { name: { en: "Amsterdam", tr: "Amsterdam" }, ll: [4.9041, 52.3676], side: "l" },
    dus: { name: { en: "Düsseldorf", tr: "Düsseldorf" }, ll: [6.7735, 51.2277], side: "r" },
    fra: { name: { en: "Frankfurt", tr: "Frankfurt" }, ll: [8.6821, 50.1109], side: "r" },
    ber: { name: { en: "Berlin", tr: "Berlin" }, ll: [13.405, 52.52], side: "r" },
    baku: { name: { en: "Baku", tr: "Bakü" }, ll: [49.8671, 40.4093], side: "r" },
    mos: { name: { en: "Moscow", tr: "Moskova" }, ll: [37.6173, 55.7558], side: "r" },
    almaty: { name: { en: "Almaty", tr: "Almatı" }, ll: [76.9286, 43.2389], side: "l" }
  };
  const QEII = { venue: "QEII Centre, Westminster", addr: "Broad Sanctuary, London SW1P 3EE" };
  const MESSE = { venue: "Congress Center Messe Frankfurt", addr: "Ludwig-Erhard-Anlage 1, Frankfurt am Main" };
  const RIXOS = { venue: "Rixos Almaty", addr: "Seyfullin Avenue 506/99, Almaty" };
  const MOA = { venue: "Mercure Hotel MOA Berlin", addr: "Stephanstraße 41, Berlin" };
  const ev = (id, city, iso, year, en, tr, de, dt, place, extra = {}) => ({ id, city, iso, year, edition: { en, tr }, dates: { en: de, tr: dt }, hours: "11:00–18:00", ...place, ...extra });
  const EVENTS = [
    ev("london", "london", "2027-02-05", 2027, "4th London International Health Tourism Expo", "4. Londra Uluslararası Sağlık Turizmi Fuarı", "Fri 5 – Sat 6 February 2027", "5 Şubat Cuma – 6 Şubat Cumartesi 2027", QEII,
      { up: true, short: { en: "5–6 Feb", tr: "5–6 Şubat" }, img: "assets/media/expo/london-westminster.jpg", alt: { en: "HTE flags outside Westminster Abbey", tr: "Westminster Abbey önünde HTE bayrakları" }, note: { en: "previous London edition", tr: "önceki Londra fuarı" }, b2b: true, start: "2027-02-05T11:00:00Z", end: "2027-02-06T18:00:00Z" }),
    ev("dus", "dus", "2027-04-16", 2027, "2nd Düsseldorf International Health Tourism Expo", "2. Düsseldorf Uluslararası Sağlık Turizmi Fuarı", "Fri 16 – Sat 17 April 2027", "16 Nisan Cuma – 17 Nisan Cumartesi 2027", { venue: "Rheinterrasse Düsseldorf", addr: "Joseph-Beuys-Ufer 33, 40479 Düsseldorf" },
      { up: true, short: { en: "16–17 Apr", tr: "16–17 Nisan" }, img: "assets/media/expo/duesseldorf-b2b.jpg", alt: { en: "B2B area at the Düsseldorf edition", tr: "Düsseldorf fuarında B2B alanı" }, note: { en: "Düsseldorf 2026", tr: "Düsseldorf 2026" }, b2b: true, start: "2027-04-16T09:00:00Z", end: "2027-04-17T16:00:00Z" }),
    ev("man26", "man", "2026-10-10", 2026, "Manchester International Health Tourism Expo", "Manchester Uluslararası Sağlık Turizmi Fuarı", "10–11 October 2026", "10–11 Ekim 2026", { venue: "Manchester Central", addr: "Windmill St, Manchester M2 3GX" }),
    ev("dus26", "dus", "2026-06-26", 2026, "Düsseldorf International Health Tourism Expo", "Düsseldorf Uluslararası Sağlık Turizmi Fuarı", "26–27 June 2026", "26–27 Haziran 2026", { venue: "Hilton Düsseldorf", addr: "Georg-Glock-Straße 20, Düsseldorf" },
      { img: "assets/media/expo/duesseldorf-b2b.jpg", alt: { en: "B2B area at the Düsseldorf edition", tr: "Düsseldorf fuarında B2B alanı" } }),
    ev("kz26", "almaty", "2026-04-17", 2026, "2nd Kazakhstan International Health Tourism Expo", "2. Kazakistan Uluslararası Sağlık Turizmi Fuarı", "17–18 April 2026", "17–18 Nisan 2026", RIXOS),
    ev("lon26", "london", "2026-02-14", 2026, "3rd London International Health Tourism Expo", "3. Londra Uluslararası Sağlık Turizmi Fuarı", "14–15 February 2026", "14–15 Şubat 2026", QEII,
      { img: "assets/media/expo/london-qeii.jpg", alt: { en: "ALZ banner at the QEII Centre entrance", tr: "QEII Centre girişinde ALZ afişi" } }),
    ev("fra25", "fra", "2025-10-24", 2025, "3rd Frankfurt International Health Tourism Expo", "3. Frankfurt Uluslararası Sağlık Turizmi Fuarı", "24–25 October 2025", "24–25 Ekim 2025", MESSE),
    ev("kz25", "almaty", "2025-06-28", 2025, "Kazakhstan International Health Tourism Expo", "Kazakistan Uluslararası Sağlık Turizmi Fuarı", "28–29 June 2025", "28–29 Haziran 2025", RIXOS),
    ev("ber25", "ber", "2025-04-04", 2025, "3rd Berlin Health Tourism Expo", "3. Berlin Sağlık Turizmi Fuarı", "4–5 April 2025", "4–5 Nisan 2025", MOA),
    ev("lon25", "london", "2025-02-14", 2025, "2nd London International Health Tourism Expo", "2. Londra Uluslararası Sağlık Turizmi Fuarı", "14–15 February 2025", "14–15 Şubat 2025", QEII,
      { img: "assets/media/expo/london-2025.jpg", alt: { en: "Visitors at the 2nd London expo", tr: "2. Londra fuarında ziyaretçiler" } }),
    ev("fra24", "fra", "2024-11-15", 2024, "2nd Frankfurt International Health Tourism Expo", "2. Frankfurt Uluslararası Sağlık Turizmi Fuarı", "15–16 November 2024", "15–16 Kasım 2024", MESSE),
    ev("mos24", "mos", "2024-09-01", 2024, "Moscow Health Tourism Expo", "Moskova Sağlık Turizmi Fuarı", "2024", "2024", { venue: "Moscow", addr: "Moscow, Russia" }, { short: { en: "2024", tr: "2024" } }),
    ev("lon24", "london", "2024-06-28", 2024, "London International Health Tourism Expo", "Londra Uluslararası Sağlık Turizmi Fuarı", "28–29 June 2024", "28–29 Haziran 2024", QEII),
    ev("baku24", "baku", "2024-04-26", 2024, "Baku Azerbaijan International Health Tourism Expo", "Bakü Azerbaycan Uluslararası Sağlık Turizmi Fuarı", "26–27 April 2024", "26–27 Nisan 2024", { venue: "Hilton Hotel Baku", addr: "1B Azadlig Avenue, Baku" }),
    ev("ber24", "ber", "2024-02-02", 2024, "2nd Berlin Health Tourism Expo", "2. Berlin Sağlık Turizmi Fuarı", "2–3 February 2024", "2–3 Şubat 2024", MOA),
    ev("fra23", "fra", "2023-10-13", 2023, "1st Frankfurt Health Tourism Expo", "1. Frankfurt Sağlık Turizmi Fuarı", "13–14 October 2023", "13–14 Ekim 2023", MESSE),
    ev("ams23", "ams", "2023-06-02", 2023, "1st Amsterdam Health Tourism Expo", "1. Amsterdam Sağlık Turizmi Fuarı", "2–3 June 2023", "2–3 Haziran 2023", { venue: "Postillion Hotel & Convention Centre", addr: "Paul van Vlissingenstraat 9-11, Amsterdam" }, { hours: "11:00–18:00" }),
    ev("ber23", "ber", "2023-03-01", 2023, "1st Berlin Health Tourism Expo", "1. Berlin Sağlık Turizmi Fuarı", "2023", "2023", MOA, { short: { en: "2023", tr: "2023" } }),
    ev("ams22", "ams", "2022-06-01", 2022, "Amsterdam Health Tourism Expo", "Amsterdam Sağlık Turizmi Fuarı", "2022", "2022", { venue: "Amsterdam", addr: "Amsterdam, Netherlands" }, { short: { en: "2022", tr: "2022" } }),
  ];
  const EV = Object.fromEntries(EVENTS.map((e) => [e.id, e]));
  const UPCOMING = EVENTS.filter((e) => e.up).sort((a, b) => a.iso.localeCompare(b.iso));
  const PAST = EVENTS.filter((e) => !e.up).sort((a, b) => b.iso.localeCompare(a.iso));
  const LONDON_VISIT_HOURS = "11:00–18:00";
  const londonExpo = {
    time: LONDON_VISIT_HOURS, t: { en: "Expo", tr: "Fuar" },
    s: { en: "Meet healthcare specialists and exhibitors", tr: "Uzmanlar ve katılımcılarla tanışın" }
  };
  const londonB2B = {
    t: { en: "One-to-one B2B meetings", tr: "B2B ikili iş görüşmeleri" },
    s: { en: "Exhibitors with stands and invited professionals only", tr: "Yalnız standlı katılımcılar ve davetli sektör profesyonelleri" }
  };
  const PROGRAMME = [
    {
      day: { en: "Day 1 · Friday 5 February", tr: "1. gün · 5 Şubat Cuma" }, items: [
        { time: "11:00–12:00", t: { en: "Protocol tour", tr: "Protokol fuar turu" } },
        { time: "12:00–13:00", t: { en: "Opening ceremony", tr: "Açılış töreni" } },
        { time: "14:00–18:00", ...londonB2B },
        londonExpo
      ]
    },
    {
      day: { en: "Day 2 · Saturday 6 February", tr: "2. gün · 6 Şubat Cumartesi" }, items: [
        { time: LONDON_VISIT_HOURS, ...londonB2B },
        londonExpo
      ]
    }
  ];
  const DUSSELDORF_VISIT_HOURS = "11:00–18:00";
  const dusseldorfExpo = { time: DUSSELDORF_VISIT_HOURS, t: { en: "Expo", tr: "Fuar" } };
  const PROGRAMMES = {
    london: PROGRAMME,
    dus: [
      { day: { en: "Day 1 · Friday 16 April", tr: "1. gün · 16 Nisan Cuma" }, items: [
        dusseldorfExpo,
        { time: "12:00–16:00", t: { en: "Opportunities for Cooperation in Health Tourism Conference", tr: "Sağlık Turizminde İşbirliği Fırsatları Konferansı" } }
      ] },
      { day: { en: "Day 2 · Saturday 17 April", tr: "2. gün · 17 Nisan Cumartesi" }, items: [
        { time: "10:15–19:00", t: { en: "B2B business meetings", tr: "B2B ikili iş görüşmeleri" },
          s: { en: "Exhibitors with stands and organisations invited by ALZ", tr: "Standlı katılımcılar ve ALZ’nin davet ettiği kuruluşlar" } },
        dusseldorfExpo
      ] }
    ]
  };
  const ROLES = [
    { id: "vis", kind: "vis", en: "Visitor", tr: "Ziyaretçi" },
    { id: "fac", kind: "b2b", en: "Facilitator / Agency", tr: "Aracı kurum / Acente", s: { en: "Facilitator", tr: "Aracı kurum" } },
    { id: "hos", kind: "exh", en: "Hospital / Clinic", tr: "Hastane / Klinik", s: { en: "Hospital", tr: "Hastane" } },
    { id: "pro", kind: "pro", en: "Professionals", tr: "Profesyoneller" },
  ];
  const PAGES = [
    { id: "events", label: "pg.events", act: { go: "#events" } }, { id: "hospitals", label: "pg.hospitals", act: { go: "#care", mode: "hospital" } },
    { id: "treatments", label: "pg.treat", act: { go: "#care", mode: "treatment" } }, { id: "b2b", label: "pg.b2b", act: { go: "#b2b" } },
    { id: "pass", label: "pg.pass", act: { href: "/free-pass" } }, { id: "prog", label: "pg.prog", act: { drawer: "programme" } },
    { id: "exhibit", label: "pg.exhibit", act: { go: "#exhibit" } }, { id: "voices", label: "pg.voices", act: { go: "#voices" } },
    { id: "faq", label: "pg.faq", act: { go: "#faq" } }, { id: "guides", label: "nav.guides", act: { href: "/blog" } }
  ];
  const COUNTRIES = ["United Kingdom", "Germany", "Türkiye", "Netherlands", "France", "Ireland", "Belgium", "United States", "United Arab Emirates", "Saudi Arabia", "Kazakhstan", "Azerbaijan", "Other"];
  const hospitalsFor = (spec) => HOSPITALS.filter((h) => h.specs.includes(spec));

  /* =============================== helpers =============================== */
  const toastEl = $("#toast");
  let toastT;
  const toast = (msg) => { toastEl.textContent = msg; toastEl.classList.add("is-on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("is-on"), 2200); };
  const icons = (root = document) => $$("i[data-i]", root).forEach((i) => { i.outerHTML = svg(i.dataset.i, i.dataset.c || "gl"); });
  const monthYear = (iso) => new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-GB", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso + "T00:00:00Z"));
  const evLabel = (e) => `${L(CITIES[e.city].name)} · ${L(e.short || e.dates)}`;
  const cityName = (e) => L(CITIES[e.city].name);
  function goTo(sel) {
    if (INNER && sel !== "#top" && !document.querySelector(sel)) { location.href = "/" + sel; return; }
    if (sel === "#top") { scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); return; }
    const el = $(sel);
    if (el) {
      const offset = sel === "#footer" ? 80 : parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - offset), behavior: reduce ? "auto" : "smooth" });
    }
  }
  function downloadICS(id, visitDay) {
    const e = EV[id]; if (!e || !e.start) return;
    const f = (d) => new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const icsText = (value) => value.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/([,;])/g, "\\$1");
    const [open, close] = LONDON_VISIT_HOURS.split("–");
    const eventDays = [e.start.slice(0, 10), e.end.slice(0, 10)];
    const selectedDays = visitDay === "d1" ? eventDays.slice(0, 1) : visitDay === "d2" ? eventDays.slice(1) : eventDays;
    let slots = [{ start: e.start, end: e.end }];
    if (id === "london") {
      slots = selectedDays.map((date) => ({ start: `${date}T${open}:00Z`, end: `${date}T${close}:00Z` }));
    } else if (id === "dus" && visitDay) {
      slots = selectedDays.map((date) => ({
        start: date,
        end: new Date(Date.parse(date) + 86400000).toISOString().slice(0, 10),
        allDay: true,
      }));
    }
    const stamp = f(Date.now());
    const entries = slots.flatMap(({ start, end, allDay }) => [
      "BEGIN:VEVENT", `UID:${e.id}-${start.slice(0, 10)}@healthtourismexpos.com`, `DTSTAMP:${stamp}`,
      allDay ? `DTSTART;VALUE=DATE:${start.replaceAll("-", "")}` : `DTSTART:${f(start)}`,
      allDay ? `DTEND;VALUE=DATE:${end.replaceAll("-", "")}` : `DTEND:${f(end)}`,
      `SUMMARY:${icsText(L(e.edition))}`,
      `LOCATION:${icsText(`${e.venue}, ${e.addr}`)}`, "END:VEVENT"
    ]);
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ALZ International//Health Tourism Expos//EN", ...entries, "END:VCALENDAR", ""];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
    a.download = `hte-${e.id}-${e.year}.ics`; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    toast(t("toast.cal"));
  }

  /* =============================== header + hero =============================== */
  const hdr = $("#hdr"), hero = $("#top");
  const vid = $("#heroVideo"), vt = $("#vidToggle");
  function setVid(play) {
    if (play) {
      const src = vid.querySelector("source[data-src]"); if (src && !src.getAttribute("src")) { src.src = mqMobile.matches && src.dataset.srcM ? src.dataset.srcM : src.dataset.src; vid.load(); }
      const p = vid.play(); if (p && p.catch) p.catch(() => { });
    } else vid.pause();
    vt.innerHTML = svg(play ? "pause" : "play");
    vt.setAttribute("aria-label", t(play ? "aria.pause" : "aria.play"));
  }
  vt.addEventListener("click", () => setVid(vid.paused));
  const target = Date.UTC(2027, 1, 5, 11, 0, 0); // opening: 11:00 London time (GMT in February)
  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s -= m * 60;
    const set = (k, v) => { const el = $(`[data-cd="${k}"]`); if (el && el.textContent !== String(v)) el.textContent = v; };
    set("d", d); set("h", pad(h)); set("m", pad(m)); set("s", pad(s));
  }

  /* =============================== exhibit (past exhibitors) + stats =============================== */
  function renderExList() {
    const names = PAST_EXH.map((n) => `<span>${esc(L(n))}</span>`).join("");
    $("#exList").innerHTML = names + names.replace(/<span>/g, '<span aria-hidden="true">'); // second copy makes the loop seamless
  }
  async function copyText(s) {
    let ok = false;
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(s); ok = true; } } catch (err) { ok = false; }
    if (!ok) { const ta = document.createElement("textarea"); ta.value = s; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;left:-9999px;top:0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (err) { /* ignore */ } ta.remove(); }
    toast(fill(t("toast.copied"), { x: s }));
  }
  let counted = false;
  // The map stats count up one after another, from left to right.
  function renderStats(animate) {
    const nf = new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-GB");
    const els = $$("#stats b[data-count]");
    if (!animate || mqMobile.matches) { els.forEach((b) => { b.textContent = (counted || mqMobile.matches) ? nf.format(+b.dataset.count) + (b.dataset.suffix || "") : "0"; }); return; }
    els.forEach((b) => { b.textContent = "0"; });
    els.forEach((b, k) => setTimeout(() => {
      const v = +b.dataset.count, suf = b.dataset.suffix || "", small = v <= 30, dur = small ? 700 : 950, t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur), e = small ? p : 1 - Math.pow(1 - p, 3);
        b.textContent = nf.format(Math.round(v * e)) + (p === 1 ? suf : "");
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, k * 160));
  }

  /* =============================== events map =============================== */
  const mapState = { filter: "all", sel: null, map: null, markers: {}, popup: null, loading: false };
  const evMatch = (e) => mapState.filter === "all" || (mapState.filter === "up" ? e.up : !e.up);
  function renderEvList() {
    const groups = [];
    if (mapState.filter !== "past") groups.push([t("ev.up"), UPCOMING]);
    if (mapState.filter !== "up") groups.push([t("ev.past"), PAST]);
    $("#evList").innerHTML = groups.map(([title, list]) => `<li class="grp">${esc(title)} · ${list.length}</li>` + list.map((e) => `
      <li><button type="button" class="evi ${e.up ? "up" : "past"}${mapState.sel === e.id ? " is-sel" : ""}" data-ev="${e.id}">
        ${e.up && e.img ? `<img class="ev-row-photo" src="${esc(e.img)}" alt="" width="50" height="46" loading="lazy">` : ""}
        <span class="dot" aria-hidden="true"></span>
        <span><b>${esc(cityName(e))} ${e.year}</b><small>${esc(L(e.edition))}</small></span>
        <span class="date">${e.up ? svg("calendar") : ""}${esc(e.short ? L(e.short) : monthYear(e.iso))}</span>
      </button></li>`).join("")).join("");
    $("#cntAll").textContent = EVENTS.length; $("#cntUp").textContent = UPCOMING.length; $("#cntPast").textContent = PAST.length;
    $$("#mapFilter [data-mapfilter]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.mapfilter === mapState.filter)));
  }
  function markerHTML(key) {
    const evs = EVENTS.filter((e) => e.city === key && evMatch(e));
    const hasUp = evs.some((e) => e.up);
    return { html: `<span class="dot"></span><span class="lbl">${esc(L(CITIES[key].name))}<em>${evs.length}</em></span>`, up: hasUp, n: evs.length };
  }
  function renderMarkers() {
    Object.entries(mapState.markers).forEach(([key, mk]) => {
      const m = markerHTML(key), el = mk.getElement();
      el.innerHTML = m.html; el.hidden = m.n === 0;
      el.classList.toggle("up", m.up);
      el.classList.toggle("is-sel", !!mapState.sel && EV[mapState.sel].city === key);
      el.setAttribute("aria-label", `${L(CITIES[key].name)} · ${m.n}`); el.dataset.n = m.n;
      if (CITIES[key].side === "l") el.style.flexDirection = "row-reverse";
    });
    requestAnimationFrame(declutter);
  }
  function declutter() {
    const all = Object.values(mapState.markers).map((mk) => mk.getElement()).filter((el) => !el.hidden);
    all.forEach((el) => el.classList.remove("nolbl"));
    const dots = all.map((el) => ({ el, r: el.querySelector(".dot").getBoundingClientRect() }));
    // labels never sit under the title, list, stats or controls
    const ui = [".map-head", ".map-panel", ".map-stats", ".map-ctrl"].map((s) => $(s)).filter((e) => e && e.offsetParent && getComputedStyle(e).opacity !== "0").map((e) => e.getBoundingClientRect());
    const vw = document.documentElement.clientWidth;
    all.forEach((el) => {
      const r = el.querySelector(".lbl").getBoundingClientRect();
      const off = r.left < 4 || r.right > vw - 4; // half off-screen after a pan
      if (!el.classList.contains("is-sel") && (off || ui.some((q) => r.right > q.left && r.left < q.right && r.bottom > q.top && r.top < q.bottom))) el.classList.add("nolbl");
    });
    const prio = (el) => (el.classList.contains("is-sel") ? 1000 : 0) + (el.classList.contains("up") ? 100 : 0) + (+el.dataset.n || 0);
    const kept = [];
    all.sort((a, b) => prio(b) - prio(a)).forEach((el) => {
      if (el.classList.contains("nolbl")) return; // already hidden under an overlay
      const r = el.querySelector(".lbl").getBoundingClientRect();
      const hit = (q, m) => !(r.right + m < q.left || r.left - m > q.right || r.bottom + m < q.top || r.top - m > q.bottom);
      const must = el.classList.contains("up") || el.classList.contains("is-sel");
      const clash = !must && (kept.some((q) => hit(q, 3)) || dots.some((d) => d.el !== el && hit(d.r, 2)));
      if (clash) el.classList.add("nolbl"); else kept.push(r);
    });
  }
  function popHTML(e) {
    const others = EVENTS.filter((x) => x.city === e.city && x.id !== e.id).sort((a, b) => b.iso.localeCompare(a.iso));
    return `<div class="pop">
      <button class="pop-x" type="button" data-popclose aria-label="${esc(t("aria.close"))}">${svg("x")}</button>
      <div class="pop-media ${e.up ? "up" : "past"}">${e.img ? `<img src="${e.img}" alt="${esc(L(e.alt))}">` : `<div class="pop-ph">${esc(cityName(e))}</div>`}
        <span class="pop-tag ${e.up ? "up" : "past"}">${esc(t(e.up ? "pop.up" : "pop.past"))}</span></div>
      <div class="pop-body">
        <p class="pop-ed">${esc(L(e.edition))}</p>
        <h3>${esc(cityName(e))} ${e.year}</h3>
        <p class="pop-meta">${esc(L(e.dates))} · ${esc(e.venue)}</p>
        ${e.note ? `<p class="pop-cap">${esc(fill(t("pop.photo"), { x: L(e.note) }))}</p>` : ""}
        <div class="pop-act">${e.id === "dus"
          ? `<button class="btn btn-cta btn-sm" type="button" data-href="/event?id=dus"><span>${esc(t("ev.details"))}</span>${ARROW()}</button>`
          : `${e.id === "london" ? `<button class="btn btn-cta btn-sm" type="button" data-href="/free-pass"><span>${esc(t("ev.pass"))}</span>${ARROW()}</button>` : ""}<button class="btn btn-sec btn-sm" type="button" data-drawer="event" data-id="${e.id}"><span>${esc(t("ev.details"))}</span></button>`}</div>
        ${others.length ? `<div class="pop-more"><span>${esc(t("pop.also"))}</span>${others.map((o) => `<button type="button" class="${o.up ? "up" : ""}" data-ev="${o.id}">${o.year}</button>`).join("")}</div>` : ""}
      </div></div>`;
  }
  function mapPadding(withStats = true) {
    const sec = $("#events"), panel = $(".map-panel"), head = $(".map-head"), stats = $(".map-stats");
    const sr = sec.getBoundingClientRect();
    const right = panel && panel.offsetParent ? sr.right - panel.getBoundingClientRect().left + 40 : 60;
    const top = head ? head.getBoundingClientRect().bottom - sr.top + 40 : 140;
    const isl = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--isl-clear")) || 84;
    const bottom = withStats && stats && stats.offsetParent ? sr.bottom - stats.getBoundingClientRect().top + 36 : isl + 20;
    if (mqMobile.matches) {                                                    // phone full-screen view: between the title/tabs and the list sheet
      const panelTop = panel && panel.offsetParent ? panel.getBoundingClientRect().top : sr.bottom - 120;
      const headBottom = head ? head.getBoundingClientRect().bottom : sr.top + 100;
      return { top: Math.max(24, headBottom - sr.top + 16), bottom: Math.max(24, sr.bottom - panelTop + 16), left: 18, right: 18 };
    }
    return { top: Math.max(60, top), bottom: Math.max(60, bottom), left: 150, right: Math.max(60, right) };
  }
  /* default view: every city of the current filter inside the free area (clear of the title, list, stats and controls) */
  function fitAll(anim, includeAllCities = false) {
    const m = mapState.map; if (!m) return;
    const keys = Object.keys(CITIES).filter((k) => EVENTS.some((e) => e.city === k && evMatch(e)));
    if (!keys.length) return;
    const mobile = mqMobile.matches, ML = window.HTEMapLight, view = ML && (mobile ? ML.viewMobile : ML.view);
    const overview = view && mapState.filter === "all" && (!mobile || !includeAllCities);  // wide view: Europe and the northern hemisphere in the middle
    const b = new window.maplibregl.LngLatBounds();
    if (!mobile || !overview) keys.forEach((k) => b.extend(CITIES[k].ll));
    if (overview) view.bounds.forEach((ll) => b.extend(ll));
    showReset(false);
    const tag = { hteAuto: true }; // marks this camera move as ours, so it does not bring up "Show all cities"
    if (mobile && Object.values(m.getPadding()).some(Boolean)) m.setPadding({ top: 0, right: 0, bottom: 0, left: 0 }, tag);
    const padding = mapPadding();
    if (keys.length === 1) m.easeTo({ center: CITIES[keys[0]].ll, zoom: 5, padding, duration: anim ? 700 : 0 }, tag);
    else m.fitBounds(b, { padding, duration: anim ? 800 : 0, maxZoom: overview ? view.zoom : 5.2 }, tag);
  }
  /* "Show all cities" appears only after the view has been moved away from the default */
  function showReset(on) { const r = $("#mapReset"); if (r) r.hidden = !on; }
  function selectEvent(id, opts = {}) {
    const e = EV[id]; if (!e) return;
    mapState.sel = id; renderEvList(); renderMarkers();
    const item = $(`#evList [data-ev="${id}"]`), lst = $("#evList");
    if (item && opts.scrollList !== false) { const top = item.offsetTop - lst.offsetTop; if (top < lst.scrollTop || top + item.offsetHeight > lst.scrollTop + lst.clientHeight) lst.scrollTop = Math.max(0, top - lst.clientHeight / 2); }
    const m = mapState.map;
    if (!m) { openDrawer("event", { id }); return; }
    if (mapState.popup) mapState.popup.remove();
    $("#events").classList.add("has-pop");
    const mob = mqMobile.matches;                                              // phones: the card opens above the pin, screen-wide at most
    mapState.popup = new window.maplibregl.Popup({ closeButton: false, closeOnClick: false, anchor: mob ? "bottom" : "left", offset: 18, maxWidth: mob ? Math.max(240, innerWidth - 36) + "px" : "460px", focusAfterOpen: false })
      .setLngLat(CITIES[e.city].ll).setHTML(popHTML(e)).addTo(m);
    mapState.popup.on("close", () => { if (mapState.sel === id) { mapState.sel = null; $("#events").classList.remove("has-pop"); renderEvList(); renderMarkers(); } });
    const p = mapPadding(false), pe = mapState.popup.getElement(), popW = pe.offsetWidth || 320, popH = pe.offsetHeight || 200;
    m.easeTo({ center: CITIES[e.city].ll, padding: mob ? { ...p, top: p.top + popH + 24 } : { ...p, right: p.right + popW + 30 }, duration: reduce ? 0 : 650 });
  }
  function closePopup() { if (mapState.popup) { mapState.popup.remove(); mapState.popup = null; } mapState.sel = null; $("#events").classList.remove("has-pop"); renderEvList(); renderMarkers(); }
  function setMapFilter(f) {
    mapState.filter = f;
    if (mapState.sel && !evMatch(EV[mapState.sel])) closePopup();
    renderEvList(); renderMarkers(); fitAll(true);
  }
  function recolor(m) {
    if (window.HTEMapLight) { window.HTEMapLight.recolor(m, lang); return; }
    (m.getStyle().layers || []).forEach((l) => {
      const id = l.id;
      try {
        if (l.type === "background") m.setPaintProperty(id, "background-color", "#0C1A42");
        else if (id === "water") m.setPaintProperty(id, "fill-color", "#050D24");
        else if (id.startsWith("boundary_country")) { m.setPaintProperty(id, "line-color", "rgba(150,175,225,0.34)"); }
        else if (id.startsWith("place_country")) {
          m.setPaintProperty(id, "text-color", "#7F93BC"); m.setPaintProperty(id, "text-halo-color", "rgba(5,13,36,0.85)"); m.setPaintProperty(id, "text-halo-width", 1);
          m.setLayoutProperty(id, "text-field", ["coalesce", ["get", "name:" + lang], ["get", "name:en"], ["get", "name"]]);
          m.setLayoutProperty(id, "text-transform", "none"); // "Türkiye", not "TÜRKİYE"
          m.setLayoutProperty(id, "text-letter-spacing", 0.02);
        } else m.setLayoutProperty(id, "visibility", "none");
      } catch (err) { /* layer without that property */ }
    });
  }
  function initMap() {
    const gl = window.maplibregl;
    if (!gl) { mapFail(); return; }
    $("#map").removeAttribute("aria-hidden");
    // cooperative gestures: a plain wheel/two-finger scroll keeps scrolling the page; a trackpad pinch or ctrl + wheel zooms the map (not the page)
    const ML = window.HTEMapLight, view = ML && (mqMobile.matches ? ML.viewMobile : ML.view);   // light on-brand map (Codex · M4-c / M5-c)
    const m = new gl.Map({
      container: "map", style: ML ? ML.style : "https://tiles.openfreemap.org/styles/dark", center: view ? view.center : [24, 48], zoom: view ? view.zoom : 3, minZoom: view ? view.minZoom : 1.2, maxZoom: 9, attributionControl: false,
      scrollZoom: true, cooperativeGestures: true, dragRotate: false, pitchWithRotate: false, renderWorldCopies: false, fadeDuration: 0
    });
    m.touchZoomRotate.disableRotation();
    m.on("movestart", (e) => { if (!e.hteAuto) showReset(true); });
    window.__hteMap = m; window.__hteZoom = () => +m.getZoom().toFixed(3); // handles for the demo's automated checks
    m.addControl(new gl.AttributionControl({ compact: true }), "bottom-right");
    mapState.map = m;
    m.on("styledata", () => { if (!m._hteColored && m.isStyleLoaded()) { m._hteColored = true; recolor(m); } });
    m.on("load", () => {
      recolor(m);
      Object.keys(CITIES).forEach((key) => {
        const el = document.createElement("button");
        el.type = "button"; el.className = "pin"; el.dataset.city = key;
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          const list = EVENTS.filter((x) => x.city === key && evMatch(x)).sort((a, b) => (a.up === b.up ? b.iso.localeCompare(a.iso) : a.up ? -1 : 1));
          if (list.length) selectEvent(list[0].id);
        });
        const side = CITIES[key].side === "l" ? "right" : "left";
        mapState.markers[key] = new gl.Marker({ element: el, anchor: side, offset: [side === "left" ? -7 : 7, 0] }).setLngLat(CITIES[key].ll).addTo(m);
      });
      renderMarkers(); fitAll(false);
      m.on("moveend", declutter);
    });
    m.on("error", (e) => { if (!m.isStyleLoaded() && e && e.error && /style/i.test(String(e.error.message))) mapFail(); });
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => fitAll(false), 200); });
  }
  function mapFail() { const fb = $("#mapFallback"); fb.hidden = false; fb.textContent = t("ev.mapFail"); }
  function loadMap() {
    if (mapState.loading || !document.getElementById("map")) return; mapState.loading = true;
    const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css"; document.head.appendChild(css);
    const js = document.createElement("script"); js.src = "https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js"; js.async = true;
    js.onload = initMap; js.onerror = mapFail; document.head.appendChild(js);
  }
  $("#zoomIn")?.addEventListener("click", () => mapState.map && mapState.map.zoomIn());
  $("#zoomOut")?.addEventListener("click", () => mapState.map && mapState.map.zoomOut());
  $("#mapReset")?.addEventListener("click", () => { closePopup(); fitAll(true, true); });
  /* phones: the section lists the upcoming expos; all expos and the map open in their own full-screen view (back button closes it) */
  const evSec = $("#events");
  function evFull(on, fromPop) {
    if (on === evSec.classList.contains("ev-full")) return;
    evSec.classList.toggle("ev-full", on); document.documentElement.classList.toggle("ev-lock", on);
    if (on) {
      if (!fromPop) history.pushState({ evFull: 1 }, "", "#events-map");
      loadMap();
      requestAnimationFrame(() => { if (mapState.map) { mapState.map.resize(); fitAll(false); } });
      $("#evClose").focus({ preventScroll: true });
    } else {
      if (mapState.map) closePopup();
      if (!fromPop && history.state && history.state.evFull) history.back();
      $("#evOpen").focus({ preventScroll: true });
    }
  }
  $("#evOpen")?.addEventListener("click", () => evFull(true));
  $("#evClose")?.addEventListener("click", () => evFull(false));
  addEventListener("popstate", () => { if (evSec.classList.contains("ev-full")) evFull(false, true); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && evSec.classList.contains("ev-full")) evFull(false); });
  /* an open popup closes with a click anywhere outside it (a map drag does not count as a click) */
  let downAt = null;
  document.addEventListener("pointerdown", (e) => { downAt = [e.clientX, e.clientY]; }, true);
  document.addEventListener("click", (e) => {
    if (!mapState.popup) return;
    if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return;
    if (e.target.closest(".maplibregl-popup, .pin, [data-ev], .map-zoom, .map-reset")) return;
    closePopup();
  });

  /* =============================== treatments × hospitals =============================== */
  const care = { mode: "treatment", idx: { treatment: 5, hospital: 0 }, interacted: false, hover: false, visible: false, timer: null, drag: null };
  const careItems = () => (care.mode === "treatment" ? SPECS : HOSPITALS);
  function buildCarousel() {
    const list = careItems();
    $("#carTrack").innerHTML = list.map((it, i) => (care.mode === "treatment"
      ? `<button type="button" class="ci" data-ci="${i}" aria-label="${esc(L(it.name))}">${svg(it.id, "ico")}</button>`
      : `<button type="button" class="ci h" data-ci="${i}" aria-label="${esc(hospitalName(it))}">${hospitalMedia(it)}</button>`)).join("");
    $("#carousel").setAttribute("aria-label", t(care.mode === "treatment" ? "care.byT" : "care.byH"));
    $$("#careMode [data-caremode]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.caremode === care.mode)));
    layoutCarousel(); renderCaption(); renderResults();
  }
  /* Flat cards, depth from shading only: the centre card is large and lit, cards further out get smaller, darker and flatter
     shadows. Positions are spread evenly so the outermost visible cards reach the arrows. */
  function layoutCarousel(releaseDrag = false) {
    const track = $("#carTrack"), list = careItems(), n = list.length, c = care.idx[care.mode];
    const mobile = mqMobile.matches;
    const W = track.clientWidth, H = track.clientHeight || 150, isH = care.mode === "hospital";
    // Measure the still-dragged layout first. Clearing the offset and moving the cards share one style update.
    if (releaseDrag) clearCareDrag(track);
    if (!W) return;
    // the earlier layout with every card 1.25x larger (linear); on desktop the track is 1.25x taller to hold them (see .car-track)
    const K = 1.25, H0 = (H + 2) / K;
    const bh0 = Math.round(isH ? Math.max(54, Math.min(118, H0 * 0.58)) : Math.max(48, Math.min(100, H0 * 0.56)));
    const bw = mobile ? Math.min(isH ? 146 : 106, W * (isH ? .34 : .29), (H - 10) * (isH ? 1.6 : 1)) : (isH ? Math.round(bh0 * 1.7) : bh0) * K;
    const bh = mobile ? bw / (isH ? 1.6 : 1) : bh0 * K;
    const cs = mobile ? 1 : isH ? (H0 - 8) / bh0 : Math.min(1.68, (H0 - 8) / bh0);
    const R = Math.max(1, Math.min(mobile || isH ? 2 : 4, Math.floor((n - 1) / 2)));
    const sideScales = mobile ? [1, .72, .5] : isH ? [1, .8, .66] : [1, 1, .9, .82, .76];
    const halfC = (bw * cs) / 2, room = W / 2 - 4 - halfC;
    // cards spread from the centre card out to the arrows with equal gaps; when the cards are large for the track
    // (tall windows) the side cards grow a little less, so a gap never drops below 14px
    let f = 1, g = 0;
    const sc = (a) => sideScales[a] * f;
    const minGap = mobile ? 6 : 14, minScale = mobile ? .5 : 1 / K;
    for (; ;) {
      let sum = 0; for (let a = 1; a <= R; a++) sum += bw * sc(a);
      g = (room - sum) / R;
      if (g >= minGap || f <= minScale + 0.001) break;
      f -= 0.02;
    }
    const xs = [0]; let x = halfC;
    for (let a = 1; a <= R; a++) { x += g + (bw * sc(a)) / 2; xs[a] = x; x += (bw * sc(a)) / 2; }
    const step = bw * sc(R) + g;
    track.style.setProperty("--ciw", bw + "px"); track.style.setProperty("--cih", bh + "px");
    $$(".ci", track).forEach((el, i) => {
      let r = i - c; if (r > n / 2) r -= n; if (r < -n / 2) r += n;
      const a = Math.abs(r), sg = Math.sign(r) || 1, vis = a <= R;
      const x = a === 0 ? 0 : sg * (vis ? xs[a] : xs[R] + step * 0.8);        // hidden cards wait just past the edge
      const s = a === 0 ? cs : vis ? sc(a) : sc(R) * 0.9;
      const cardScale = s.toFixed(3);                                         // icons drawn at their final size (Codex · M7-c)
      el.style.setProperty("--hte-icon-scale", cardScale);
      el.style.transform = `translateX(${x.toFixed(1)}px) scale(${cardScale})`;
      el.style.opacity = vis ? 1 : 0;
      el.style.zIndex = String(20 - a);
      el.style.setProperty("--sh", a === 0 ? "0" : (0.06 + 0.4 * (Math.min(a, R) / R)).toFixed(3)); // darker with distance
      el.classList.toggle("is-c", a === 0); el.classList.toggle("off", !vis);
      el.tabIndex = mobile && vis ? 0 : -1; el.setAttribute("aria-current", a === 0 ? "true" : "false");
    });
  }
  function renderCaption() {
    const cap = $("#carCaption"), c = care.idx[care.mode];
    if (care.mode === "treatment") {
      const s = SPECS[c], n = hospitalsFor(s.id).length;
      cap.innerHTML = `<h3>${esc(L(s.name))}</h3><p>${esc(care.interacted ? fill(t(n === 1 ? "care.nHosp1" : "care.nHosp"), { n }) : t("care.hint"))}</p>`;
    } else {
      const h = HOSPITALS[c];
      cap.innerHTML = `<h3>${esc(hospitalName(h))}</h3><p>${esc(care.interacted ? fill(t(h.specs.length === 1 ? "care.nTreat1" : "care.nTreat"), { city: L(h.city), n: h.specs.length }) : t("care.hintH"))}</p>`;
    }
  }
  const hcHTML = (h) => `<button type="button" class="hc" data-hc="${h.id}" aria-label="${esc(hospitalName(h))}">
      <span class="hc-media">${hospitalMedia(h)}<i class="veil" aria-hidden="true"></i></span>
      <span class="hc-body"><b>${esc(hospitalShort(h))}</b><span class="hc-loc">${svg("pin", "ico")}${esc(L(h.city))}</span>
      <span class="tags">${h.specs.slice(0, 2).map((id) => `<span class="tag">${esc(L(SPEC[id].name))}</span>`).join("")}${h.specs.length > 2 ? `<span class="tag">+${h.specs.length - 2}</span>` : ""}</span></span></button>`;
  const ttHTML = (id) => `<button type="button" class="tt" data-tt="${id}"><span class="sq">${svg(id, "ico")}</span><span>${esc(L(SPEC[id].name))}</span></button>`;
  // treatment card for the hospital view: icon on top, name below, same height as a hospital card
  const tcHTML = (id) => `<button type="button" class="tc" data-tt="${id}"><span class="sq">${svg(id, "ico")}</span><span class="tc-n">${esc(L(SPEC[id].name))}</span></button>`;
  const TC_MIN = 150, TC_GAP = 14;
  const tcCols = () => Math.max(2, Math.floor(($("#careResults").clientWidth + TC_GAP) / (TC_MIN + TC_GAP)));
  /* Treatment view: 4 hospital cards, "view all" at the bottom right when there are more.
     Hospital view: one row of equal treatment cards, as many as fit; if some do not fit, the last slot becomes "view all".
     Both rows have the same card height, so switching never moves the page. */
  function renderResults() {
    const box = $("#careResults"), c = care.idx[care.mode];
    if (care.mode === "treatment") {
      const s = SPECS[c];
      const all = hospitalsFor(s.id);
      const label = fill(t(all.length === 1 ? "care.offer1" : "care.offer"), { n: all.length, x: L(s.name) });
      const directoryCard = all.length < 4 ? `<button type="button" class="hc-fill alt" data-careall="hosp" data-spec="all"><b>${esc(t("care.fillAll"))}</b><span>${esc(t("care.fillAlls"))}</span>${ARROW()}</button>` : "";
      const row = all.slice(0, 4).map(hcHTML).join("") + directoryCard;
      box.innerHTML = `<div class="res-row">${row}</div>
        <div class="res-foot"><h4>${esc(label)}</h4>${all.length > 4 ? `<button class="btn-link" type="button" data-careall="hosp" data-spec="${care.interacted ? s.id : "all"}"><span>${esc(fill(t("care.viewAllH"), { n: all.length }))}</span>${ARROW()}</button>` : ""}</div>`;
    } else {
      const h = HOSPITALS[c], cols = tcCols(), n = h.specs.length, more = n > cols;
      const shown = more ? h.specs.slice(0, cols - 1) : h.specs;
      box.innerHTML = `<div class="tc-row" style="--cols:${cols}">${shown.map(tcHTML).join("")}${more ? `<button type="button" class="tc more" data-careall="spec" data-hosp="${h.id}"><b>+${n - shown.length}</b><span>${esc(fill(t("care.viewAllT"), { n }))}</span></button>` : ""}</div>
        <div class="res-foot"><h4>${esc(fill(t(n === 1 ? "care.treats1" : "care.treats"), { name: hospitalShort(h), n }))}</h4>
          <div class="h-actions"><button class="btn btn-sec btn-sm" type="button" data-drawer="hospital" data-id="${h.id}"><span>${esc(t("care.profile"))}</span></button></div></div>`;
    }
  }
  function syncIsland() {
    if (care.mode !== "treatment" || !care.interacted) return;
    const id = SPECS[care.idx.treatment].id;
    isl.spec = id; if (kindOf(isl.role) === "b2b") { ddSecond.value = id; renderIsland(); }
  }
  function carGo(i, user, releaseDrag = false) {
    const n = careItems().length;
    care.idx[care.mode] = ((i % n) + n) % n;
    if (user && !care.interacted) { care.interacted = true; stopAuto(); }
    layoutCarousel(releaseDrag); renderCaption(); renderResults();
    if (user) syncIsland();
  }
  const carMove = (d, user = true, releaseDrag = false) => carGo(care.idx[care.mode] + d, user, releaseDrag);
  function setCareMode(mode, centerId) {
    care.mode = mode;
    if (centerId) { const list = careItems(); const i = list.findIndex((x) => x.id === centerId); if (i >= 0) care.idx[mode] = i; }
    if (!care.interacted) { care.interacted = true; stopAuto(); }
    buildCarousel(); syncIsland();
  }
  function startAuto() {
    stopAuto(); if (care.interacted || mqMobile.matches) return;
    care.timer = setInterval(() => { if (!care.hover && care.visible && !document.hidden && !stack.length) carMove(1, false); }, 4000);
  }
  function stopAuto() { if (care.timer) { clearInterval(care.timer); care.timer = null; } }
  const track = $("#carTrack");
  let ignoreCareClickUntil = 0;
  function selectCareCard(card) {
    if (!card || !track.contains(card) || card.classList.contains("off")) return;
    const i = +card.dataset.ci;
    if (i !== care.idx[care.mode] || !care.interacted) carGo(i, true);
  }
  track.addEventListener("click", (e) => {
    if (e.detail && performance.now() < ignoreCareClickUntil) return;
    selectCareCard(e.target.closest(".ci"));
  });
  $("#carPrev")?.addEventListener("click", () => carMove(-1));
  $("#carNext")?.addEventListener("click", () => carMove(1));
  track.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") { e.preventDefault(); carMove(-1); } else if (e.key === "ArrowRight") { e.preventDefault(); carMove(1); } });
  track.addEventListener("pointerdown", (e) => {
    if (e.isPrimary && e.button === 0) care.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, card: e.target.closest(".ci"), moved: false };
  });
  addEventListener("pointermove", (e) => {
    const drag = care.drag;
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { care.drag = null; return; }
    if (Math.abs(dx) > 8) { drag.moved = true; track.classList.add("is-drag"); }
    if (drag.moved && mqMobile.matches) track.style.setProperty("--care-drag-x", `${Math.max(-72, Math.min(72, dx / 2))}px`);
  });
  function clearCareDrag(carouselTrack) {
    carouselTrack.classList.remove("is-drag");
    carouselTrack.style.removeProperty("--care-drag-x");
  }
  function finishCareDrag(e) {
    const drag = care.drag;
    if (!drag || drag.id !== e.pointerId) return;
    care.drag = null;
    const dx = e.clientX - drag.x;
    if (e.type !== "pointerup" || !drag.moved) {
      clearCareDrag(track);
      if (e.type === "pointerup" && e.pointerType === "touch" && drag.card && Math.hypot(dx, e.clientY - drag.y) < 8) {
        // Some touch sequences send pointerup without a subsequent click.
        ignoreCareClickUntil = performance.now() + 350;
        selectCareCard(drag.card);
      }
      return;
    }
    if (Math.abs(dx) > (mqMobile.matches ? 28 : 40)) {
      carMove(-Math.sign(dx) * Math.min(3, Math.max(1, Math.round(Math.abs(dx) / 110))), true, true);
    } else clearCareDrag(track);
    ignoreCareClickUntil = performance.now() + (e.pointerType === "touch" ? 350 : 80);
  }
  addEventListener("pointerup", finishCareDrag);
  addEventListener("pointercancel", finishCareDrag);
  let wheelLock = 0;
  track.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return; // vertical scroll passes through
    e.preventDefault(); const now = Date.now(); if (now - wheelLock < 380) return; wheelLock = now; carMove(e.deltaX > 0 ? 1 : -1);
  }, { passive: false });
  $("#carousel")?.addEventListener("pointerenter", () => { care.hover = true; });
  $("#carousel")?.addEventListener("pointerleave", () => { care.hover = false; });
  $("#careResults")?.addEventListener("click", (e) => {
    const hc = e.target.closest("[data-hc]"); if (hc) { setCareMode("hospital", hc.dataset.hc); return; }
    const tt = e.target.closest("[data-tt]"); if (tt) { setCareMode("treatment", tt.dataset.tt); }
  });
  $("#careMode")?.addEventListener("click", (e) => { const b = e.target.closest("[data-caremode]"); if (b && b.dataset.caremode !== care.mode) setCareMode(b.dataset.caremode); });
  $("#careAll")?.addEventListener("click", () => openAll());
  function openAll(preset = {}) {
    modalState = { kind: "all", preset, done: false };
    renderModal();
    const m = $("#modal"); m.classList.add("wide");
    if (!stack.some((s) => s.el === m)) openLayer(m, true);
  }
  let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { layoutCarousel(); renderResults(); }, 120); });

  /* =============================== island =============================== */
  const dds = [];
  function DD(host, o) {
    const self = { value: o.value, open: false, active: -1 };
    host.innerHTML = `<button type="button" class="dd-btn" aria-haspopup="listbox" aria-expanded="false"><span class="dd-val"></span>${svg("chev")}</button><ul class="dd-list thin" role="listbox" tabindex="-1" hidden></ul>`;
    const btn = host.querySelector(".dd-btn"), list = host.querySelector(".dd-list"), val = host.querySelector(".dd-val");
    const opts = () => $$('[role="option"]', list);
    self.render = () => {
      const items = o.items();
      btn.setAttribute("aria-label", o.label()); list.setAttribute("aria-label", o.label());
      let cur = items.find((i) => !i.group && i.id === self.value);
      if (!cur) { cur = items.find((i) => !i.group); self.value = cur.id; }
      val.textContent = mqMobile.matches && cur.short ? cur.short : cur.label;
      val.title = cur.label;
      list.innerHTML = items.map((i) => (i.group
        ? `<li class="grp" role="presentation">${esc(i.group)}</li>`
        : `<li role="option" id="${host.id}-${i.id}" data-id="${i.id}" aria-selected="${i.id === self.value}"><span>${esc(i.label)}${i.sub ? ` <small>${esc(i.sub)}</small>` : ""}</span>${svg("check")}</li>`)).join("");
    };
    const setActive = (idx) => {
      const el = opts(); if (!el.length) return;
      self.active = (idx + el.length) % el.length;
      el.forEach((x, k) => x.classList.toggle("is-active", k === self.active));
      list.setAttribute("aria-activedescendant", el[self.active].id);
      const bounds = list.getBoundingClientRect();
      const activeBounds = el[self.active].getBoundingClientRect();
      if (activeBounds.top < bounds.top) list.scrollTop += activeBounds.top - bounds.top;
      else if (activeBounds.bottom > bounds.bottom) list.scrollTop += activeBounds.bottom - bounds.bottom;
    };
    self.show = () => {
      dds.forEach((d) => d !== self && d.hide());
      list.hidden = false; btn.setAttribute("aria-expanded", "true"); self.open = true;
      setActive(Math.max(0, opts().findIndex((x) => x.dataset.id === self.value)));
      list.focus({ preventScroll: true });
    };
    self.hide = (focusBtn) => { if (!self.open) return; list.hidden = true; btn.setAttribute("aria-expanded", "false"); self.open = false; if (focusBtn) btn.focus({ preventScroll: true }); };
    const choose = (id) => { self.value = id; self.render(); self.hide(true); o.onChange(id); };
    btn.addEventListener("click", () => (self.open ? self.hide() : self.show()));
    btn.addEventListener("keydown", (e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); self.show(); } });
    list.addEventListener("click", (e) => { const li = e.target.closest('[role="option"]'); if (li) choose(li.dataset.id); });
    list.addEventListener("mousemove", (e) => { const li = e.target.closest('[role="option"]'); if (li) setActive(opts().indexOf(li)); });
    list.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); setActive(self.active + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive(self.active - 1); }
      else if (e.key === "Home") { e.preventDefault(); setActive(0); }
      else if (e.key === "End") { e.preventDefault(); setActive(opts().length - 1); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); const li = opts()[self.active]; if (li) choose(li.dataset.id); }
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); self.hide(true); }
      else if (e.key === "Tab") self.hide();
    });
    dds.push(self); self.render();
    return self;
  }
  document.addEventListener("click", (e) => { if (!e.target.closest(".dd")) dds.forEach((d) => d.hide()); });
  const isl = { role: "vis", spec: "all", event: "london" };
  const kindOf = (r) => ROLES.find((x) => x.id === r).kind;
  const ddRole = DD($("#ddRole"), {
    value: isl.role, label: () => t("isl.roleLabel"),
    items: () => ROLES.map((r) => ({ id: r.id, label: L(r), short: L(r.s) })),
    onChange: (id) => { isl.role = id; ddSecond.value = kindOf(id) === "b2b" ? isl.spec : isl.event; renderIsland(); }
  });
  const ddSecond = DD($("#ddSecond"), {
    value: kindOf(isl.role) === "b2b" ? isl.spec : isl.event,
    label: () => t(kindOf(isl.role) === "b2b" ? "isl.secLabelB2B" : "isl.secLabelEv"),
    items: () => (kindOf(isl.role) === "b2b"
      ? [{ id: "all", label: t("spec.all") }, ...SPECS.map((s) => ({ id: s.id, label: L(s.name) }))]
      : UPCOMING.map((e) => ({ id: e.id, label: evLabel(e), short: cityName(e), sub: String(e.year) }))),
    onChange: (id) => {
      if (kindOf(isl.role) === "b2b") isl.spec = id;
      else isl.event = id;
      renderIsland();
    }
  });
  function renderIsland() {
    const k = kindOf(isl.role);
    $("#islLbl2").textContent = t(k === "b2b" ? "isl.lookingFor" : k === "exh" ? "isl.for" : "isl.goingTo");
    const action = { b2b: "isl.matches", exh: "isl.exhibit" }[k];
    const label = t(action || (isl.event === "london" ? "nav.freepass" : "ev.details"));
    $("#islCta").textContent = label;
    $(".isl-go").setAttribute("aria-label", label);
    ddRole.value = isl.role; ddRole.render(); ddSecond.render();
  }
  $("#islForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const k = kindOf(isl.role);
    if (k === "b2b") openModal("b2b", { role: isl.role, spec: isl.spec });
    else if (k === "exh") openModal("exhibit", { event: isl.event });
    else if (isl.event !== "london") location.href = "/event?id=" + encodeURIComponent(isl.event);
    else location.href = k === "pro" ? "/free-pass?type=professional" : "/free-pass";
  });
  mqMobile.addEventListener("change", renderIsland);
  const island = $("#island");
  const away = { dialog: false, footer: false, scroll: false, checkout: false };
  const updIsland = () => {
    const off = away.dialog || away.footer || away.scroll || away.checkout;
    island.classList.toggle("is-away", off);
    island.inert = off;
  };
  setTimeout(() => island.classList.add("is-in"), reduce ? 0 : 900);

  /* =============================== form selects =============================== */
  const formSelects = new WeakMap();
  let openSelect;
  let selectId = 0;

  function enhanceSelect(select) {
    if (formSelects.has(select) || select.multiple || select.size > 1) return;
    const id = `form-select-${++selectId}`;
    const host = document.createElement("span");
    host.className = "form-select";
    host.innerHTML = `<span class="form-select-trigger" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}" tabindex="0"><span class="form-select-value"></span>${svg("chev")}</span><span class="form-select-list thin" id="${id}" role="listbox" popover="manual" hidden></span>`;
    select.before(host);
    host.prepend(select);
    select.classList.add("form-select-native");
    select.tabIndex = -1;
    select.setAttribute("aria-hidden", "true");

    const trigger = host.querySelector(".form-select-trigger");
    const value = host.querySelector(".form-select-value");
    const list = host.querySelector(".form-select-list");
    let items = [];
    let active = -1;
    let query = "";
    let typedAt = 0;
    const popup = { close, position, host, sync };
    formSelects.set(select, popup);

    function sync() {
      const labels = Array.from(select.labels || []);
      // An implicit label contains the combobox, so use its text node or caption.
      const captions = labels.map((label) => {
        if (!label.contains(host)) return label;
        const caption = Array.from(label.children).find((child) => child !== host && child.tagName !== "SMALL");
        if (caption) return caption;
        const text = Array.from(label.childNodes).find((node) => node.nodeType === 3 && node.textContent.trim());
        if (!text) return null;
        const span = document.createElement("span");
        text.replaceWith(span);
        span.append(text);
        return span;
      }).filter(Boolean);
      const labelledBy = select.getAttribute("aria-labelledby") || (!select.hasAttribute("aria-label") && captions.map((caption, i) => {
        if (!caption.id) caption.id = `${id}-label-${i}`;
        return caption.id;
      }).join(" "));
      const label = select.getAttribute("aria-label") || select.name || (lang === "tr" ? "Seçenek" : "Option");
      const selectedOption = select.selectedOptions[0];
      value.textContent = selectedOption?.dataset.displayLabel || selectedOption?.label || "";
      trigger.setAttribute("aria-label", selectedOption?.dataset.displayLabel ? `${label}, ${value.textContent}` : label);
      list.setAttribute("aria-label", label);
      [trigger, list].forEach((el) => {
        if (labelledBy) el.setAttribute("aria-labelledby", labelledBy);
        else el.removeAttribute("aria-labelledby");
      });
      for (const attr of ["aria-describedby", "aria-invalid", "aria-errormessage"]) {
        if (select.hasAttribute(attr)) trigger.setAttribute(attr, select.getAttribute(attr));
        else trigger.removeAttribute(attr);
      }
      trigger.setAttribute("aria-required", String(select.required));
      const disabled = select.matches(":disabled");
      host.hidden = select.hidden;
      trigger.tabIndex = disabled ? -1 : 0;
      trigger.setAttribute("aria-disabled", String(disabled));
      if (openSelect === popup) {
        if (disabled || select.hidden) close();
        else { renderOptions(active); position(); }
      }
    }

    function renderOptions(preferred) {
      const selected = select.selectedIndex;
      const fragment = document.createDocumentFragment();
      items = Array.from(select.options, (option, i) => {
        if (option.hidden || option.parentElement.hidden) return null;
        const row = document.createElement("span");
        const text = document.createElement("span");
        row.id = `${id}-${i}`;
        row.className = "form-select-option";
        row.dataset.index = i;
        row.setAttribute("role", "option");
        row.setAttribute("aria-selected", String(i === selected));
        if (option.matches(":disabled")) row.setAttribute("aria-disabled", "true");
        text.textContent = option.label;
        if (option.dataset.flagOffset) {
          const flag = document.createElement("span");
          flag.className = "form-select-flag";
          flag.style.backgroundPositionY = option.dataset.flagOffset;
          flag.setAttribute("aria-hidden", "true");
          text.className = "form-select-option-label";
          text.prepend(flag);
        }
        row.append(text);
        if (i === selected) row.insertAdjacentHTML("beforeend", svg("check"));
        return row;
      });
      for (const child of select.children) {
        if (child.tagName === "OPTGROUP" && !child.hidden) {
          const group = document.createElement("span");
          const heading = document.createElement("span");
          group.setAttribute("role", "group");
          group.setAttribute("aria-label", child.label);
          heading.className = "form-select-group";
          heading.setAttribute("aria-hidden", "true");
          heading.textContent = child.label;
          group.append(heading);
          for (const option of child.children) if (items[option.index]) group.append(items[option.index]);
          fragment.append(group);
        } else if (items[child.index]) fragment.append(items[child.index]);
      }
      list.replaceChildren(fragment);
      activate(enabled(preferred) ? preferred : enabled(selected) ? selected : items.findIndex((_, i) => enabled(i)));
    }

    function enabled(i) {
      return !!items[i] && items[i].getAttribute("aria-disabled") !== "true";
    }
    function activate(i) {
      items[active]?.classList.remove("is-active");
      active = i;
      const row = items[i];
      if (!row) { trigger.removeAttribute("aria-activedescendant"); return; }
      row.classList.add("is-active");
      trigger.setAttribute("aria-activedescendant", row.id);
      const listRect = list.getBoundingClientRect();
      const rowRect = row.getBoundingClientRect();
      if (rowRect.top < listRect.top) list.scrollTop -= listRect.top - rowRect.top + 4;
      if (rowRect.bottom > listRect.bottom) list.scrollTop += rowRect.bottom - listRect.bottom + 4;
    }
    function position() {
      const rect = trigger.getBoundingClientRect();
      const height = document.documentElement.clientHeight;
      const width = document.documentElement.clientWidth;
      if (!rect.width || rect.bottom < 0 || rect.top > height) { close(); return; }
      if (list.showPopover) {
        const below = height - rect.bottom - 12;
        const above = rect.top - 12;
        // Prefer the side that fits the list, or the one with more room.
        const rise = below < Math.min(list.scrollHeight + 2, 288) && above > below;
        list.style.left = `${rect.left}px`;
        list.style.width = `min(max(${rect.width}px, var(--form-select-popup-width, 0px)), ${width - rect.left - 4}px)`;
        list.style.maxHeight = `${Math.max(0, Math.min(288, rise ? above : below))}px`;
        list.style.top = rise ? "auto" : `${rect.bottom + 6}px`;
        list.style.bottom = rise ? `${height - rect.top + 6}px` : "auto";
      }
    }
    function show() {
      if (select.matches(":disabled")) return;
      openSelect?.close();
      sync();
      openSelect = popup;
      query = "";
      list.hidden = false;
      if (list.showPopover) list.showPopover();
      trigger.setAttribute("aria-expanded", "true");
      renderOptions(select.selectedIndex);
      position();
      if (openSelect === popup) activate(active);
    }
    function close() {
      if (openSelect !== popup) return;
      openSelect = null;
      if (list.hidePopover) list.hidePopover();
      list.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      trigger.removeAttribute("aria-activedescendant");
    }
    function choose(i) {
      if (!enabled(i)) return;
      const changed = select.selectedIndex !== i;
      select.selectedIndex = i;
      close();
      sync();
      if (changed) {
        select.dispatchEvent(new Event("input", { bubbles: true }));
        select.dispatchEvent(new Event("change", { bubbles: true }));
        sync();
      }
    }
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      if (select.matches(":disabled")) return;
      trigger.focus({ preventScroll: true });
      if (openSelect === popup) close(); else show();
    });
    list.addEventListener("mousedown", (e) => e.preventDefault());
    list.addEventListener("click", (e) => {
      e.preventDefault();
      const row = e.target.closest(".form-select-option");
      if (row) choose(Number(row.dataset.index));
    });
    trigger.addEventListener("keydown", (e) => {
      const opened = openSelect === popup;
      if (e.key === "Tab") { close(); return; }
      if (e.key === "Escape" && opened) { e.preventDefault(); e.stopPropagation(); close(); return; }
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!opened) show();
        else if (active >= 0) choose(active);
        return;
      }
      const direction = e.key === "ArrowDown" || e.key === "Home" ? 1 : e.key === "ArrowUp" || e.key === "End" ? -1 : 0;
      if (direction) {
        e.preventDefault();
        if (!opened) show();
        if (!opened && e.key.startsWith("Arrow")) return;
        const start = e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : active + direction;
        for (let i = start; i >= 0 && i < items.length; i += direction) {
          if (enabled(i)) { activate(i); break; }
        }
        return;
      }
      if (e.key.length === 1 && !e.altKey && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        if (!opened) show();
        const now = performance.now();
        const letter = e.key.toLocaleLowerCase(lang);
        query = now - typedAt > 650 || query === letter ? letter : query + letter;
        typedAt = now;
        const start = query.length === 1 ? active + 1 : active;
        for (let offset = 0; offset < items.length; offset++) {
          const i = (start + offset + items.length) % items.length;
          if (enabled(i) && select.options[i].label.toLocaleLowerCase(lang).startsWith(query)) { activate(i); break; }
        }
      }
    });
    select.addEventListener("focus", () => { sync(); trigger.focus(); });
    select.addEventListener("input", sync);
    select.addEventListener("change", sync);
    sync();
  }

  document.querySelectorAll("select").forEach(enhanceSelect);
  new MutationObserver((records) => {
    const changed = new Set();
    for (const { target, addedNodes } of records) {
      const el = target.nodeType === 1 ? target : target.parentElement;
      const select = el?.closest("select");
      if (select) changed.add(select);
      if (el?.matches("label") && !select) el.querySelectorAll("select").forEach((field) => changed.add(field));
      if (el?.matches("fieldset")) el.querySelectorAll("select").forEach((field) => changed.add(field));
      for (const node of addedNodes) {
        if (node.nodeType !== 1 || node.matches(".form-select")) continue;
        if (node.matches("select")) changed.add(node);
        else node.querySelectorAll("select").forEach((field) => changed.add(field));
      }
    }
    if (openSelect && !openSelect.host.isConnected) openSelect.close();
    for (const select of changed) {
      if (!select.isConnected) continue;
      const control = formSelects.get(select);
      if (control) control.sync(); else enhanceSelect(select);
    }
  }).observe(document.body, {
    childList: true, characterData: true, subtree: true, attributes: true,
    attributeFilter: ["aria-label", "aria-labelledby", "aria-describedby", "aria-invalid", "aria-errormessage", "disabled", "hidden", "label", "required", "selected", "value"]
  });
  function dismissSelect(e) { if (openSelect && !openSelect.host.contains(e.target)) openSelect.close(); }
  document.addEventListener("pointerdown", dismissSelect);
  document.addEventListener("focusin", dismissSelect);
  document.addEventListener("reset", (e) => requestAnimationFrame(() => {
    for (const select of e.target.elements || []) formSelects.get(select)?.sync();
  }));
  addEventListener("resize", () => openSelect?.position());
  addEventListener("scroll", (e) => {
    if (openSelect && (!(e.target instanceof Node) || !openSelect.host.contains(e.target))) openSelect.position();
  }, true);

  /* =============================== layers (overlay / modal / drawer) =============================== */
  const scrim = $("#scrim");
  const menu = document.querySelector("#menu");
  const menuTriggers = $$('[data-overlay="menu"]');
  const revisedHeader = hdr.matches("[data-rev-shell]");
  const mobileMenuHeader = () => revisedHeader && mqMobile.matches && menu?.dataset.menuMode === "drawer";
  if (menu) {
    const requested = new URLSearchParams(location.search).get("menu");
    const mode = requested === "full" ? "full" : "drawer";
    menu.dataset.menuMode = mode;
    const b2bLabel = menu.querySelector(".menu-side [data-modal='b2b'] span");
    const whatsappLabel = menu.querySelector(".menu-side [data-wa] span");
    menu.querySelector(".menu-links [data-overlay='search']")?.remove();
    for (const phone of menu.querySelectorAll(".menu-contact a[href^='tel:']")) {
      phone.closest("p").remove();
    }
    if (mode === "drawer") {
      const close = menu.querySelector(".ov-top [data-close]");
      const language = menu.querySelector(".menu-side .lang");
      if (language) close.before(language);
      if (b2bLabel) {
        b2bLabel.classList.add("sr");
        b2bLabel.insertAdjacentHTML("beforebegin", svg("briefcase"));
      }
      whatsappLabel?.classList.add("sr");
      // The exhibitor page already has a primary menu link.
      menu.querySelector(".menu-side [data-href='/exhibit']")?.remove();
      for (const link of menu.querySelectorAll(".menu-contact a")) {
        const icon = link.parentElement.querySelector("i[data-i]");
        if (!icon) continue;
        const name = document.createElement("span");
        name.className = "sr";
        name.textContent = link.textContent.trim();
        link.title = name.textContent;
        link.replaceChildren(icon, name);
      }
    }
    const layoutMenu = () => {
      const compact = mode === "drawer" || mqMobile.matches;
      menu.classList.toggle("menu-compact", compact);
      if (b2bLabel) {
        const key = compact ? "menu.b2b" : "b2b.apply";
        b2bLabel.dataset.i18n = key;
        b2bLabel.textContent = t(key);
      }
      if (whatsappLabel) {
        if (compact) delete whatsappLabel.dataset.i18n;
        else whatsappLabel.dataset.i18n = "wa.tip";
        whatsappLabel.textContent = compact ? "WhatsApp" : t("wa.tip");
      }
    };
    layoutMenu();
    mqMobile.addEventListener("change", layoutMenu);
    menu.dataset.i18nAria = "aria.menu";
    menu.querySelector(".menu-links").dataset.i18nAria = "aria.menu";
    menuTriggers.forEach((el) => {
      el.setAttribute("aria-controls", menu.id);
      el.setAttribute("aria-haspopup", "dialog");
      el.setAttribute("aria-expanded", "false");
    });
  }

  const stack = [];
  const inertForMenu = new Set();
  const focusables = (el) => $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]', el)
    .filter((x) => x.tabIndex >= 0 && !x.closest("[inert]") && x.getClientRects().length);
  function sync() {
    document.documentElement.classList.toggle("lock", stack.length > 0);
    const menuOpen = !!menu && stack.some(({ el }) => el === menu);
    const menuOnTop = menuOpen && stack.at(-1)?.el === menu;
    const revealHeader = menuOnTop && mobileMenuHeader();
    hdr.classList.toggle("menu-open", revealHeader);
    menuTriggers.forEach((el) => {
      el.setAttribute("aria-expanded", String(menuOpen));
      if (el.classList.contains("hdr-menu-toggle")) {
        el.dataset.i18nAria = menuOpen ? "aria.close" : "aria.menu";
        el.setAttribute("aria-label", t(el.dataset.i18nAria));
      }
    });
    for (const el of inertForMenu) el.inert = false;
    inertForMenu.clear();
    if (menuOnTop) {
      for (const el of document.body.children) {
        if (el !== menu && el !== scrim && !(revealHeader && el === hdr) && !el.inert) {
          el.inert = true;
          inertForMenu.add(el);
        }
      }
    }
    away.dialog = stack.length > 0;
    const chatOpen = stack.some(({ el }) => el.id === "chatPanel");
    const hideActionsForLayer = stack.some(({ el }) => el.id !== "chatPanel");
    const actionsRoot = document.querySelector(".site-actions");
    if (actionsRoot) {
      actionsRoot.classList.toggle("is-layer-away", hideActionsForLayer);
      if (hideActionsForLayer) actionsRoot.inert = true;
      else if (typeof scheduleWhatsApp === "function") scheduleWhatsApp();
    }
    const chatBtn = document.querySelector(".site-chat-toggle");
    if (chatBtn) {
      chatBtn.classList.toggle("is-open", chatOpen);
      chatBtn.setAttribute("aria-expanded", String(chatOpen));
      if (chatOpen) chatBtn.classList.add("has-opened");
    }
    if (scrim) scrim.classList.toggle("is-soft", chatOpen && !mqMobile.matches && stack.length === 1);
    updIsland();
    openSelect?.close();
    dds.forEach((d) => d.hide());
  }
  function openLayer(el, useScrim, restore = document.activeElement) {
    if (stack.some((s) => s.el === el)) return;
    const state = { el, restore, useScrim };
    stack.push(state);
    el.hidden = false;
    el.inert = false;
    if (useScrim) {
      scrim.hidden = false;
      requestAnimationFrame(() => { if (stack.some((layer) => layer.useScrim)) scrim.classList.add("is-on"); });
    }
    requestAnimationFrame(() => requestAnimationFrame(() => { if (stack.includes(state)) el.classList.add("is-on"); }));
    sync();
    if (menu && el === menu) {
      el.querySelector(menu.dataset.menuMode === "drawer" ? ".menu-links" : ".menu-grid").scrollTop = 0;
      const close = mobileMenuHeader() ? hdr.querySelector(".hdr-menu-toggle") : el.querySelector("[data-close]");
      close?.focus({ preventScroll: true });
    } else {
      setTimeout(() => {
        if (stack.at(-1) !== state) return;
        const f = el.querySelector("[data-autofocus]") || focusables(el)[0];
        f?.focus({ preventScroll: true });
      }, 80);
    }
  }
  function closeLayer(el, keepFocus) {
    const i = stack.findIndex((s) => s.el === el); if (i < 0) return;
    const [s] = stack.splice(i, 1);
    if (el.id === "modal") modalState?.challenge?.remove();
    el.inert = true;
    el.classList.remove("is-on");
    setTimeout(() => { if (!stack.some((layer) => layer.el === el)) { el.hidden = true; if (el.id === "modal") el.classList.remove("wide"); } }, 420);
    if (s.useScrim && !stack.some((x) => x.useScrim)) {
      scrim.classList.remove("is-on");
      setTimeout(() => { if (!stack.some((layer) => layer.useScrim)) scrim.hidden = true; }, 380);
    }
    sync();
    if (!keepFocus && s.restore && s.restore.focus && document.contains(s.restore)) s.restore.focus({ preventScroll: true });
  }
  document.addEventListener("keydown", (e) => {
    const top = stack[stack.length - 1];
    if (!top) { if (e.key === "Escape" && mapState.popup) closePopup(); return; }
    if (e.key === "Escape") { e.preventDefault(); closeLayer(top.el); return; }
    if (e.key === "Tab") {
      const headerInScope = top.el === menu && mobileMenuHeader();
      const f = [...(headerInScope ? focusables(hdr) : []), ...focusables(top.el)];
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      const current = f.indexOf(document.activeElement);
      if (current === -1) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
      else if (headerInScope) {
        e.preventDefault();
        f[(current + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      } else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  mqMobile.addEventListener("change", sync);
  scrim.addEventListener("click", () => { const top = stack[stack.length - 1]; if (top) closeLayer(top.el); });
  $("#modal")?.addEventListener("click", (e) => { if (e.target === e.currentTarget) closeLayer(e.currentTarget); });

  /* ---------- search ---------- */
  function renderSearch(q) {
    const box = $("#sResults"), loc = lang === "tr" ? "tr" : "en";
    const query = q.trim().toLocaleLowerCase(loc);
    const has = (s) => String(s).toLocaleLowerCase(loc).includes(query);
    const institutionQuery = hospitalSearch(q.trim());
    let groups;
    if (!query) groups = [{ title: t("s.popular"), items: [["spec", "dental"], ["spec", "hair"], ["spec", "eye"], ["spec", "ivf"], ["event", "london"], ["page", "b2b"]] }];
    else groups = [
      { title: t("s.treat"), items: SPECS.filter((s) => has(s.name.en) || has(s.name.tr)).map((s) => ["spec", s.id]) },
      { title: t("s.hosp"), items: HOSPITALS.filter((h) => [h.name, h.nameEn, h.short, h.city.en, h.city.tr, ...h.specs.flatMap((id) => Object.values(SPEC[id].name))].some((term) => term && hospitalSearch(term).includes(institutionQuery))).map((h) => ["hosp", h.id]) },
      { title: t("s.events"), items: EVENTS.filter((e) => has(CITIES[e.city].name.en) || has(CITIES[e.city].name.tr) || has(L(e.edition)) || has(e.venue) || has(e.year)).slice(0, 10).map((e) => ["event", e.id]) },
      { title: t("s.pages"), items: PAGES.filter((p) => has(t(p.label))).map((p) => ["page", p.id]) }
    ].filter((g) => g.items.length);
    if (!groups.length) { box.innerHTML = `<p class="s-empty">${esc(fill(t("s.none"), { q }))}</p>`; return; }
    const item = ([kind, id]) => {
      if (kind === "spec") return `<button type="button" class="s-item" data-go="#care" data-mode="treatment" data-center="${id}">${svg(id, "ico")}<span>${esc(L(SPEC[id].name))}</span></button>`;
      if (kind === "hosp") return `<button type="button" class="s-item" data-go="#care" data-mode="hospital" data-center="${id}">${svg("building", "ico")}<span>${esc(hospitalName(HOSP[id]))}</span></button>`;
      if (kind === "event") { const e = EV[id]; return `<button type="button" class="s-item" data-go="#events" data-select="${id}">${svg("calendar", "ico")}<span>${esc(cityName(e))} ${e.year}</span></button>`; }
      const p = PAGES.find((x) => x.id === id);
      const attr = p.act.go ? `data-go="${p.act.go}"${p.act.mode ? ` data-mode="${p.act.mode}"` : ""}` : p.act.href ? `data-href="${p.act.href}"` : `data-drawer="${p.act.drawer}"`;
      return `<button type="button" class="s-item" ${attr}>${svg("arrowUR", "ico")}<span>${esc(t(p.label))}</span></button>`;
    };
    box.innerHTML = groups.map((g) => `<div class="s-group"><h3>${esc(g.title)}</h3><div class="s-items">${g.items.map(item).join("")}</div></div>`).join("");
  }
  $("#q")?.addEventListener("input", (e) => { renderSearch(e.target.value); $("#sClear").hidden = !e.target.value; });
  $("#q")?.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); const f = $("#sResults .s-item"); if (f) f.click(); } });
  $("#sClear")?.addEventListener("click", () => { const q = $("#q"); q.value = ""; $("#sClear").hidden = true; renderSearch(""); q.focus(); });

  /* ---------- modal (forms + "view all") ---------- */
  let modalState = null;
  let apiLoad = null;
  function loadSiteApi() {
    if (window.HTE_API) return Promise.resolve(window.HTE_API);
    if (apiLoad) return apiLoad;
    apiLoad = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "/assets/js/api-config.js";
      const fail = () => {
        apiLoad = null;
        script.remove();
        reject(new Error("API configuration unavailable"));
      };
      script.onload = () => window.HTE_API ? resolve(window.HTE_API) : fail();
      script.onerror = fail;
      document.head.appendChild(script);
    });
    return apiLoad;
  }
  const countryField = (req = true) => `<label class="field"><span>${esc(t(req ? "f.country" : "f.countryOpt"))}</span><select name="country"${req ? " required" : ""}><option value="">${esc(t("f.chooseCountry"))}</option>${COUNTRIES.map((c) => `<option>${esc(c)}</option>`).join("")}</select><small></small></label>`;
  const field = (name, label, type = "text", { req = true, ac = "", max } = {}) => `<label class="field"><span>${esc(label)}</span><input name="${name}" type="${type}"${req ? " required" : ""}${ac ? ` autocomplete="${ac}"` : ""}${max ? ` maxlength="${max}"` : ""}><small></small></label>`;
  const pickBtn = (kind, id, label, on) => `<button type="button" data-pick="${kind}" data-id="${id}" aria-pressed="${on}">${svg(on ? "check" : "plus")}<span>${esc(label)}</span></button>`;
  function openModal(kind, preset = {}) {
    if (kind === "ticket") {
      location.href = preset.type === "pro" || preset.type === "professional" ? "/free-pass?type=professional" : "/free-pass";
      return;
    }
    modalState?.challenge?.remove();
    modalState = { kind, preset, done: false };
    renderModal();
    const m = $("#modal"); m.classList.remove("wide");
    if (!stack.some((s) => s.el === m)) openLayer(m, true);
    else setTimeout(() => { const f = focusables(m)[0]; if (f) f.focus({ preventScroll: true }); }, 30);
    $("#mBody").scrollTop = 0;
  }
  function renderModal(preserveFields = false) {
    const state = modalState;
    const { kind, preset } = state;
    const body = $("#mBody");
    const previousForm = body.querySelector("form");
    const saved = preserveFields && previousForm ? new FormData(previousForm) : null;
    state.challenge?.remove();
    state.challenge = null;
    if (kind === "all") {
      const list = preset.list || (care.mode === "treatment" ? "spec" : "hosp");
      $("#mEyebrow").textContent = t("care.eyebrow");
      if (list === "spec") {
        const hh = preset.hosp && HOSP[preset.hosp], ids = hh ? hh.specs : SPECS.map((s) => s.id);
        $("#mTitle").textContent = hh ? fill(t(ids.length === 1 ? "care.treats1" : "care.treats"), { name: hospitalShort(hh), n: ids.length }) : t("care.allT");
        body.innerHTML = `<div class="all-grid">${ids.map((id) => ttHTML(id)).join("")}</div>`;
      }
      else {
        const sp = preset.spec && preset.spec !== "all" ? preset.spec : null, hs = sp ? hospitalsFor(sp) : HOSPITALS;
        $("#mTitle").textContent = sp ? fill(t(hs.length === 1 ? "care.offer1" : "care.offer"), { n: hs.length, x: L(SPEC[sp].name) }) : t("care.allH");
        body.innerHTML = `<div class="all-grid h">${hs.map(hcHTML).join("")}</div>`;
      }
      return;
    }
    if (kind === "b2b") {
      // the B2B page of the current site uses the same contact form; the category tells hospitals from agencies
      const cat = preset.cat || (preset.role === "fac" ? "catAgency" : (preset.hospitals && preset.hospitals.length ? "catAgency" : "catHosp"));
      $("#mEyebrow").textContent = t("m.b2b.eyebrow"); $("#mTitle").textContent = t(cat === "catHosp" || cat === "catClinic" ? "m.b2b.title" : "m.b2b.titleA");
      const picked = (preset.hospitals || []).map((id) => HOSP[id] && hospitalShort(HOSP[id])).filter(Boolean);
      body.innerHTML = contactForm("b2b", cat, picked.length ? fill(t("f.selected"), { x: picked.join(", ") }) : "", t("f.submitB"));
    } else {
      $("#mEyebrow").textContent = t("m.ex.eyebrow"); $("#mTitle").textContent = t("m.ex.title");
      body.innerHTML = contactForm("exhibit", "catHosp", "", t("f.submitE"));
    }
    const form = body.querySelector("form");
    if (saved) {
      for (const [name, value] of saved) {
        const input = form.elements.namedItem(name);
        if (input.type === "checkbox") input.checked = true;
        else input.value = value;
      }
    }
    void loadSiteApi().then((api) => {
      if (state !== modalState || !form.isConnected || !stack.some((layer) => layer.el.id === "modal")) return;
      state.idempotencyKey ||= api.newIdempotencyKey();
      const status = form.querySelector("[role=status]");
      state.challenge = api.mountTurnstile(form.querySelector("[data-contact-challenge]"), {
        action: "contact",
        language: lang,
        size: innerWidth < 420 ? "compact" : "normal",
        onToken: () => { status.textContent = ""; },
        onExpired: () => { status.textContent = t("f.contactVerify"); },
        onError: () => { status.textContent = t("f.contactRetry"); },
      });
    }).catch(() => {
      if (form.isConnected) form.querySelector("[role=status]").textContent = t("f.contactRetry");
    });
  }
  function contactForm(kind, cat, note, submit) {
    const cats = ["catHosp", "catClinic", "catAgency", "catWell", "catOther"].map((k) => `<option value="${k}"${k === cat ? " selected" : ""}>${esc(t("f." + k))}</option>`).join("");
    return `<form class="form" novalidate data-form="${kind}">
        ${note ? `<p class="d-note">${esc(note)}</p>` : ""}
        <div class="f-row">${field("name", t("f.name"), "text", { ac: "name", max: 200 })}${field("email", t("f.workEmail"), "email", { ac: "email", max: 254 })}</div>
        <div class="f-row">${field("org", t("f.company"), "text", { req: false, ac: "organization", max: 140 })}<label class="field"><span>${esc(t("f.category"))}</span><select name="category">${cats}</select></label></div>
        <div class="f-row">${field("website", t("f.website"), "url", { req: false, ac: "url", max: 240 })}${field("phone", t("f.contactPhone"), "tel", { ac: "tel", max: 30 })}</div>
        ${countryField(false)}
        <label class="consent"><input type="checkbox" name="consent" required><span>${esc(t("f.privacy"))}</span></label>
        <div data-contact-challenge></div>
        <div class="f-foot"><span role="status"></span><button class="btn btn-cta" type="submit"><span>${esc(submit)}</span>${ARROW()}</button></div>
      </form>`;
  }
  $("#mBody")?.addEventListener("change", (e) => {
    const fl = e.target.closest(".field, .consent"); if (fl && fl.classList.contains("err")) validateOne(e.target);
  });
  $("#mBody")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pick]");
    if (b) { const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", String(on)); b.querySelector("svg").outerHTML = svg(on ? "check" : "plus"); return; }
    if (modalState && modalState.kind === "all") {
      const tt = e.target.closest("[data-tt]"), hc = e.target.closest("[data-hc]");
      if (tt || hc) { closeLayer($("#modal"), true); setCareMode(tt ? "treatment" : "hospital", tt ? tt.dataset.tt : hc.dataset.hc); }
    }
  });
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  function validateOne(inp) {
    const wrap = inp.closest(".field, .consent"); if (!wrap) return true;
    let msg = "";
    if (inp.type === "checkbox") { if (inp.required && !inp.checked) msg = t("f.consentErr"); }
    else if (inp.required && !inp.value.trim()) msg = t("f.req");
    else if (inp.type === "email" && inp.value.trim() && !emailOk(inp.value.trim())) msg = t("f.emailErr");
    else if (inp.type === "tel" && (!/^\+?[0-9()][0-9\s().-]{4,29}$/.test(inp.value.trim())
      || inp.value.replace(/\D/g, "").length < 7)) msg = t("f.contactPhoneError");
    wrap.classList.toggle("err", !!msg);
    let small = wrap.querySelector("small");
    if (!small && msg) { small = document.createElement("small"); wrap.appendChild(small); }
    if (small) small.textContent = msg;
    inp.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }
  $("#mBody")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    const state = modalState;
    if (!form.dataset.form || state.sending) return;
    const inputs = $$("input, select, textarea", form).filter((i) => !i.closest("[hidden]"));
    let firstBad = null;
    inputs.forEach((i) => { if (!validateOne(i) && !firstBad) firstBad = i; });
    if (firstBad) { firstBad.focus(); return; }
    const status = form.querySelector("[role=status]");
    const api = window.HTE_API;
    const token = state.challenge?.getToken();
    if (!api || !token) {
      status.textContent = t(state.challenge?.configured ? "f.contactVerify" : "f.contactRetry");
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    const labels = { category: "category", website: "website", country: "country" };
    const lines = Object.entries(labels).filter(([key]) => data[key]?.trim()).map(([key, label]) => {
      const value = key === "category" ? t("f." + data[key]) : data[key].trim();
      return `${t("f." + label)}: ${value}`;
    });
    const selected = $(".d-note", form);
    if (selected) lines.push(selected.textContent);
    const presetEvent = api.eventSlugs[state.preset.event];
    const payload = {
      kind: api.contactKinds[form.dataset.form], name: data.name.trim(), email: data.email.trim(),
      phone: data.phone.trim(), message: lines.join("\n").slice(0, 5000), locale: lang,
      ...(data.org.trim() ? { company: data.org.trim() } : {}),
      ...(presetEvent ? { event_slug: presetEvent } : {}),
      turnstile_token: token, idempotency_key: state.idempotencyKey,
    };
    const button = form.querySelector('[type="submit"]');
    const label = button.querySelector("span");
    const original = label.textContent;
    state.sending = true;
    button.disabled = true;
    label.textContent = t("f.sending");
    const response = await api.postJson("/v1/contact", payload);
    state.sending = false;
    if (state !== modalState || !stack.some((layer) => layer.el.id === "modal")) return;
    if (response.status !== 202 || !response.data?.ok) {
      button.disabled = false;
      label.textContent = original;
      status.textContent = t(response.status === 403 ? "f.contactVerify" : "f.contactRetry");
      if (response.status === 409) state.idempotencyKey = api.newIdempotencyKey();
      state.challenge?.reset();
      return;
    }
    state.challenge?.remove();
    state.done = true;
    $("#mBody").innerHTML = `<div class="done"><h3 tabindex="-1" id="doneTitle">${esc(t("f.contactReceived"))}</h3><p>${esc(t("f.contactReply"))}</p><button class="btn btn-sec" type="button" data-close>${esc(t("done.close"))}</button></div>`;
    $("#doneTitle").focus();
  });

  /* ---------- drawer ---------- */
  let drawerState = null;
  function openDrawer(kind, payload = {}) {
    drawerState = { kind, payload };
    renderDrawer();
    const d = $("#drawer"); d.scrollTop = 0;
    if (!stack.some((s) => s.el === d)) openLayer(d, true);
    else setTimeout(() => { const f = focusables(d)[0]; if (f) f.focus({ preventScroll: true }); }, 30);
  }
  const progHTML = () => `<div class="d-sec"><h3>${esc(t("ev.programme"))}</h3><div class="prog">${PROGRAMME.map((d) => `<div class="prog-day"><h4>${esc(L(d.day))}</h4>${d.items.map((i) => `<div class="prog-item"><b>${i.time}</b><div>${esc(L(i.t))}${i.s ? `<small>${esc(L(i.s))}</small>` : ""}</div></div>`).join("")}</div>`).join("")}</div></div>`;
  function renderDrawer() {
    const { kind, payload } = drawerState;
    const d = $("#drawer"), body = $("#dBody");
    let plain = false, html = "";
    if (kind === "event") {
      const e = EV[payload.id] || EV.london;
      plain = !e.img;
      html = `${e.img ? `<div class="d-media${e.up ? "" : " past"}"><img src="${e.img}" alt="${esc(L(e.alt))}"></div>` : ""}
        <div class="d-pad">
          <span class="status ${e.up ? "up" : "past"}">${esc(t(e.up ? "pop.up" : "pop.past"))}</span>
          <div><p class="eyebrow">${esc(L(e.edition))}</p><h2 id="dTitle">${esc(cityName(e))} ${e.year}</h2></div>
          <div class="d-meta"><p>${svg("calendar", "ico")}<span>${esc(L(e.dates))}</span></p><p>${svg("clock", "ico")}<span>${esc(e.hours)}</span></p><p>${svg("pin", "ico")}<span>${esc(e.venue)}<br>${esc(e.addr)}</span></p></div>
          ${e.up ? `<div class="tags"><span class="tag free">${esc(t("ev.free"))}</span><span class="tag">${esc(t("ev.twoDays"))}</span>${e.b2b ? `<span class="tag t-b2b">${esc(t("ev.b2b"))}</span>` : ""}</div>` : `<p class="d-note">${esc(t("ev.passed"))}</p>`}
          ${e.id === "london" ? progHTML() : ""}
          <div class="d-actions">${e.up
          ? `<button class="btn btn-cta" type="button" data-href="${e.id === "dus" ? "/event?id=dus" : "/free-pass"}"><span>${esc(t(e.id === "dus" ? "ev.details" : "ev.pass"))}</span>${ARROW()}</button><button class="btn btn-sec" type="button" data-ics="${e.id}">${svg("calPlus", "ico")}<span>${esc(t("ev.cal"))}</span></button>`
          : `<button class="btn btn-cta" type="button" data-drawer="event" data-id="london"><span>${esc(t("ev.next"))}</span>${ARROW()}</button>`}</div>
          ${e.note ? `<p class="demo-note">${esc(fill(t("pop.photo"), { x: L(e.note) }))}</p>` : ""}
        </div>`;
    } else if (kind === "hospital") {
      const h = HOSP[payload.id] || HOSPITALS[0];
      html = `<div class="d-media">${hospitalMedia(h, hospitalName(h))}</div>
        <div class="d-pad">
          <div><p class="eyebrow">${esc(t("care.eyebrow"))}</p><h2 id="dTitle">${esc(hospitalName(h))}</h2></div>
          <div class="d-meta"><p>${svg("pin", "ico")}<span>${esc(L(h.city))}</span></p></div>
          <div class="d-sec"><h3>${esc(t("d.about"))}</h3><p>${esc(L(h.about))}</p></div>
          <div class="d-sec"><h3>${esc(t("d.specs"))}</h3><div class="tags">${h.specs.map((id) => `<span class="tag">${esc(L(SPEC[id].name))}</span>`).join("")}</div></div>
          <div class="d-actions"><button class="btn btn-cta" type="button" data-href="/free-pass"><span>${esc(t("ev.pass"))}</span>${ARROW()}</button></div>
          ${h.credit ? `<p class="demo-note">${esc(L(h.credit))}</p>` : ""}
        </div>`;
    } else if (kind === "programme") {
      plain = true;
      html = `<div class="d-pad">
          <div><p class="eyebrow">${esc(L(EV.london.edition))}</p><h2 id="dTitle">${esc(t("d.prog"))}</h2></div>
          <div class="d-meta"><p>${svg("pin", "ico")}<span>${esc(EV.london.venue)}<br>${esc(EV.london.addr)}</span></p></div>
          ${progHTML()}
          <div class="d-actions"><button class="btn btn-cta" type="button" data-href="/free-pass"><span>${esc(t("ev.pass"))}</span>${ARROW()}</button><button class="btn btn-sec" type="button" data-modal="b2b"><span>${esc(t("d.applyB2B"))}</span></button><button class="btn btn-sec" type="button" data-ics="london">${svg("calPlus", "ico")}<span>${esc(t("ev.cal"))}</span></button></div>
        </div>`;
    } else if (kind === "matches") {
      plain = true;
      const spec = payload.spec || "all";
      const list = spec === "all" ? HOSPITALS : hospitalsFor(spec);
      const sname = spec === "all" ? "" : L(SPEC[spec].name);
      html = `<div class="d-pad">
          <div><p class="eyebrow">B2B</p><h2 id="dTitle">${esc(t("d.matches"))}</h2></div>
          <p class="lead" style="font-size:15px">${esc(list.length ? fill(t(spec === "all" ? "d.matchesAll" : "d.matchesSub"), { n: list.length, spec: sname }) : fill(t("d.noMatch"), { spec: sname }))}</p>
          <div class="mini">${list.map((h) => `<label class="mini-h">${hospitalMedia(h)}<div><b>${esc(hospitalShort(h))}</b><span>${esc(L(h.city))} · ${esc(h.specs.slice(0, 2).map((id) => L(SPEC[id].name)).join(", "))}</span></div><input type="checkbox" name="m" value="${h.id}" checked aria-label="${esc(hospitalName(h))}"></label>`).join("")}</div>
          <p class="d-note">${esc(t("d.matchNote"))}</p>
          <div class="d-actions"><button class="btn btn-cta" type="button" id="reqBtn" data-modal="b2b" data-from="matches"><span>${esc(fill(t("d.request"), { n: list.length }))}</span>${ARROW()}</button></div>
        </div>`;
    } else if (kind === "guide") {
      const g = GUIDES.find((x) => x.id === payload.id) || GUIDES[0];
      html = `<div class="d-media"><img src="${g.img}" alt=""></div>
        <div class="d-pad">
          <div><p class="eyebrow">${esc(t("g.kind"))} · ${esc(fmtDate(g.date))}</p><h2 id="dTitle">${esc(L(g.t))}</h2></div>
          <div class="d-article">${L(g.p).map((p) => `<p>${esc(p)}</p>`).join("")}</div>
          <p class="d-note">${esc(t("g.more"))}</p>
          <div class="d-actions"><button class="btn btn-cta" type="button" data-href="/free-pass"><span>${esc(t("ev.pass"))}</span>${ARROW()}</button></div>
        </div>`;
    }
    d.classList.toggle("plain", plain);
    body.innerHTML = html;
  }
  $("#dBody")?.addEventListener("change", (e) => {
    if (e.target.name !== "m") return;
    $("#reqBtn span").textContent = fill(t("d.request"), { n: $$('input[name="m"]:checked', $("#dBody")).length });
  });

  /* =============================== delegated actions =============================== */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-href],[data-go],[data-modal],[data-drawer],[data-overlay],[data-close],[data-lang],[data-ics],[data-mapfilter],[data-ev],[data-popclose],[data-careall],[data-copy]");
    if (el?.dataset.href) {
      if (menu?.contains(el)) closeLayer(menu);
      location.href = el.dataset.href;
      return;
    }
    if (!el) return;
    if (el.tagName === "A") e.preventDefault();
    if (el.hasAttribute("data-close")) { const layer = el.closest(".overlay, .modal, .drawer"); if (layer) closeLayer(layer); return; }
    if (el.hasAttribute("data-popclose")) { closePopup(); return; }
    if (el.hasAttribute("data-careall")) { openAll({ list: el.dataset.careall === "spec" ? "spec" : "hosp", spec: el.dataset.spec, hosp: el.dataset.hosp }); return; }
    if (el.dataset.copy) { copyText(el.dataset.copy); return; }
    if (el.dataset.lang) {
      setLang(el.dataset.lang);
      if (!el.closest("#menu, .hdr-menu-lang")) toast(t("toast.lang"));
      return;
    }
    if (el.dataset.ev) { selectEvent(el.dataset.ev, { scrollList: !el.closest(".ev-list") }); return; }
    if (el.dataset.mapfilter && !el.dataset.go) { setMapFilter(el.dataset.mapfilter); return; }
    if (el.dataset.overlay) {
      const ov = $("#" + el.dataset.overlay);
      if (!ov) return;
      if ((ov === menu || ov.id === "chatPanel" || ov.id === "socialPanel") && stack.at(-1)?.el === ov) { closeLayer(ov); return; }
      openLayer(ov, ov.classList.contains("action-panel") || (ov === menu && menu.dataset.menuMode === "drawer"), el);
      if (el.dataset.overlay === "search") { $("#q").value = ""; $("#sClear").hidden = true; renderSearch(""); }
      if (el.dataset.overlay === "chatPanel") {
        requestAnimationFrame(() => {
          const th = document.querySelector("#chatThread");
          if (th) th.scrollTop = th.scrollHeight;
        });
        if (!mqMobile.matches) setTimeout(() => document.querySelector("#chatInput")?.focus({ preventScroll: true }), 120);
      }
      return;
    }
    const layer = el.closest(".overlay, .drawer");
    const run = () => {
      if (el.dataset.go) {
        if (el.dataset.mode) setCareModeQuiet(el.dataset.mode, el.dataset.center);
        if (el.dataset.mapfilter) setMapFilter(el.dataset.mapfilter);
        goTo(el.dataset.go);
        if (el.dataset.select) setTimeout(() => selectEvent(el.dataset.select), reduce ? 50 : 700);
      } else if (el.dataset.ics) downloadICS(el.dataset.ics, el.dataset.visitDay);
      else if (el.dataset.drawer) openDrawer(el.dataset.drawer, { id: el.dataset.id });
      else if (el.dataset.modal) {
        const preset = { type: el.dataset.type, event: el.dataset.event, cat: el.dataset.cat, hospitals: el.dataset.hosp ? [el.dataset.hosp] : [] };
        if (el.dataset.from === "matches" && drawerState) { preset.hospitals = $$('input[name="m"]:checked', $("#dBody")).map((i) => i.value); preset.spec = drawerState.payload.spec; preset.role = isl.role; }
        openModal(el.dataset.modal, preset);
      }
    };
    if (layer && !(el.dataset.drawer && layer.id === "drawer") && !el.dataset.ics) { closeLayer(layer, layer !== menu); setTimeout(run, layer.classList.contains("overlay") ? 280 : 160); }
    else run();
  });
  function setCareModeQuiet(mode, centerId) {
    if (centerId) { setCareMode(mode, centerId); return; }
    if (mode !== care.mode) { care.mode = mode; buildCarousel(); }
  }

  /* =============================== exhibitor quotes (card stack) =============================== */
  // Front card + a smaller, desaturated card peeking from behind; a click on it slides it to the front.
  // While nobody has touched it, the stack advances by itself; each card stays as long as its quote takes to read.
  // The first manual change (card or dot) shows the visitor knows how it works, so auto-advance stops for good.
  const vs = { i: 0, auto: true, timer: null, visible: false, hover: false };
  const voDwell = (i) => { const w = L(VOICES[i].quote).split(/\s+/).length; return Math.round(Math.min(9000, Math.max(3600, 1600 + w * 330))); };
  function renderVoices() {
    const n = VOICES.length;
    $("#voStack").innerHTML = VOICES.map((v, i) => `<figure class="vq" data-vq="${i}">
        <img src="${v.img}" alt="" draggable="false">
        <figcaption><blockquote>“${esc(L(v.quote))}”</blockquote><cite>${esc(L(v.name))}</cite></figcaption>
        <button type="button" class="vq-hit" data-vonext tabindex="-1"></button>
      </figure>`).join("");
    $("#voDots").innerHTML = VOICES.map((v, i) => `<button type="button" data-vodot="${i}" aria-label="${esc(fill(t("vo.dot"), { i: i + 1, n, x: L(v.name) }))}"></button>`).join("");
    placeVoices(); voSchedule();
  }
  function placeVoices() {
    const n = VOICES.length;
    $$(".vq", $("#voStack")).forEach((el) => {
      const i = +el.dataset.vq, p = (i - vs.i + n) % n;
      const pos = p === 0 ? "front" : p === 1 ? "next" : p === n - 1 ? "prev" : "back";
      el.dataset.pos = pos;
      if (pos === "front") el.removeAttribute("aria-hidden"); else el.setAttribute("aria-hidden", "true");
      const hit = $(".vq-hit", el);
      hit.tabIndex = pos === "next" ? 0 : -1;
      if (pos === "next") { hit.removeAttribute("aria-hidden"); el.removeAttribute("aria-hidden"); $("figcaption", el).setAttribute("aria-hidden", "true"); }
      else $("figcaption", el).removeAttribute("aria-hidden");
      hit.setAttribute("aria-label", fill(t("vo.next"), { x: L(VOICES[i].name) }));
    });
    $$("#voDots [data-vodot]").forEach((b) => b.setAttribute("aria-current", String(+b.dataset.vodot === vs.i)));
  }
  function voSchedule() {
    clearTimeout(vs.timer); vs.timer = null;
    const area = $(".vo-area"); area.classList.remove("is-timing");
    if (!vs.auto || !vs.visible || vs.hover || document.hidden) return;
    const d = voDwell(vs.i);
    area.style.setProperty("--dwell", d + "ms");
    void area.offsetWidth; area.classList.add("is-timing");                 // restarts the progress fill on the active dot
    vs.timer = setTimeout(() => goVo(vs.i + 1, false), d);
  }
  function goVo(i, user) {
    vs.i = ((i % VOICES.length) + VOICES.length) % VOICES.length; placeVoices();
    if (user) { vs.auto = false; const v = VOICES[vs.i]; $("#voLive").textContent = `“${L(v.quote)}” ${L(v.name)}`; }
    voSchedule();
  }
  $("#voStack")?.addEventListener("click", (e) => { if (e.target.closest("[data-vonext]")) goVo(vs.i + 1, true); });
  $("#voDots")?.addEventListener("click", (e) => { const b = e.target.closest("[data-vodot]"); if (b) goVo(+b.dataset.vodot, true); });
  $(".vo-area")?.addEventListener("pointerenter", () => { vs.hover = true; voSchedule(); });
  $(".vo-area")?.addEventListener("pointerleave", () => { vs.hover = false; voSchedule(); });
  $(".vo-area")?.addEventListener("focusin", () => { vs.hover = true; voSchedule(); });
  $(".vo-area")?.addEventListener("focusout", () => { vs.hover = false; voSchedule(); });
  document.addEventListener("visibilitychange", voSchedule);
  let voX = null;
  $("#voStack")?.addEventListener("touchstart", (e) => { voX = e.touches[0].clientX; if (vs.auto) { vs.auto = false; voSchedule(); } }, { passive: true });
  $("#voStack")?.addEventListener("touchend", (e) => {
    if (voX == null) return; const dx = e.changedTouches[0].clientX - voX; voX = null;
    if (Math.abs(dx) > 40) goVo(vs.i + (dx < 0 ? 1 : -1), true);
  }, { passive: true });

  /* =============================== FAQ + guides =============================== */
  let faqOpen = 0;
  function renderFaq() {
    $("#faqList").innerHTML = FAQ.map((f, i) => `<div class="acc-item${i === faqOpen ? " is-open" : ""}">
        <h3><button type="button" class="acc-q" id="fq${i}" data-faq="${i}" aria-expanded="${i === faqOpen}" aria-controls="fa${i}"><span>${esc(L(f.q))}</span><span class="pm" aria-hidden="true">${svg(i === faqOpen ? "minus" : "plus")}</span></button></h3>
        <div class="acc-a" id="fa${i}" role="region" aria-labelledby="fq${i}"><div><p>${esc(L(f.a))}</p></div></div></div>`).join("");
  }
  $("#faqList")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-faq]"); if (!b) return;
    const i = +b.dataset.faq; faqOpen = faqOpen === i ? -1 : i;
    $$(".acc-item", $("#faqList")).forEach((it, k) => {
      const on = k === faqOpen, q = $(".acc-q", it);
      it.classList.toggle("is-open", on); q.setAttribute("aria-expanded", String(on)); $(".pm", q).innerHTML = svg(on ? "minus" : "plus");
    });
  });
  const fmtDate = (iso) => new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso + "T00:00:00Z"));
  function renderGuides() {
    $("#guideList").innerHTML = GUIDES.map((g) => `<button type="button" class="g-card" data-drawer="guide" data-id="${g.id}">
        <span class="g-media"><img src="${g.img}" alt="" loading="lazy"></span>
        <span class="g-txt"><span class="g-meta">${esc(t("g.topic"))}</span><b>${esc(L(g.t))}</b></span></button>`).join("");
  }

  /* ---------- newsletter ---------- */
  function initNewsletter() {
    const form = document.querySelector("#nlForm");
    if (!form) return;
    const email = form.querySelector("#nlEmail"), status = form.querySelector("#nlMsg");
    const button = form.querySelector('button[type="submit"]');
    if (!email || !status || !button) return;
    email.maxLength = 254;
    const note = document.createElement("p");
    note.className = "nl-note";
    note.innerHTML = '<span data-i18n="nl.note"></span> <a href="/privacy" data-i18n="nl.privacy"></a>';
    form.insertBefore(note, status);
    const slot = document.createElement("div");
    slot.className = "nl-challenge";
    slot.hidden = true;
    form.insertBefore(slot, status);

    let challenge, key, pendingEmail, sending = false, loading = false;
    function showStatus(dictKey, state = "") {
      status.dataset.state = state;
      if (!dictKey) {
        delete status.dataset.i18n;
        status.textContent = "";
        return;
      }
      status.dataset.i18n = dictKey;
      status.textContent = t(dictKey);
    }

    async function send(api, address, token) {
      if (sending || address !== pendingEmail || address !== email.value.trim()) return;
      pendingEmail = null;
      sending = true;
      button.disabled = true;
      showStatus("f.sending");
      key ||= api.newIdempotencyKey();
      const result = await api.postJson("/v1/contact", {
        kind: "newsletter", email: address, locale: lang, turnstile_token: token, idempotency_key: key,
      });
      sending = false;
      button.disabled = false;
      if (result.status === 202 && result.data?.ok) {
        if (email.value.trim() === address) email.value = "";
        key = null;
        challenge?.remove();
        challenge = null;
        slot.hidden = true;
        showStatus("nl.sent", "success");
        return;
      }
      if (result.status === 409) key = null;
      showStatus(result.status === 403 ? "nl.verify" : "nl.retry", "error");
      challenge?.reset();
    }

    email.addEventListener("input", () => {
      pendingEmail = null;
      if (!sending) showStatus(null);
    });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (sending || loading) return;
      const address = email.value.trim();
      if (!emailOk(address)) {
        showStatus("nl.err", "error");
        email.focus();
        return;
      }
      pendingEmail = address;
      loading = true;
      let api;
      try { api = await loadSiteApi(); }
      catch {
        showStatus("nl.retry", "error");
        return;
      } finally { loading = false; }
      if (pendingEmail !== address) return;
      const token = challenge?.getToken();
      if (token) return send(api, address, token);
      showStatus("nl.verify");
      if (challenge) return;
      slot.hidden = false;
      challenge = api.mountTurnstile(slot, {
        action: "contact", language: lang, size: innerWidth < 420 ? "compact" : "normal",
        onToken: (value) => { if (pendingEmail) void send(api, pendingEmail, value); },
        onExpired: () => { showStatus("nl.verify"); },
        onError: () => {
          pendingEmail = null;
          showStatus("nl.retry", "error");
          queueMicrotask(() => {
            challenge?.remove();
            challenge = null;
            slot.hidden = true;
          });
        },
      });
      if (!challenge.configured) {
        challenge.remove();
        challenge = null;
        slot.hidden = true;
        showStatus("nl.retry", "error");
      }
    });
  }
  initNewsletter();

  /* =============================== language =============================== */
  function renderAll() {
    renderEvList(); renderMarkers(); buildCarousel(); renderIsland(); renderStats(false);
    renderExList(); renderVoices(); renderFaq(); renderGuides();
    if (mapState.map && mapState.map.isStyleLoaded()) recolor(mapState.map);
    if (mapState.popup && mapState.sel) mapState.popup.setHTML(popHTML(EV[mapState.sel]));
  }
  const WA_NUMBER = "447426975794";
  function setWa() { $$("[data-wa]").forEach((a) => { a.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t("wa.msg"))}`; }); }
  function setSocialLinks() {
    const isTr = lang === "tr";
    const urls = {
      youtube: "https://www.youtube.com/@ALZHealthTourismExpos",
      linkedin: "https://www.linkedin.com/in/health-tourism-expos/?locale=tr",
      instagram: isTr ? "https://www.instagram.com/health_tourism_expos/" : "https://www.instagram.com/healthtourismexpos/"
    };
    const igHandle = isTr ? "@health_tourism_expos" : "@healthtourismexpos";
    $$("[data-social]").forEach((a) => {
      const k = a.dataset.social;
      if (urls[k]) a.href = urls[k];
      if (k === "instagram") {
        const sm = a.querySelector(".social-row-txt small");
        if (sm) sm.textContent = igHandle;
      }
    });
  }
  function setLang(l) {
    lang = l === "tr" ? "tr" : "en";
    document.documentElement.lang = lang;
    const title = translation(document.body.dataset.title || "doc.title");
    if (title !== undefined) document.title = title;
    // Page scripts register their dictionaries after the shared app starts.
    $$("[data-i18n]").forEach((el) => {
      const value = translation(el.dataset.i18n);
      if (value !== undefined) el.textContent = value;
    });
    for (const [binding, attr] of [["data-i18n-aria", "aria-label"], ["data-i18n-ph", "placeholder"], ["data-i18n-alt", "alt"]]) {
      $$(`[${binding}]`).forEach((el) => {
        const value = translation(el.getAttribute(binding));
        if (value !== undefined) el.setAttribute(attr, value);
      });
    }
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    setWa();
    setSocialLinks();
    renderAll();
    { const fb = $("#mapFallback"); if (fb && !fb.hidden) fb.textContent = t("ev.mapFail"); }
    if (stack.some((s) => s.el.id === "modal") && modalState && !modalState.done && !modalState.sending) renderModal(true);
    if (stack.some((s) => s.el.id === "drawer") && drawerState) renderDrawer();
    if (stack.some((s) => s.el.id === "search")) renderSearch($("#q").value);
    vt.setAttribute("aria-label", t(vid.paused ? "aria.play" : "aria.pause"));
    try { localStorage.setItem("hte-lang", lang); } catch (err) { /* file:// may block storage */ }
    langHooks.forEach((fn) => { try { fn(lang); } catch (err) { console.error(err); } });
  }
  const langHooks = [];

  /* ---------- hero expo dropdown ---------- */
  const heroExpoToggle = $("#heroExpoToggle");
  const heroExpoList = $("#heroExpoList");
  if (heroExpoList) {
    const expos = EVENTS.filter((event) => event.year === 2027).sort((a, b) => a.iso.localeCompare(b.iso));
    langHooks.push(() => {
      heroExpoList.innerHTML = expos.map((event) => `<li><a href="/event?id=${encodeURIComponent(event.id)}">
        <b>${esc(cityName(event))}</b><small>${esc(L(event.short || event.dates))}</small>
      </a></li>`).join("");
    });
    heroExpoList.addEventListener("beforetoggle", (event) => {
      const opening = event.newState === "open";
      heroExpoToggle.setAttribute("aria-expanded", String(opening));
      if (!opening) return;
      const edge = 12, gap = 6;
      const { left, top, bottom, width } = heroExpoToggle.getBoundingClientRect();
      const below = innerHeight - bottom - gap - edge;
      const above = top - gap - Math.max(edge, hdr.getBoundingClientRect().bottom);
      const rise = below < 112 && above > below;
      const viewportWidth = document.documentElement.clientWidth;
      const menuWidth = Math.min(Math.max(width, 224), viewportWidth - 2 * edge);
      heroExpoList.style.inlineSize = `${menuWidth}px`;
      heroExpoList.style.left = `${Math.max(edge, Math.min(left + width - menuWidth, viewportWidth - menuWidth - edge))}px`;
      heroExpoList.style.top = rise ? "auto" : `${bottom + gap}px`;
      heroExpoList.style.bottom = rise ? `${innerHeight - top + gap}px` : "auto";
      heroExpoList.style.maxBlockSize = `${Math.max(0, rise ? above : below)}px`;
    });
    const closeHeroExpos = () => { if (heroExpoList.matches(":popover-open")) heroExpoList.hidePopover(); };
    addEventListener("resize", closeHeroExpos);
    addEventListener("scroll", closeHeroExpos, { passive: true });
  }

  const syncTabs = () => $$('[role="tablist"]').forEach((tl) => {
    const tabs = $$('[role="tab"]', tl); const sel = tabs.find((b) => b.getAttribute("aria-selected") === "true") || tabs[0];
    tabs.forEach((b) => { b.tabIndex = b === sel ? 0 : -1; });
  });
  document.addEventListener("click", (e) => { if (e.target.closest('[role="tab"]')) setTimeout(syncTabs, 0); });
  setTimeout(syncTabs, 0);
  $$('[role="tablist"]').forEach((tl) => tl.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const tabs = $$('[role="tab"]', tl), i = tabs.indexOf(document.activeElement); if (i < 0) return;
    e.preventDefault(); const n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length]; n.focus(); n.click();
  }));
  /* =============================== boot =============================== */
  icons();
  let saved = "en";
  try { saved = localStorage.getItem("hte-lang") || "en"; } catch (err) { /* ignore */ }
  try {
    const url = new URL(location.href);
    const qLang = url.searchParams.get("lang");
    if (qLang === "tr" || qLang === "en") {
      saved = qLang;
      url.searchParams.delete("lang");
      history.replaceState(history.state, "", url.pathname + url.search + url.hash);
    }
  } catch (err) { /* ignore */ }
  setLang(saved);
  tick(); setInterval(tick, 1000);
  const startVid = () => {
    // phones on a data saver or a slow connection keep the poster (the film's first frame) and never download the film
    const cn = navigator.connection;
    if (mqMobile.matches && cn && (cn.saveData || /(^|-)2g$|^3g$/.test(cn.effectiveType || ""))) return;
    setVid(true);
  };
  // the hero film always plays (muted, looping); it starts right after the first paint, the pause button stays available
  if (document.readyState === "complete") setTimeout(startVid, 100); else addEventListener("load", () => setTimeout(startVid, 100), { once: true });

  const LIGHT = [$("#care"), $("#voices"), $("#tickets"), $("#faq")];
  const floatingWhatsApp = $(".wa-fab");
  const siteActions = $(".site-actions");

  /* =============================== Expo assistant =============================== */
  const chatPanel = document.querySelector("#chatPanel");
  const chatThread = document.querySelector("#chatThread");
  const chatQuick = document.querySelector("#chatQuick");
  const chatForm = document.querySelector("#chatForm");
  const chatInput = document.querySelector("#chatInput");
  const chatReset = document.querySelector("#chatReset");
  if (chatPanel && chatThread && chatQuick && chatForm && chatInput) {
    const maxMessageLength = 1000;
    const chatSend = chatForm.querySelector('button[type="submit"]');
    const checkPanel = document.createElement("div");
    checkPanel.className = "chat-check";
    checkPanel.hidden = true;
    chatForm.before(checkPanel);
    chatInput.maxLength = maxMessageLength;
    try { sessionStorage.removeItem("hte_chat_messages_v1"); } catch { /* optional storage */ }

    const copy = {
      en: {
        welcome: "Ask about tickets, the programme, travel or exhibiting at the ALZ expos. Please don’t share personal or medical information here.",
        verify: "Complete the security check to continue.",
        busy: "The expo assistant is busy. Try again later or email contact@healthtourismexpos.com.",
        unavailable: "The expo assistant couldn’t reply. Try again or contact contact@healthtourismexpos.com.",
        typing: "Preparing a reply",
        contact: "Contact the ALZ team",
      },
      tr: {
        welcome: "ALZ fuarlarının biletleri, programı, ulaşımı ve katılım koşulları hakkında soru sorabilirsiniz. Lütfen kişisel bilgilerinizi veya sağlık bilgilerinizi burada paylaşmayın.",
        verify: "Devam etmek için güvenlik doğrulamasını tamamlayın.",
        busy: "Fuar asistanı şu anda yoğun. Daha sonra tekrar deneyebilir veya contact@healthtourismexpos.com adresine yazabilirsiniz.",
        unavailable: "Fuar asistanı yanıt veremedi. Tekrar deneyebilir veya contact@healthtourismexpos.com adresine yazabilirsiniz.",
        typing: "Yanıt hazırlanıyor",
        contact: "ALZ ekibine ulaşın",
      },
    };
    const quick = [
      { id: "pass", en: "Free pass", tr: "Ücretsiz bilet", href: "/free-pass" },
      { id: "programme", en: "Programme & hours", tr: "Program ve saatler", drawer: "programme" },
      { id: "travel", en: "QEII Centre travel", tr: "QEII Centre ulaşım", href: "/event?id=london#travel" },
      { id: "exhibit", en: "Exhibit with a stand", tr: "Standlı katılım", href: "/exhibit" },
      { id: "b2b", en: "B2B Event", tr: "B2B Etkinliği", href: "/b2b" },
      { id: "reports", en: "Medical reports & language", tr: "Raporlar ve tercüman", href: "/faq" },
    ];
    let chatMsgs = [];
    let chatSession = "";
    let active = null;
    const nowTime = () => new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-GB", {
      hour: "2-digit", minute: "2-digit",
    }).format(new Date());
    const getCopy = () => copy[lang] || copy.en;

    async function getChallenge(api, signal, locale) {
      if (!api.turnstileSiteKey || signal.aborted) throw new Error("unavailable");
      checkPanel.hidden = false;
      const label = document.createElement("p");
      label.textContent = copy[locale].verify;
      label.setAttribute("role", "status");
      const widgetSlot = document.createElement("div");
      checkPanel.replaceChildren(label, widgetSlot);
      let widget;
      let timer;
      let cancel;
      try {
        return await new Promise((resolve, reject) => {
          cancel = () => reject(new Error("unavailable"));
          signal.addEventListener("abort", cancel, { once: true });
          timer = setTimeout(cancel, 90_000);
          widget = api.mountTurnstile(widgetSlot, {
            action: "chat", language: locale,
            onToken: resolve,
            onError: cancel,
            onExpired: cancel,
          });
        });
      } finally {
        signal.removeEventListener("abort", cancel);
        clearTimeout(timer);
        widget?.remove();
        widgetSlot.remove();
        label.remove();
        if (!checkPanel.hasChildNodes()) checkPanel.hidden = true;
      }
    }

    function chatMessageHtml(message) {
      const paragraphs = String(message.text).split(/\n+/).map((line) => `<p>${esc(line)}</p>`).join("");
      let link = "";
      if (message.link) {
        const { label, href, drawer } = message.link;
        const parts = `<span>${esc(label)}</span>${svg("arrow", "ico")}`;
        link = drawer
          ? `<div class="chat-act-row"><button class="chat-act" type="button" data-drawer="${esc(drawer)}">${parts}</button></div>`
          : `<div class="chat-act-row"><a class="chat-act" href="${esc(href)}">${parts}</a></div>`;
      }
      const avatar = message.role === "bot"
        ? '<span class="chat-mini-av" aria-hidden="true"><img src="/assets/media/brand/alz-mark-white.png" alt="" width="17" height="8"></span>'
        : "";
      return `<div class="chat-msg is-${message.role}">${avatar}<div class="chat-bubble-wrap"><div class="chat-bubble">${paragraphs}${link}</div><span class="chat-meta">${esc(message.time)}</span></div></div>`;
    }

    function scrollChat() {
      chatThread.scrollTop = chatThread.scrollHeight;
    }

    function renderChat() {
      const welcome = { role: "bot", text: getCopy().welcome, time: nowTime() };
      chatThread.innerHTML = `<span class="chat-day">${esc(t("chat.today"))}</span>${[welcome, ...chatMsgs].map(chatMessageHtml).join("")}`;
      chatQuick.innerHTML = quick.map((item) =>
        `<button class="chat-chip" type="button" data-chat-topic="${item.id}"${active ? " disabled" : ""}>${esc(item[lang] || item.en)}</button>`
      ).join("");
      if (chatSend) chatSend.disabled = Boolean(active);
      scrollChat();
    }

    async function consumeChatStream(response, signal, onDelta) {
      if (!response.body) throw new Error("unavailable");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let done = false;
      try {
        for (;;) {
          const chunk = await reader.read();
          if (chunk.done) break;
          if (signal.aborted) return;
          buffer += decoder.decode(chunk.value, { stream: true }).replace(/\r/g, "");
          for (let boundary = buffer.indexOf("\n\n"); boundary >= 0; boundary = buffer.indexOf("\n\n")) {
            const fields = buffer.slice(0, boundary).split("\n");
            buffer = buffer.slice(boundary + 2);
            const event = fields.find((line) => line.startsWith("event:"))?.slice(6).trim();
            const raw = fields.find((line) => line.startsWith("data:"))?.slice(5).trim();
            if (!raw) continue;
            const data = JSON.parse(raw);
            if (event === "session" && typeof data.token === "string") chatSession = data.token;
            if (event === "delta" && typeof data.text === "string") onDelta(data.text, false);
            if (event === "retract" && typeof data.text === "string") onDelta(data.text, true);
            if (event === "error") throw new Error(data.code === "busy" ? "busy" : "unavailable");
            if (event === "done") done = true;
          }
        }
      } finally {
        await reader.cancel().catch(() => {});
        reader.releaseLock();
      }
      if (!done && !signal.aborted) throw new Error("unavailable");
    }

    async function sendChat(value, topic) {
      const text = value.trim();
      if (active || !text || text.length > maxMessageLength) return;
      const locale = lang === "tr" ? "tr" : "en";
      const controller = new AbortController();
      const { signal } = controller;
      const previous = chatMsgs.filter((entry) => !entry.transient).slice(-9);
      const messages = [
        ...previous.map((entry) => ({
          role: entry.role === "user" ? "user" : "assistant",
          content: entry.text.slice(0, entry.role === "user" ? maxMessageLength : 4000),
        })),
        { role: "user", content: text },
      ];
      const user = { role: "user", text, time: nowTime() };
      const pending = { role: "bot", text: copy[locale].typing, time: nowTime(), transient: true };
      chatMsgs.push(user, pending);
      chatInput.value = "";
      active = controller;
      chatThread.setAttribute("aria-busy", "true");
      renderChat();

      try {
        const api = await loadSiteApi();
        if (signal.aborted) return;
        const submit = (challenge) => fetch(`${api.baseUrl}/v1/chat`, {
          method: "POST", headers: { "Content-Type": "application/json" }, signal,
          body: JSON.stringify({
            locale, messages,
            ...(challenge ? { turnstile_token: challenge } : { session_token: chatSession }),
          }),
        });
        const challenge = chatSession ? "" : await getChallenge(api, signal, locale);
        let response = await submit(challenge);
        if (response.status === 403 && chatSession) {
          chatSession = "";
          response = await submit(await getChallenge(api, signal, locale));
        }
        if (!response.ok) throw new Error(response.status === 429 ? "busy" : "unavailable");
        let answer = "";
        let refused = false;
        await consumeChatStream(response, signal, (delta, retract) => {
          refused ||= retract;
          answer = retract ? delta : answer + delta;
          pending.text = answer;
          const bubble = chatThread.lastElementChild?.querySelector(".chat-bubble");
          if (bubble) {
            bubble.textContent = answer;
            bubble.style.whiteSpace = "pre-wrap";
          }
          scrollChat();
        });
        if (!signal.aborted) {
          if (!answer.trim()) throw new Error("unavailable");
          pending.transient = false;
          if (topic && !refused) pending.link = { href: topic.href, drawer: topic.drawer, label: topic[locale] };
        }
      } catch (error) {
        if (!signal.aborted) {
          user.transient = true;
          pending.text = copy[locale][error.message === "busy" ? "busy" : "unavailable"];
          pending.link = { href: "/contact", label: copy[locale].contact };
          if (!chatInput.value) chatInput.value = text;
        }
      } finally {
        if (active === controller) {
          chatMsgs = chatMsgs.slice(-24);
          active = null;
          chatThread.removeAttribute("aria-busy");
          renderChat();
        }
      }
    }

    chatForm.addEventListener("submit", (event) => {
      event.preventDefault();
      void sendChat(chatInput.value);
    });
    chatQuick.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-chat-topic]");
      const topic = quick.find((item) => item.id === chip?.dataset.chatTopic);
      if (topic) void sendChat(topic[lang] || topic.en, topic);
    });
    chatReset?.addEventListener("click", () => {
      active?.abort();
      active = null;
      chatMsgs = [];
      chatSession = "";
      chatInput.value = "";
      chatThread.removeAttribute("aria-busy");
      renderChat();
    });

    renderChat();
    langHooks.push(renderChat);
  }
  const protectedControls = new Set($$("#voDots, #tickets .venue [data-ics], #evOpen"));
  const contentRoot = document.querySelector("#main");
  const dockTicket = siteActions?.querySelector(".site-action-ticket");
  const dockControls = 'a[href], button, input:not([type="hidden"]), select, textarea, label, summary, [role="combobox"]';
  const dockVisuals = ".pg-card, .contact-office-icon, .tr-ic, .ic, .pg-card > b, .events-tag, .ab-ev-tag, .event-hero-tag, .ev-exh-sample";
  const readableContent = "h1, h2, h3, h4, h5, h6, p, blockquote, figcaption, li, dt, dd";
  let checkingMobileDock = false;

  function updateMobileDockClearance(enabled) {
    if (!contentRoot || !dockTicket || (!enabled && !checkingMobileDock)) return;
    checkingMobileDock = enabled;
    const box = enabled ? dockTicket.getBoundingClientRect() : null;
    if (!box?.width || !box.height) {
      dockTicket.classList.remove("is-content-compact");
      return;
    }
    const overlaps = (a, b) => a.width && a.height && a.left < b.right && a.right > b.left
      && a.top < b.bottom && a.bottom > b.top;
    const label = dockTicket.querySelector(".site-ticket-lbl");
    const icon = dockTicket.querySelector(".site-ticket-ic").getBoundingClientRect();
    const labelWidth = Array.from(label.children, (child) => child.getBoundingClientRect().width)
      .reduce((total, width) => total + width, 0);
    const gap = parseFloat(getComputedStyle(label).columnGap) || 0;
    const footprint = { left: box.left - 3, right: icon.right + labelWidth + gap + 16, top: box.top - 3, bottom: box.bottom + 3 };
    const range = document.createRange();
    const compact = $$(dockControls + ", " + dockVisuals + ", " + readableContent, contentRoot).some((element) => {
      const bounds = element.getBoundingClientRect();
      const isVisual = element.matches(dockVisuals);
      if (!overlaps(bounds, footprint) || element.closest("[inert]") || (!isVisual && element.closest('[aria-hidden="true"]'))) return false;
      const style = getComputedStyle(element);
      if (style.visibility !== "visible" || style.opacity === "0") return false;
      if (isVisual || element.matches(dockControls)) return true;
      range.selectNodeContents(element);
      return Array.from(range.getClientRects()).some((rect) => overlaps(rect, footprint));
    });
    dockTicket.classList.toggle("is-content-compact", compact);
  }

  const closing = $(".closing") || $("#footer");
  const ticketStage = document.querySelector("#fpStage");
  let waFrame = 0;
  function updateFloatingWhatsApp() {
    waFrame = 0;
    const mobile = mqMobile.matches;
    const footer = closing?.getBoundingClientRect();
    const lift = mobile && footer ? Math.max(0, innerHeight - footer.top) : 0;
    const hideForFooter = mobile ? lift >= 72 : !!footer && footer.top < innerHeight && footer.bottom > 0;
    if (siteActions) {
      const rail = $("#footer")?.getBoundingClientRect();
      const keyboard = mobile && window.visualViewport && innerHeight - visualViewport.height > 160;
      const checkout = mobile ? ticketStage?.querySelector("#fpForm, .fp-result") : null;
      const ticket = checkout?.getBoundingClientRect();
      const ticketAway = !!ticket && (checkout.classList.contains("fp-result")
        ? ticket.top < innerHeight && ticket.bottom > Math.max(0, hdr.getBoundingClientRect().bottom)
        : ticket.top < innerHeight - 10 && ticket.bottom > innerHeight - 116);
      const checkoutAway = Boolean(keyboard || ticketAway);
      const layerAway = stack.some(({ el }) => el.id !== "chatPanel");
      const footerVisible = !!rail && rail.top < innerHeight && rail.bottom > 0;
      // Short pages can show part of the footer before the visitor has scrolled.
      const keepAboveFooter = footerVisible && scrollY < 2 && rail.top > hdr.getBoundingClientRect().bottom + 90;
      const hidden = layerAway || keyboard || (footerVisible && !keepAboveFooter);
      const homeStart = mobile && !INNER && scrollY <= 1;
      siteActions.style.setProperty("--dock-footer-lift", keepAboveFooter ? `${innerHeight - rail.top}px` : "0px");
      siteActions.classList.toggle("at-home-start", homeStart);
      siteActions.classList.toggle("is-away", hidden);
      siteActions.inert = Boolean(hidden);
      updateMobileDockClearance(mobile && !hidden && !homeStart);
      if (away.checkout !== checkoutAway) {
        away.checkout = checkoutAway;
        updIsland();
      }
    }
    if (!floatingWhatsApp) return;
    const nextLift = `${lift}px`;
    if (floatingWhatsApp.style.getPropertyValue("--wa-lift") !== nextLift) floatingWhatsApp.style.setProperty("--wa-lift", nextLift);
    const fab = floatingWhatsApp.getBoundingClientRect();
    const overlap = mobile && !hideForFooter && fab.width > 0 && [...protectedControls].some((element) => {
      const controls = element.getBoundingClientRect();
      return controls.width > 0 && fab.left < controls.right && fab.right > controls.left && fab.top < controls.bottom && fab.bottom > controls.top;
    });
    floatingWhatsApp.classList.toggle("is-away", hideForFooter || overlap);
  }
  function scheduleWhatsApp() {
    if ((floatingWhatsApp || siteActions) && !waFrame) waFrame = requestAnimationFrame(updateFloatingWhatsApp);
  }
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle("is-scrolled", y > 30);
    { const u = $(".hdr-util"); if (u) u.inert = y > 30; }
    island.classList.toggle("is-compact", y > hero.offsetHeight * 0.55);
    const over = (yy) => LIGHT.some((sec) => { const r = sec.getBoundingClientRect(); return r.top <= yy && r.bottom >= yy; });
    hdr.classList.toggle("over-light", over(44));
    island.classList.toggle("over-light", over(innerHeight - 46));
    if (mqMobile.matches) { if (y > lastY + 6 && y > 240) away.scroll = true; else if (y < lastY - 6) away.scroll = false; }
    else away.scroll = false;
    lastY = y; updIsland(); scheduleWhatsApp();
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  addEventListener("load", scheduleWhatsApp, { once: true });
  addEventListener("resize", scheduleWhatsApp);
  window.visualViewport?.addEventListener("resize", scheduleWhatsApp);
  const voiceStack = document.querySelector("#voStack");
  const refreshVoiceDock = (event) => {
    if (mqMobile.matches && event.propertyName === "transform" && event.target.matches('.vq[data-pos="front"]')) {
      scheduleWhatsApp();
    }
  };
  voiceStack?.addEventListener("transitionend", refreshVoiceDock);
  voiceStack?.addEventListener("transitioncancel", refreshVoiceDock);
  if (ticketStage && siteActions) new MutationObserver(scheduleWhatsApp).observe(ticketStage, { childList: true });
  if (contentRoot && dockTicket) {
    contentRoot.addEventListener("focusin", () => { if (mqMobile.matches) scheduleWhatsApp(); });
    contentRoot.addEventListener("focusout", () => { if (mqMobile.matches) scheduleWhatsApp(); });
    new MutationObserver((records) => {
      const structureChanged = records.some(({ addedNodes, removedNodes }) =>
        [...addedNodes, ...removedNodes].some((node) => node.nodeType === Node.ELEMENT_NODE));
      if (mqMobile.matches && (structureChanged || records.some(({ type }) => type === "attributes"))) scheduleWhatsApp();
    }).observe(contentRoot, { childList: true, subtree: true, attributes: true,
      attributeFilter: ["aria-expanded", "aria-hidden", "hidden", "inert"] });
    if ("ResizeObserver" in window) {
      new ResizeObserver(() => { if (mqMobile.matches) scheduleWhatsApp(); }).observe(contentRoot);
    }
    document.fonts?.ready.then(scheduleWhatsApp);
  }

  if ("IntersectionObserver" in window) {
    const rv = new IntersectionObserver((ens) => ens.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); rv.unobserve(en.target); } }), { threshold: 0.12 });
    $$(".rv").forEach((el) => rv.observe(el));
    if (closing) new IntersectionObserver(([en]) => {
      away.footer = en.isIntersecting;
      updIsland();
      scheduleWhatsApp();
    }, { threshold: 0 }).observe(closing);
    new IntersectionObserver(([en]) => { if (en.isIntersecting && !mqMobile.matches) loadMap(); }, { rootMargin: "100% 0px" }).observe($("#events"));
    const so = new IntersectionObserver(([en]) => { if (en.isIntersecting && !counted) { counted = true; renderStats(true); so.disconnect(); } }, { threshold: 0.35 });
    so.observe($("#events"));
    new IntersectionObserver(([en]) => { care.visible = en.isIntersecting; }, { threshold: 0.35 }).observe($("#care"));
    new IntersectionObserver(([en]) => { vs.visible = en.isIntersecting; voSchedule(); }, { threshold: 0.55 }).observe($("#voices"));
  } else { $$(".rv").forEach((el) => el.classList.add("is-in")); loadMap(); }
  setTimeout(() => { if (!mqMobile.matches) loadMap(); }, 2500);
  // the legal links row joins the footer groups as a "Legal" group (a collapsed accordion on phones, a plain row on desktop)
  {
    const lg = document.querySelector(".ftr-legal");
    if (lg && !lg.closest(".ftr-legal-col")) {
      const col = document.createElement("div"); col.className = "wrap ftr-col ftr-legal-col";
      const h = document.createElement("h3"), btn = document.createElement("button");
      btn.type = "button"; btn.className = "ftr-acc"; btn.setAttribute("aria-expanded", "false"); btn.dataset.i18n = "lg.group"; btn.textContent = t("lg.group");
      h.appendChild(btn); col.appendChild(h); lg.parentNode.insertBefore(col, lg); col.appendChild(lg);
    }
  }
  $$(".ftr-acc").forEach((b) => b.addEventListener("click", () => {
    if (!mqMobile.matches) return;
    const col = b.closest(".ftr-col"), on = !col.classList.contains("open");
    $$(".ftr-col.open").forEach((x) => { x.classList.remove("open"); $(".ftr-acc", x).setAttribute("aria-expanded", "false"); });
    if (on) { col.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
  }));
  const pageMain = document.querySelector("main.page");
  const pageCardRails = [
    "#eventsGrid.events-subgrid:not(.is-single)", "#eventsGrid .events-subgrid",
    "#eventExhibitors", ".event-travel-grid", "#exNextList", "#exVoiceList",
    "#exhsGrid", "#exhpOtherGrid", "#visProgGrid", "#visTransport",
    "#treatHospGrid", "#treatGuidesGrid", "#blogList", "#artMoreList"
  ].join(", ");
  if (pageMain?.querySelector(`#eventsGrid, ${pageCardRails}`)) {
    const decks = new Map();
    const manualDecks = new WeakSet();
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const deckObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const deck = decks.get(entry.target);
        if (deck) deck.setVisible(entry.intersectionRatio >= 0.15);
      }
    }, { threshold: 0.15 }) : null;

    function prepareDeck(deckTrack) {
      const controls = document.createElement("div");
      controls.className = "pg-deck-progress";
      controls.setAttribute("role", "group");
      const peek = document.createElement("button");
      peek.type = "button";
      peek.className = "pg-deck-peek";
      protectedControls.add(controls);
      const originalInert = new WeakMap();
      const listeners = new AbortController();
      const options = { signal: listeners.signal };
      let cards = [], dots = [], index = 0, timer = 0, visible = false, pointer = null, suppressClick = false;

      function schedule() {
        clearTimeout(timer);
        if (!visible || cards.length < 2 || document.hidden || motion.matches || manualDecks.has(deckTrack)) return;
        timer = setTimeout(() => { if (stack.length) schedule(); else show(index + 1); }, 4200);
      }
      function stopAutoDeck() {
        manualDecks.add(deckTrack);
        clearTimeout(timer);
      }
      function show(nextIndex) {
        const n = cards.length;
        index = (nextIndex % n + n) % n;
        cards.forEach((card, i) => {
          card.dataset.deckCard = i === index ? "front" : i === (index + 1) % n ? "next" : "off";
          card.inert = i !== index || originalInert.get(card);
          dots[i].tabIndex = i === index ? 0 : -1;
          dots[i].setAttribute("aria-current", String(i === index));
        });
        schedule();
      }
      function labelControls() {
        controls.setAttribute("aria-label", t("deck.choose"));
        peek.setAttribute("aria-label", t("deck.next"));
        dots.forEach((dot, i) => dot.setAttribute("aria-label", fill(t("deck.card"), { i: i + 1, n: dots.length })));
      }
      function restoreCard(card) {
        delete card.dataset.deckCard;
        card.inert = originalInert.get(card);
      }
      function update(nextCards) {
        deckTrack.classList.add("pg-card-deck");
        if (peek.parentElement !== deckTrack) deckTrack.append(peek);
        if (controls.previousElementSibling !== deckTrack) deckTrack.after(controls);
        if (nextCards.length === cards.length && nextCards.every((card, i) => card === cards[i])) return;
        cards.filter((card) => !nextCards.includes(card)).forEach(restoreCard);
        cards = nextCards;
        dots = cards.map((card) => {
          if (!originalInert.has(card)) originalInert.set(card, card.inert);
          const dot = document.createElement("button");
          dot.type = "button";
          return dot;
        });
        controls.replaceChildren(...dots);
        controls.style.setProperty("--deck-cards", String(cards.length));
        labelControls();
        show(Math.min(index, cards.length - 1));
        scheduleWhatsApp();
      }
      function onKey(e) {
        if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest("input, select, textarea, [contenteditable]")) return;
        const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: cards.length - 1 }[e.key];
        if (target === undefined) return;
        e.preventDefault();
        stopAutoDeck();
        show(target);
        if (controls.contains(e.target) || cards.some((card) => card !== cards[index] && card.contains(e.target))) {
          dots[index].focus({ preventScroll: true });
        }
      }
      controls.addEventListener("keydown", onKey, options);
      controls.addEventListener("focusin", stopAutoDeck, options);
      controls.addEventListener("click", (e) => {
        const target = dots.indexOf(e.target.closest("button"));
        if (target >= 0) { stopAutoDeck(); show(target); }
      }, options);
      deckTrack.addEventListener("keydown", onKey, options);
      deckTrack.addEventListener("focusin", stopAutoDeck, options);
      peek.addEventListener("click", () => { stopAutoDeck(); show(index + 1); }, options);
      deckTrack.addEventListener("pointerdown", (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        stopAutoDeck();
        suppressClick = false;
        pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, onPeek: e.target === peek };
      }, options);
      deckTrack.addEventListener("pointercancel", () => { pointer = null; }, options);
      deckTrack.addEventListener("pointerup", (e) => {
        if (pointer?.id !== e.pointerId) return;
        const dx = e.clientX - pointer.x, dy = e.clientY - pointer.y;
        const tapPeek = pointer.onPeek && e.pointerType === "touch" && Math.hypot(dx, dy) < 8;
        pointer = null;
        const swipe = Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy);
        if (!tapPeek && !swipe) return;
        suppressClick = true;
        show(tapPeek ? index + 1 : index - Math.sign(dx));
      }, options);
      deckTrack.addEventListener("click", (e) => {
        if (!suppressClick || !e.detail) return;
        suppressClick = false;
        e.preventDefault();
        e.stopPropagation();
      }, { ...options, capture: true });
      deckObserver?.observe(deckTrack);
      return {
        peek, update, labelControls, schedule, setVisible(value) { visible = value; schedule(); }, dispose() {
          clearTimeout(timer);
          deckObserver?.unobserve(deckTrack);
          listeners.abort();
          deckTrack.classList.remove("pg-card-deck");
          cards.forEach(restoreCard);
          protectedControls.delete(controls);
          controls.remove();
          peek.remove();
          scheduleWhatsApp();
        }
      };
    }

    function refreshDecks() {
      const active = new Set();
      if (mqMobile.matches) for (const deckTrack of pageMain.querySelectorAll(pageCardRails)) {
        let deck = decks.get(deckTrack);
        const cards = [...deckTrack.children].filter((card) => card !== deck?.peek);
        if (cards.length < 2) continue;
        active.add(deckTrack);
        if (!deck) { deck = prepareDeck(deckTrack); decks.set(deckTrack, deck); }
        deck.update(cards);
      }
      for (const [deckTrack, deck] of decks) if (!active.has(deckTrack)) {
        deck.dispose();
        decks.delete(deckTrack);
      }
    }
    refreshDecks();
    new MutationObserver(refreshDecks).observe(pageMain, { childList: true, subtree: true });
    mqMobile.addEventListener("change", refreshDecks);
    const refreshTimers = () => decks.forEach((deck) => deck.schedule());
    motion.addEventListener("change", refreshTimers);
    document.addEventListener("visibilitychange", refreshTimers);
    langHooks.push(() => decks.forEach((deck) => deck.labelControls()));
  }
  setWa(); new MutationObserver(setWa).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  window.HTE = {
    get lang() { return lang; }, t, L, esc, fill, svg, goTo, openModal, openDrawer,
    hospitalName, hospitalShort, hospitalCity, hospitalCountry, hospitalSearch, hospitalMedia,
    addDict(d) { Object.keys(d).forEach((l) => Object.assign(DICT[l] || (DICT[l] = {}), d[l])); setLang(lang); },
    onLang(fn) { langHooks.push(fn); },
    data: { EVENTS, EV, CITIES, HOSPITALS, HOSP, SPECS, SPEC, FAQ, GUIDES, VOICES, PROGRAMME, PROGRAMMES, LONDON_VISIT_HOURS, DUSSELDORF_VISIT_HOURS }
  };
  startAuto();
})();
