(() => {
  "use strict";

  const HTE = window.HTE;
  const trigger = document.querySelector(".cookie-prefs-trigger");
  if (!trigger) return;

  const storageKey = "hte-cookie-prefs";
  document.body.insertAdjacentHTML("beforeend", `
    <dialog class="cookie-prefs" id="cookie-prefs" aria-labelledby="cookie-prefs-title">
      <header class="cookie-prefs-header">
        <h2 id="cookie-prefs-title" data-i18n="cookiePrefs.title">Cookie settings</h2>
        <button class="cookie-prefs-close" type="button" data-i18n-aria="cookiePrefs.close" aria-label="Close cookie settings" autofocus>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
            <path d="m6 6 12 12M18 6 6 18"/>
          </svg>
        </button>
      </header>
      <form>
        <label class="cookie-prefs-row">
          <span data-i18n="cookiePrefs.necessary">Necessary</span>
          <span class="cookie-prefs-always" data-i18n="cookiePrefs.always">Always on</span>
          <input type="checkbox" checked disabled>
        </label>
        <label class="cookie-prefs-row">
          <span data-i18n="cookiePrefs.analytics">Analytics</span>
          <input type="checkbox" name="analytics">
        </label>
        <label class="cookie-prefs-row">
          <span data-i18n="cookiePrefs.marketing">Marketing</span>
          <input type="checkbox" name="marketing">
        </label>
        <p class="cookie-prefs-error" role="status" data-i18n="cookiePrefs.error" hidden>Preferences could not be saved in this browser.</p>
        <button class="btn btn-cta cookie-prefs-save" type="submit" data-i18n="cookiePrefs.save">Save</button>
      </form>
    </dialog>`);

  const panel = document.querySelector("#cookie-prefs");
  const form = panel.querySelector("form");
  const analytics = form.elements.analytics;
  const marketing = form.elements.marketing;
  const error = form.querySelector(".cookie-prefs-error");

  HTE.addDict({
    en: {
      "cookiePrefs.title": "Cookie settings", "cookiePrefs.close": "Close cookie settings",
      "cookiePrefs.necessary": "Necessary", "cookiePrefs.always": "Always on",
      "cookiePrefs.analytics": "Analytics", "cookiePrefs.marketing": "Marketing",
      "cookiePrefs.save": "Save", "cookiePrefs.error": "Preferences could not be saved in this browser."
    },
    tr: {
      "cookiePrefs.title": "Çerez tercihleri", "cookiePrefs.close": "Çerez tercihlerini kapat",
      "cookiePrefs.necessary": "Zorunlu", "cookiePrefs.always": "Her zaman açık",
      "cookiePrefs.analytics": "Analitik", "cookiePrefs.marketing": "Pazarlama",
      "cookiePrefs.save": "Kaydet", "cookiePrefs.error": "Tercihler bu tarayıcıda kaydedilemedi."
    }
  });
  function updateLanguage() {
    panel.lang = HTE.lang;
  }
  HTE.onLang(updateLanguage);
  updateLanguage();

  trigger.addEventListener("click", () => {
    let stored;
    try {
      stored = JSON.parse(localStorage.getItem(storageKey));
    } catch {
      stored = null;
    }
    analytics.checked = stored?.analytics === true;
    marketing.checked = stored?.marketing === true;
    error.hidden = true;
    panel.showModal();
  });

  panel.querySelector(".cookie-prefs-close").addEventListener("click", () => panel.close());
  panel.addEventListener("close", () => trigger.focus());
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") event.stopPropagation();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        necessary: true,
        analytics: analytics.checked,
        marketing: marketing.checked
      }));
    } catch {
      error.hidden = false;
      return;
    }
    panel.close();
  });
})();
