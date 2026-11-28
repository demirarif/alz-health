(() => {
  "use strict";

  const { addDict, data: { FAQ }, esc, onLang, svg, t } = window.HTE;
  const copy = {
    "docTitle": [
      "Frequently asked questions · ALZ International",
      "Sıkça sorulan sorular · ALZ International"
    ],
    "breadcrumb": [
      "Breadcrumb",
      "Sayfa yolu"
    ],
    "home": [
      "Home",
      "Ana sayfa"
    ],
    "eyebrow": [
      "Visitor and exhibitor information",
      "Ziyaretçi ve katılımcı bilgileri"
    ],
    "title": [
      "Frequently asked questions",
      "Sıkça sorulan sorular"
    ],
    "crumb": [
      "FAQ",
      "SSS"
    ],
    "lead": [
      "Find answers about visiting an expo, exhibiting, joining the B2B programme and getting to the venue.",
      "Fuar ziyareti, standlı katılım, B2B programı ve ulaşım hakkında yanıtları bulun."
    ],
    "topics": [
      "FAQ topics",
      "Soru başlıkları"
    ],
    "search": [
      "Search FAQs",
      "SSS’de ara"
    ],
    "searchPlaceholder": [
      "Search questions or answers…",
      "Soru veya cevaplarda ara…"
    ],
    "empty": [
      "No questions or answers match your search.",
      "Aramanıza uyan soru veya cevap bulunamadı."
    ],
    "more": [
      "Still have a question?",
      "Başka bir sorunuz mu var?"
    ],
    "contact": [
      "Contact the team",
      "Ekibe ulaşın"
    ],
    "general": [
      "General",
      "Genel"
    ],
    "visitor": [
      "Visitors",
      "Ziyaretçiler"
    ],
    "exhibitor": [
      "Exhibitors",
      "Katılımcılar"
    ],
    "b2b": [
      "B2B",
      "B2B"
    ],
    "travel": [
      "Getting there",
      "Ulaşım"
    ]
  };

  const sharedGroups = ["general", "visitor", "visitor", "visitor", "visitor", "exhibitor"];
  const questions = FAQ.map(({ q, a }, index) => ({
    group: sharedGroups[index] ?? "general",
    question: [q.en, q.tr],
    answer: [a.en, a.tr]
  }));
  questions.push(
    {
      group: "general",
      question: ["What is a Health Tourism Expo?", "Sağlık Turizmi Fuarı nedir?"],
      answer: ["It is an event where visitors can meet hospital and clinic teams and ask how treatment abroad is arranged. ALZ International organises editions in several cities.", "Ziyaretçilerin hastane ve klinik ekipleriyle tanışıp yurt dışında tedavinin nasıl planlandığını öğrenebildiği bir etkinliktir. ALZ International fuarları farklı şehirlerde düzenler."]
    },
    {
      group: "visitor",
      question: ["What can I ask hospital teams at the expo?", "Fuarda hastane ekiplerine neler sorabilirim?"],
      answer: ["Ask about treatment options, the stages of care, costs and the follow-up support available after you travel home.", "Tedavi seçeneklerini, bakım sürecinin aşamalarını, maliyetleri ve eve döndükten sonra sunulan takip desteğini sorabilirsiniz."]
    },
    {
      group: "exhibitor",
      question: ["Who can take part as an exhibitor?", "Kimler standlı katılımcı olabilir?"],
      answer: ["The expo brings together hospitals, clinics and other organisations that serve people travelling for healthcare. Contact ALZ to ask which participation options fit your organisation.", "Fuar, tedavi için seyahat eden kişilere hizmet veren hastaneleri, klinikleri ve diğer kurumları bir araya getirir. Kurumunuza uygun katılım seçeneklerini ALZ’ye sorun."]
    },
    {
      group: "b2b",
      question: ["Who is the B2B programme for?", "B2B programı kimler için?"],
      answer: ["It connects exhibitors with invited professionals such as health tourism agencies, insurers and healthcare representatives. Contact the organiser to ask about approval for the edition you are interested in.", "Program, standlı katılımcıları sağlık turizmi acenteleri, sigorta şirketleri ve sağlık sektörü temsilcileri gibi davetli profesyonellerle buluşturur. İlgilendiğiniz fuarın onay süreci için organizatöre ulaşın."]
    },
    {
      group: "b2b",
      question: ["How do I request access to the B2B area?", "B2B alanına katılmak için nasıl başvururum?"],
      answer: ["Contact the organising team with your company details and the expo you are interested in. The team will explain the approval process for the separate B2B area.", "Kurum bilgilerinizi ve ilgilendiğiniz fuarı organizasyon ekibine iletin. Ekip, ayrı B2B alanı için onay sürecini açıklayacaktır."]
    },
    {
      group: "travel",
      question: ["Where can I find the venue and directions?", "Mekân ve yol tarifi bilgilerini nerede bulabilirim?"],
      answer: ["Open an event from the expo calendar. Its Venue and Getting there sections give the address and available travel information.", "Fuar takviminden bir etkinlik seçin. Mekân ve Ulaşım bölümlerinde adresi ve varsa ulaşım bilgilerini bulabilirsiniz."],
      link: "events.html", label: ["Browse the expo calendar", "Fuar takvimini açın"]
    },
    {
      group: "travel",
      question: ["Which tube stations are near the London expo?", "Londra fuarına yakın metro istasyonları hangileri?"],
      answer: ["Westminster and St James’s Park are both a short walk from the QEII Centre. Westminster station has step-free access.", "Westminster ve St James’s Park istasyonları QEII Centre’a yürüme mesafesindedir. Westminster istasyonunda basamaksız erişim vardır."],
      link: "event.html?id=london#travel", label: ["See London travel information", "Londra ulaşım bilgilerini görün"]
    }
  );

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
