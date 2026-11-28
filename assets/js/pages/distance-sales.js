(() => {
  "use strict";

  const { addDict, onLang, t } = window.HTE;
  const source = document.querySelector("#legalSource");
  addDict({
    en: {
      "distance-sales.docTitle": "Distance Sales Conditions · ALZ International",
      "distance-sales.breadcrumb": "Breadcrumb",
      "distance-sales.lead": "The published agreement for buying paid participation in B2B meetings from ALZ online.",
      "distance-sales.scope": "Parties and service",
      "distance-sales.scopeText": "The agreement is between ALZ Grup Uluslararası Fuar Kongre ve Danışmanlık A.Ş. and the person or organisation buying participation in B2B business meetings. It sets out the rights and obligations for that purchase.",
      "distance-sales.payment": "Order and payment",
      "distance-sales.paymentText": "The participant confirms the service description, tax-inclusive price, payment terms and delivery information online. The agreement also covers invoicing, changes to the event, withdrawal and disputes.",
      "distance-sales.source": "Read the full published contract",
      "distance-sales.sourceHeading": "DISTANCE SALES CONTRACT"
    },
    tr: {
      "distance-sales.docTitle": "Mesafeli Satış Koşulları · ALZ International",
      "distance-sales.breadcrumb": "Sayfa yolu",
      "distance-sales.lead": "ALZ’den çevrimiçi ücretli B2B görüşmesi katılımı satın almak için yayımlanan sözleşme.",
      "distance-sales.scope": "Taraflar ve hizmet",
      "distance-sales.scopeText": "Sözleşme ALZ Grup Uluslararası Fuar Kongre ve Danışmanlık A.Ş. ile B2B ikili iş görüşmelerine katılım satın alan kişi veya kuruluş arasında kurulur. Satın alıma ilişkin tarafların hak ve yükümlülüklerini düzenler.",
      "distance-sales.payment": "Talep ve ödeme",
      "distance-sales.paymentText": "Katılımcı hizmetin kapsamını, vergiler dâhil fiyatını, ödeme ve teslimat bilgilerini elektronik ortamda onaylar. Sözleşme faturalandırmayı, etkinlik değişikliklerini, cayma hakkını ve uyuşmazlıkları da düzenler.",
      "distance-sales.source": "Yayımlanan sözleşmenin tam metnini okuyun",
      "distance-sales.sourceHeading": "MESAFELİ SATIŞ SÖZLEŞMESİ"
    }
  });

  const url = source.href;
  function render() {
    source.href = `${url}#:~:text=${encodeURIComponent(t("distance-sales.sourceHeading"))}`;
  }
  onLang(render);
  render();
})();
