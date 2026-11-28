(() => {
  "use strict";

  const { addDict, onLang, t } = window.HTE;
  const source = document.querySelector("#legalSource");
  addDict({
    en: {
      "delivery-returns.docTitle": "Terms of Delivery and Returns · ALZ International",
      "delivery-returns.breadcrumb": "Breadcrumb",
      "delivery-returns.lead": "Delivery and refund provisions for paid B2B participation, from ALZ’s published distance sales contract.",
      "delivery-returns.delivery": "Service delivery",
      "delivery-returns.deliveryText": "The participant confirms the service, price and payment information electronically. ALZ’s duty to deliver ends if the payment fails or the bank cancels it. The invoice is sent to the requester’s email address.",
      "delivery-returns.returns": "Refunds and withdrawal",
      "delivery-returns.returnsText": "The contract describes written notice and refunds if ALZ cannot deliver the service, and explains how to give notice of withdrawal where that right applies. It also sets out the exception for services started with the participant’s approval.",
      "delivery-returns.source": "Read the full published provisions",
      "delivery-returns.sourceHeading": "REFUND OF SERVICE FEE / EXERCISE OF THE RIGHT OF WITHDRAWAL"
    },
    tr: {
      "delivery-returns.docTitle": "Teslimat ve İade Koşulları · ALZ International",
      "delivery-returns.breadcrumb": "Sayfa yolu",
      "delivery-returns.lead": "ALZ’nin yayımladığı mesafeli satış sözleşmesindeki ücretli B2B katılımına ilişkin teslimat ve iade hükümleri.",
      "delivery-returns.delivery": "Hizmetin teslimi",
      "delivery-returns.deliveryText": "Katılımcı hizmet, fiyat ve ödeme bilgilerini elektronik ortamda onaylar. Ödeme yapılmaz veya banka kaydında iptal edilirse ALZ’nin teslim yükümlülüğü sona erer. Fatura talep edenin e-posta adresine iletilir.",
      "delivery-returns.returns": "İade ve cayma",
      "delivery-returns.returnsText": "Sözleşme, ALZ hizmeti yerine getiremezse yazılı bildirim ve iade sürecini, cayma hakkı uygulanıyorsa bildirim usulünü açıklar. Katılımcının onayıyla ifasına başlanan hizmetler için istisnayı da belirtir.",
      "delivery-returns.source": "Yayımlanan hükümlerin tam metnini okuyun",
      "delivery-returns.sourceHeading": "HİZMET BEDELİNİN İADESİ / CAYMA HAKKININ KULLANILMASI"
    }
  });

  const url = source.href;
  function render() {
    source.href = `${url}#:~:text=${encodeURIComponent(t("delivery-returns.sourceHeading"))}`;
  }
  onLang(render);
  render();
})();
