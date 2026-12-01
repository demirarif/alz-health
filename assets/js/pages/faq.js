/* faq.html · Frequently Asked Questions (Gemini · ALZ Revizyon 1 Ara 2026) */
(() => {
  "use strict";

  const { addDict, esc, onLang, svg, t } = window.HTE;
  const copy = {
    "docTitle": [
      "Frequently asked questions · ALZ International",
      "Sıkça sorulan sorular · ALZ International"
    ],
    "breadcrumb": ["Breadcrumb", "Sayfa yolu"],
    "home": ["Home", "Ana sayfa"],
    "eyebrow": ["Visitor and exhibitor information", "Ziyaretçi ve katılımcı bilgileri"],
    "title": ["Frequently asked questions", "Sıkça sorulan sorular"],
    "crumb": ["FAQ", "SSS"],
    "lead": [
      "Find answers about visiting an expo, exhibiting with a stand, joining the B2B event and getting to the venue.",
      "Fuar ziyareti, standlı katılım, B2B etkinliği ve ulaşım hakkında yanıtları bulun."
    ],
    "topics": ["FAQ topics", "Soru başlıkları"],
    "search": ["Search FAQs", "SSS’de ara"],
    "searchPlaceholder": ["Search questions or answers…", "Soru veya cevaplarda ara…"],
    "empty": ["No questions or answers match your search.", "Aramanıza uyan soru veya cevap bulunamadı."],
    "more": ["Still have a question?", "Başka bir sorunuz mu var?"],
    "contact": ["Contact the team", "Ekibe ulaşın"],
    "visitor": ["Visitors", "Ziyaretçiler"],
    "exhibitor": ["Exhibitors", "Katılımcılar"],
    "b2b": ["B2B", "B2B"],
    "general": ["General", "Genel"],
    "travel": ["Getting there", "Ulaşım"]
  };

  /* Ordered strictly per PDF p.1: Visitors -> Exhibitors -> B2B -> General -> Getting there */
  const questions = [
    /* 1 · VISITORS */
    {
      group: "visitor",
      question: [
        "Do I need to register in advance?",
        "Önceden kayıt olmam gerekiyor mu?"
      ],
      answer: [
        "We recommend registering in advance. Registration takes around one minute. Your QR pass is sent to your email address so you can enter directly on the day without waiting.",
        "Önceden kayıt yaptırmanızı öneririz. Kayıt işlemi yalnızca bir dakika sürer. QR kodlu biletiniz e-posta adresinize iletilir ve fuar günü beklemeden doğrudan giriş yapabilirsiniz."
      ]
    },
    {
      group: "visitor",
      question: [
        "Can I bring my medical reports or X-rays?",
        "Tıbbi raporlarımı veya röntgenlerimi getirebilir miyim?"
      ],
      answer: [
        "Yes, you may bring your current medical reports, MRI scans, X-rays and test results in print or digital form if you wish. Sharing these documents with specialists helps you learn more about suitable treatment options.",
        "Evet, mevcut medikal raporlarınızı, MR, röntgen ve tetkik sonuçlarınızı basılı veya dijital olarak yanınızda getirebilirsiniz. Bu belgeleri uzmanlarla paylaşarak sağlık durumunuza uygun tedavi seçenekleri hakkında daha detaylı bilgi alabilirsiniz."
      ]
    },
    {
      group: "visitor",
      question: [
        "Is language support available at the expo?",
        "Fuarda tercüman var mı?"
      ],
      answer: [
        "Support is available in multiple languages at the expo so you can communicate comfortably with specialists and teams at the stands.",
        "Fuarda birçok dilde destek alabilir, standlardaki uzman ve ekiplerle rahatlıkla iletişim kurabilirsiniz."
      ]
    },
    {
      group: "visitor",
      question: [
        "Can I bring family members with me?",
        "Ailemi de getirebilir miyim?"
      ],
      answer: [
        "Yes, your family is welcome to attend. Each adult simply needs their own free Visitor Pass.",
        "Evet, aileniz de gelebilir. Her yetişkinin kendi ücretsiz ziyaretçi biletini alması yeterlidir."
      ]
    },
    {
      group: "visitor",
      question: [
        "What can I ask specialists at the expo?",
        "Fuarda uzmanlara neler sorabilirim?"
      ],
      answer: [
        "You can ask specialists about treatment options, the stages of the treatment process, estimated costs and the follow-up services offered after you return home.",
        "Uzmanlara tedavi seçenekleri, tedavi sürecinin aşamaları, tahmini maliyetler ve ülkenize döndükten sonra sunulan takip hizmetleri hakkında sorular sorabilirsiniz."
      ]
    },

    /* 2 · EXHIBITORS */
    {
      group: "exhibitor",
      question: [
        "How can my hospital or clinic exhibit?",
        "Hastanem veya kliniğim nasıl katılımcı olabilir?"
      ],
      answer: [
        "To book stand space, our team can share stand options and pricing for your chosen expo. For detailed information and pricing, contact us on +90 312 219 02 00.",
        "Stand alanı kiralamak için ekibimiz seçtiğiniz fuar için stand seçeneklerini ve fiyatları size iletsin. Detaylı bilgi ve fiyatlandırma için bize +90 312 219 02 00 numarasından ulaşabilirsiniz."
      ]
    },
    {
      group: "exhibitor",
      question: [
        "Who can take part as an exhibitor?",
        "Kimler standlı katılımcı olabilir?"
      ],
      answer: [
        "The expo brings together hospitals, clinics and other healthcare organisations serving people who travel for treatment. Contact ALZ for the participation options best suited to your organisation.",
        "Fuar, tedavi amacıyla seyahat eden kişilere hizmet veren hastaneleri, klinikleri ve diğer sağlık kurumlarını bir araya getirir. Kurumunuza en uygun katılım seçenekleri için ALZ ile iletişime geçin."
      ]
    },

    /* 3 · B2B */
    {
      group: "b2b",
      question: [
        "Who is the B2B programme for?",
        "B2B programı kimler için?"
      ],
      answer: [
        "The B2B programme is open exclusively to exhibitors with stands and invited industry professionals such as health tourism agencies, physicians and healthcare sector representatives. A free Professionals expo pass does not grant B2B access.",
        "B2B programı, yalnızca standlı katılımcılar ile sağlık turizmi acenteleri, hekimler ve sağlık sektörü temsilcileri gibi özel olarak davet edilen sektör profesyonellerine açıktır. Ücretsiz profesyonel fuar bileti B2B daveti yerine geçmez."
      ]
    },
    {
      group: "b2b",
      question: [
        "How do I apply to join the B2B area?",
        "B2B alanına katılmak için nasıl başvururum?"
      ],
      answer: [
        "Contact our team with your organisation details and the expo you are interested in to receive full information about the B2B area.",
        "Ekibimize ulaşarak kurum bilgilerinizi ve ilgilendiğiniz fuarı bizimle paylaşın; B2B alanı hakkında detaylı bilgi edinin."
      ]
    },

    /* 4 · GENERAL */
    {
      group: "general",
      question: [
        "Is entry to the expo free?",
        "Fuara giriş ücretsiz mi?"
      ],
      answer: [
        "Yes, attending the expo as a visitor is completely free. Register online to receive your free visitor pass and visit the expo without waiting in the queue.",
        "Evet, fuarımıza ziyaretçi olarak katılım tamamen ücretsizdir. Online kayıt oluşturarak ücretsiz ziyaretçi biletinizi alabilir, girişte sıra beklemeden fuarımızı ziyaret edebilirsiniz."
      ]
    },
    {
      group: "general",
      question: [
        "What is a Health Tourism Expo?",
        "Sağlık Turizmi Fuarı nedir?"
      ],
      answer: [
        "Visitors meet specialists, hospitals and clinics at this event to learn first-hand how treatment abroad is planned. ALZ International organises expos across multiple cities.",
        "Ziyaretçiler bu etkinlikte uzmanlar, hastaneler ve kliniklerle tanışır; böylece yurt dışında tedavinin nasıl planlandığını yakından öğrenme fırsatı bulur. ALZ International fuarları farklı şehirlerde düzenler."
      ]
    },

    /* 5 · GETTING THERE */
    {
      group: "travel",
      question: [
        "Where can I find venue and directions information?",
        "Mekân ve yol tarifi bilgilerini nerede bulabilirim?"
      ],
      answer: [
        "Select an expo from the expo calendar. Its Venue and Getting there sections provide the address and travel information.",
        "Fuar takviminden bir fuar seçin. Mekân ve Ulaşım bölümlerinde adresi ve ulaşım bilgilerini bulabilirsiniz."
      ],
      link: "events.html",
      label: ["Browse the expo calendar", "Fuar takvimini açın"]
    },
    {
      group: "travel",
      question: [
        "Which Underground stations are near the London expo?",
        "Londra fuarına yakın metro istasyonları hangileri?"
      ],
      answer: [
        "The nearest Underground stations to the QEII Centre are St James’s Park and Westminster. You can walk to the venue from either station in around 5 minutes. Victoria station is around a 14-minute walk away.",
        "QEII Centre’a en yakın metro istasyonları St James’s Park ve Westminster’dır. Her iki istasyondan da fuar alanına yaklaşık 5 dakikada yürüyerek ulaşabilirsiniz. Victoria istasyonu ise yaklaşık 14 dakikalık yürüme mesafesindedir."
      ],
      link: "event.html?id=london#travel",
      label: ["See London travel information", "Londra ulaşım bilgilerini görün"]
    }
  ];

  const dict = { en: {}, tr: {} };
  questions.forEach(({ question, answer, label }, index) => {
    copy[`q.${index}`] = question;
    copy[`a.${index}`] = answer;
    if (label) copy[`link.${index}`] = label;
  });
  for (const [key, [en, tr]] of Object.entries(copy)) {
    dict.en[`faq.${key}`] = en;
    dict.tr[`faq.${key}`] = tr;
  }

  const search = document.querySelector("#faqSearch");
  const empty = document.querySelector("#faqEmpty");
  const topics = document.querySelector(".faq-topics");
  const topicLinks = [...topics.querySelectorAll("a")];
  const groups = [...document.querySelectorAll("[data-faq-group]")].map((list) => {
    const section = list.closest("section");
    const topic = topicLinks.find((link) => link.hash === `#${section.id}`);
    return { list, section, topic };
  });

  const label = (key) => `<span data-i18n="faq.${key}">${esc(t(`faq.${key}`))}</span>`;
  function filter() {
    const normalize = (value) => value.toLocaleLowerCase(window.HTE.lang)
      .normalize("NFD").replace(/\p{M}/gu, "").replace(/ı/g, "i");
    const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let hasResults = false;
    for (const { list, section, topic } of groups) {
      let hasMatches = false;
      for (const item of list.children) {
        const question = item.querySelector("summary").textContent;
        const answer = item.querySelector("p").textContent;
        const text = normalize(`${question} ${answer}`);
        item.hidden = !terms.every((term) => text.includes(term));
        hasMatches ||= !item.hidden;
      }
      section.hidden = topic.hidden = !hasMatches;
      hasResults ||= hasMatches;
    }
    topics.hidden = !hasResults;
    empty.hidden = hasResults;
  }

  function render() {
    const expanded = new Set([...document.querySelectorAll(".faq-groups details[open]")].map((item) => item.id));
    groups.forEach(({ list }) => {
      list.innerHTML = questions.map((item, index) => {
        if (item.group !== list.dataset.faqGroup) return "";
        const id = `faq-question-${index}`;
        return `<details id="${id}"${expanded.has(id) ? " open" : ""}>
          <summary>${label(`q.${index}`)}${svg("chev")}</summary>
          <p>${label(`a.${index}`)}</p>
          ${item.link ? `<a href="${item.link}">${label(`link.${index}`)}</a>` : ""}
        </details>`;
      }).join("");
    });
    filter();
  }

  addDict(dict);
  search.addEventListener("input", filter);
  onLang(render);
  render();
})();
