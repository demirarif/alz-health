(() => {
  "use strict";

  window.HTE.addDict({
    "en": {
      "privacy.docTitle": "Privacy Statement (EU) · ALZ International",
      "privacy.home": "Home",
      "privacy.breadcrumb": "Breadcrumb",
      "privacy.title": "Privacy Statement (EU)",
      "privacy.crumb": "Privacy Statement (EU)",
      "privacy.eyebrow": "Legal information",
      "privacy.lead": "Summary of the privacy statement for the European Economic Area and Switzerland, updated on 1 November 2025.",
      "privacy.topics": "On this page",
      "privacy.links": "Legal documents",
      "privacy.source": "Read the full published text",
      "privacy.purposes": "Purposes and retention",
      "privacy.purposesText": "The published statement covers communication, payments, newsletters, website analytics, account registration and customer support. The data and legal basis depend on the purpose. The retention period stated for these activities is 96 months after the service ends.",
      "privacy.security": "Disclosure and security",
      "privacy.securityText": "The statement describes limited disclosures such as legal requests or an ownership transfer. It also explains the measures used to restrict unauthorised access and the separate policies of third-party sites.",
      "privacy.rights": "Your data rights",
      "privacy.rightsText": "You may ask about access, correction, deletion, restriction or portability of your data. You may also object to processing, withdraw consent where it applies, or complain to a data protection authority.",
      "privacy.requests": "Privacy enquiries",
      "privacy.requestsText": "Contact ALZ Grup A.Ş. with questions about the data described in the statement or to exercise your rights.",
      "privacy.requestsLink": "Contact ALZ International",
      "privacy.nav.terms": "Terms and Conditions",
      "privacy.nav.privacy": "Privacy Statement (EU)",
      "privacy.nav.cookies": "Cookie Policy (EU)",
      "privacy.nav.imprint": "Imprint",
      "privacy.nav.disclaimer": "Disclaimer"
    },
    "tr": {
      "privacy.docTitle": "Gizlilik Bildirimi (AB) · ALZ International",
      "privacy.home": "Ana sayfa",
      "privacy.breadcrumb": "Sayfa yolu",
      "privacy.title": "Gizlilik Bildirimi (AB)",
      "privacy.crumb": "Gizlilik Bildirimi (AB)",
      "privacy.eyebrow": "Yasal bilgiler",
      "privacy.lead": "Avrupa Ekonomik Alanı ve İsviçre için 1 Kasım 2025 tarihinde güncellenen gizlilik bildiriminin özeti.",
      "privacy.topics": "Bu sayfada",
      "privacy.links": "Yasal belgeler",
      "privacy.source": "Yayımlanan tam metni okuyun",
      "privacy.purposes": "İşleme amaçları ve saklama",
      "privacy.purposesText": "Eski sitedeki bildirim iletişimi, ödemeleri, bültenleri, site analizini, hesap kaydını ve müşteri desteğini kapsar. Kullanılan veriler ve işleme dayanağı amaca göre değişir. Bildirimde bu işlemler için hizmetin bitiminden sonra 96 aylık saklama süresi yer alır.",
      "privacy.security": "Paylaşım ve güvenlik",
      "privacy.securityText": "Bildirim, yasal talepler veya şirket devri gibi sınırlı durumlarda veri paylaşımını açıklar. Yetkisiz erişimi sınırlama önlemlerine ve üçüncü taraf sitelerin kendi politikalarına da değinir.",
      "privacy.rights": "Verilerinizle ilgili haklarınız",
      "privacy.rightsText": "Verilerinize erişme, bunları düzeltme veya silme, işlemeyi kısıtlama ve verileri taşıma taleplerinde bulunabilirsiniz. İşlemeye itiraz edebilir, geçerli olduğu durumlarda rızanızı geri çekebilir veya veri koruma kurumuna şikâyette bulunabilirsiniz.",
      "privacy.requests": "Gizlilik talepleri",
      "privacy.requestsText": "Bildirimde ele alınan veriler hakkında soru sormak veya haklarınızı kullanmak için ALZ Grup A.Ş. ile iletişime geçin.",
      "privacy.requestsLink": "ALZ International’a ulaşın",
      "privacy.nav.terms": "Şartlar ve Koşullar",
      "privacy.nav.privacy": "Gizlilik Bildirimi (AB)",
      "privacy.nav.cookies": "Çerez Politikası (AB)",
      "privacy.nav.imprint": "Künye",
      "privacy.nav.disclaimer": "Sorumluluk Reddi"
    }
  });
  const source = document.querySelector("#legalSource");
  function renderSource(lang) {
    source.href = lang === "tr" ? "https://healthtourismexpos.com/tr/gizlilik-sozlesmesi/" : "https://healthtourismexpos.com/privacy-statement-eu/";
  }

  window.HTE.onLang(renderSource);
  renderSource(window.HTE.lang);
})();
