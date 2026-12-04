/*
 * ticket.html · Client-side verified digital QR pass (MIMARI §6-§7 · T15)
 * - Reads signed token ONLY from location.hash (#HTE1.<payload>.<sig>); never transmits token on page load.
 * - Verifies ECDSA P-256 / SHA-256 signature locally via WebCrypto against window.HTE_TICKET_KEYS.
 * - Never displays visitor name or ticket type (privacy-by-design).
 */
(() => {
  "use strict";

  const H = window.HTE;
  if (!H) return;

  H.addDict({
    en: {
      "tkt.docTitle": "Your Expo Pass · ALZ Health Tourism Expos",
      "tkt.breadcrumb": "Breadcrumb",
      "tkt.crumb": "Expo pass",
      "tkt.eyebrow": "Digital entry pass",
      "tkt.title": "Your QR entry pass",
      "tkt.lead": "Show this pass at the expo entrance for fast-track entry. Verified directly on your device without sending personal data.",
      "tkt.verifying": "Verifying your pass…",
      "tkt.verified": "Verified entry pass",
      "tkt.qrAria": "Entry QR code for {expo}",
      "tkt.tipBright": "Increase your screen brightness slightly before scanning at the door.",
      "tkt.tipShot": "You can screenshot this QR code to keep it ready offline at the venue.",
      "tkt.datesLbl": "Dates & hours",
      "tkt.venueLbl": "Venue",
      "tkt.travelLbl": "Getting there",
      "tkt.freeEntry": "Free entry on both days",
      "tkt.appleWallet": "Add to Apple Wallet",
      "tkt.googleWallet": "Save to Google Wallet",
      "tkt.walletOpening": "Opening {wallet}…",
      "tkt.walletUnavailable": "Could not open {wallet}. You can still use the QR code on this page.",
      "tkt.addCal": "Add to calendar",
      "tkt.eventDetails": "Expo details",
      "tkt.privacyNote": "For your privacy, this pass link does not display your name or registration details.",
      "tkt.errBadge": "Pass could not be verified",
      "tkt.errMissingT": "No pass found in this link",
      "tkt.errMissingB": "Open the personal ticket link from your confirmation email, WhatsApp or SMS message. If you have not registered yet, you can create a free pass in one minute.",
      "tkt.errFormatT": "This pass link is incomplete or damaged",
      "tkt.errFormatB": "Part of the pass code is missing or altered. Please open the original link from your confirmation message again, or contact contact@healthtourismexpos.com for help.",
      "tkt.errSigT": "Pass signature is not valid",
      "tkt.errSigB": "This QR pass could not be verified as an authentic ALZ expo ticket. Please use the link sent in your confirmation message or register again.",
      "tkt.errEventT": "This expo is not recognised",
      "tkt.errEventB": "The event linked to this pass is not currently active on this page. Please check your confirmation email or contact contact@healthtourismexpos.com.",
      "tkt.errCryptoT": "Your browser cannot verify this pass",
      "tkt.errCryptoB": "This device or browser does not support WebCrypto verification. Please open this link in a modern browser (Safari, Chrome, Edge or Firefox).",
      "tkt.ctaFreePass": "Get a free pass",
      "tkt.ctaHelp": "Contact ALZ team",
      "tkt.travel.london": "Nearest Underground stations: St. James's Park (4 min walk) and Westminster (5 min walk, step-free).",
      "tkt.travel.dus": "Central Rhine waterfront venue; U-Bahn Tonhalle/Ehrenhof is a 6-minute walk.",
    },
    tr: {
      "tkt.docTitle": "Fuar Biletiniz · ALZ Health Tourism Expos",
      "tkt.breadcrumb": "Sayfa yolu",
      "tkt.crumb": "Fuar bileti",
      "tkt.eyebrow": "Dijital giriş bileti",
      "tkt.title": "QR giriş biletiniz",
      "tkt.lead": "Hızlı giriş için bu bileti fuar kapısında gösterin. Kişisel veri gönderilmeden doğrudan cihazınızda doğrulanır.",
      "tkt.verifying": "Biletiniz doğrulanıyor…",
      "tkt.verified": "Doğrulanmış giriş bileti",
      "tkt.qrAria": "{expo} giriş QR kodu",
      "tkt.tipBright": "Kapıda okutmadan önce telefon ekranınızın parlaklığını artırmanızı öneririz.",
      "tkt.tipShot": "QR'ı ekran görüntüsü olarak saklayabilirsiniz; fuar alanında internet olmadan da okutulabilir.",
      "tkt.datesLbl": "Tarih ve saatler",
      "tkt.venueLbl": "Mekân",
      "tkt.travelLbl": "Ulaşım",
      "tkt.freeEntry": "İki gün boyunca ücretsiz giriş",
      "tkt.appleWallet": "Apple Wallet'a ekle",
      "tkt.googleWallet": "Google Wallet'a kaydet",
      "tkt.walletOpening": "{wallet} açılıyor…",
      "tkt.walletUnavailable": "{wallet} açılamadı. Bu sayfadaki QR kodu kullanabilirsiniz.",
      "tkt.addCal": "Takvime ekle",
      "tkt.eventDetails": "Fuar detayları",
      "tkt.privacyNote": "Gizliliğiniz için bu bilet bağlantısında adınız veya kayıt bilgileriniz gösterilmez.",
      "tkt.errBadge": "Bilet doğrulanamadı",
      "tkt.errMissingT": "Bu bağlantıda bilet bilgisi bulunamadı",
      "tkt.errMissingB": "Onay e-postanızdaki, WhatsApp veya SMS mesajınızdaki bilet bağlantısını açın. Henüz kaydolmadıysanız bir dakikada ücretsiz bilet alabilirsiniz.",
      "tkt.errFormatT": "Bilet bağlantısı eksik veya bozulmuş",
      "tkt.errFormatB": "Bağlantının bir kısmı kesilmiş veya değiştirilmiş görünüyor. Lütfen onay mesajınızdaki bağlantıyı yeniden açın veya contact@healthtourismexpos.com adresinden destek alın.",
      "tkt.errSigT": "Bilet imzası geçerli değil",
      "tkt.errSigB": "Bu QR bilet geçerli bir ALZ fuar bileti olarak doğrulanamadı. Lütfen onay mesajınızdaki bağlantıyı kullanın veya yeni kayıt oluşturun.",
      "tkt.errEventT": "Bilete bağlı fuar bulunamadı",
      "tkt.errEventB": "Bu biletin bağlı olduğu fuar bu sayfada etkin değil. Onay e-postanızı kontrol edin veya contact@healthtourismexpos.com adresinden bize ulaşın.",
      "tkt.errCryptoT": "Tarayıcınız bu bileti doğrulayamıyor",
      "tkt.errCryptoB": "Cihazınız veya tarayıcınız WebCrypto doğrulamasını desteklemiyor. Lütfen bağlantıyı güncel bir tarayıcıda (Safari, Chrome, Edge veya Firefox) açın.",
      "tkt.ctaFreePass": "Ücretsiz bilet alın",
      "tkt.ctaHelp": "ALZ ekibine ulaşın",
      "tkt.travel.london": "En yakın metro istasyonları: St. James's Park (4 dk yürüme) ve Westminster (5 dk, basamaksız erişim).",
      "tkt.travel.dus": "Ren kıyısında merkezi konum; U-Bahn Tonhalle/Ehrenhof durağı 6 dk yürüme mesafesindedir.",
    },
  });

  const B64URL_RE = /^[A-Za-z0-9_-]+$/;
  const TOKEN_RE = /^HTE1\.([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/;
  const KEY_CACHE = new Map();

  function decodeBase64Url(str) {
    if (!B64URL_RE.test(str) || str.length % 4 === 1) return null;
    const pad = str.length % 4 === 0 ? "" : "=".repeat(4 - (str.length % 4));
    const b64 = str.replace(/-/g, "+").replace(/_/g, "/") + pad;
    try {
      const bin = atob(b64);
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
      return out;
    } catch {
      return null;
    }
  }

  async function importVerifyKey(keyId) {
    if (KEY_CACHE.has(keyId)) return KEY_CACHE.get(keyId);
    const jwk = window.HTE_TICKET_KEYS && window.HTE_TICKET_KEYS[keyId];
    if (!jwk) return null;
    const key = await crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "ECDSA", namedCurve: "P-256" },
      false,
      ["verify"],
    );
    KEY_CACHE.set(keyId, key);
    return key;
  }

  async function verifyToken(rawToken) {
    if (!rawToken) return { ok: false, reason: "missing" };
    if (!window.crypto || !window.crypto.subtle) return { ok: false, reason: "crypto" };

    const m = TOKEN_RE.exec(rawToken);
    if (!m) return { ok: false, reason: "format" };

    const payloadBytes = decodeBase64Url(m[1]);
    const sigBytes = decodeBase64Url(m[2]);
    if (!payloadBytes || !sigBytes) return { ok: false, reason: "format" };
    if (payloadBytes.length !== 14 || sigBytes.length !== 64) {
      return { ok: false, reason: "format" };
    }

    const version = payloadBytes[0];
    if (version !== 1) return { ok: false, reason: "format" };

    const eventId = (payloadBytes[1] << 8) | payloadBytes[2];
    const keyId = payloadBytes[13];

    const pubKey = await importVerifyKey(keyId);
    if (!pubKey) return { ok: false, reason: "sig" };

    let validSig = false;
    try {
      validSig = await crypto.subtle.verify(
        { name: "ECDSA", hash: "SHA-256" },
        pubKey,
        sigBytes,
        payloadBytes,
      );
    } catch {
      validSig = false;
    }
    if (!validSig) return { ok: false, reason: "sig" };

    const slug = window.HTE_EVENT_IDS && window.HTE_EVENT_IDS[eventId];
    const event = slug && H.data && H.data.EV ? H.data.EV[slug] : null;
    if (!event) return { ok: false, reason: "event" };

    return { ok: true, token: rawToken, eventId, slug, event };
  }

  const state = {
    result: null,
    walletNotice: null,
  };

  let walletApiScript;

  function loadWalletApi() {
    if (window.HTE_API) return Promise.resolve(window.HTE_API);
    if (walletApiScript) return walletApiScript;
    walletApiScript = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "/assets/js/api-config.js";
      script.onload = () => {
        if (window.HTE_API) resolve(window.HTE_API);
        else { walletApiScript = null; reject(new Error("Wallet API unavailable")); }
      };
      script.onerror = () => {
        walletApiScript = null;
        script.remove();
        reject(new Error("Wallet API unavailable"));
      };
      document.head.appendChild(script);
    });
    return walletApiScript;
  }

  function showWalletStatus(key, provider) {
    state.walletNotice = { key, provider };
    const notice = document.getElementById("tkWalletStatus");
    if (notice) {
      notice.hidden = false;
      notice.textContent = walletStatusText();
    }
  }

  function walletStatusText() {
    if (!state.walletNotice) return "";
    const { key, provider } = state.walletNotice;
    return H.fill(H.t(key), { wallet: provider === "apple" ? "Apple Wallet" : "Google Wallet" });
  }

  function iconSvg(pathD) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${pathD}</svg>`;
  }

  const ICO_CHECK = iconSvg('<circle cx="12" cy="12" r="9"/><path d="m8.2 12.4 2.6 2.6 5.2-5.6"/>');
  const ICO_SUN = iconSvg('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/>');
  const ICO_CAM = iconSvg('<path d="M4 8.5A2 2 0 0 1 6 6.5h2l1.4-2h5.2L16 6.5h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9Z"/><circle cx="12" cy="13" r="3.2"/>');
  const ICO_ALERT = iconSvg('<circle cx="12" cy="12" r="9"/><path d="M12 7.8v5"/><circle cx="12" cy="16.2" r=".8" fill="currentColor"/>');
  const ICO_WALLET = iconSvg('<rect x="3" y="6" width="18" height="13" rx="2.2"/><path d="M3 10h18M15.5 14.5h2"/>');

  function buildQrSvg(text, ariaLabel) {
    if (typeof window.qrcode !== "function") return "";
    const qr = window.qrcode(0, "M");
    qr.addData(text, "Byte");
    qr.make();
    const count = qr.getModuleCount();
    const margin = 4;
    const total = count + margin * 2;
    const parts = [];
    for (let r = 0; r < count; r += 1) {
      let c = 0;
      while (c < count) {
        if (!qr.isDark(r, c)) {
          c += 1;
          continue;
        }
        let run = 1;
        while (c + run < count && qr.isDark(r, c + run)) run += 1;
        parts.push(`M${c + margin} ${r + margin}h${run}v1h-${run}z`);
        c += run;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" role="img" aria-label="${H.esc(ariaLabel)}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#FFFFFF"/><path d="${parts.join("")}" fill="#000000"/></svg>`;
  }

  function render() {
    const root = document.getElementById("tkRoot");
    if (!root || !state.result) return;
    document.title = H.t("tkt.docTitle");

    if (!state.result.ok) {
      const map = {
        missing: ["tkt.errMissingT", "tkt.errMissingB"],
        format: ["tkt.errFormatT", "tkt.errFormatB"],
        sig: ["tkt.errSigT", "tkt.errSigB"],
        event: ["tkt.errEventT", "tkt.errEventB"],
        crypto: ["tkt.errCryptoT", "tkt.errCryptoB"],
      };
      const [tKey, bKey] = map[state.result.reason] || map.sig;
      root.innerHTML = `
        <article class="pg-card tk-error-card" role="alert">
          <span class="tk-error-badge">${ICO_ALERT}<span>${H.esc(H.t("tkt.errBadge"))}</span></span>
          <h2>${H.esc(H.t(tKey))}</h2>
          <p>${H.esc(H.t(bKey))}</p>
          <div class="tk-error-actions">
            <a class="btn btn-cta" href="/free-pass"><span>${H.esc(H.t("tkt.ctaFreePass"))}</span>${H.svg("arrow", "gl")}</a>
            <a class="btn btn-sec" href="/contact"><span>${H.esc(H.t("tkt.ctaHelp"))}</span></a>
          </div>
        </article>
      `;
      return;
    }

    const { token, slug, event } = state.result;
    const expoTitle = H.L(event.edition);
    const datesText = `${H.L(event.dates)} · ${event.hours || "11:00–18:00"}`;
    const travelKey = `tkt.travel.${slug}`;
    const travelText = H.t(travelKey) !== travelKey ? H.t(travelKey) : "";

    const qrAria = H.fill(H.t("tkt.qrAria"), { expo: expoTitle });
    const qrSvg = buildQrSvg(token, qrAria);

    const walletMsg = walletStatusText();

    root.innerHTML = `
      <div class="tk-grid">
        <article class="pg-card tk-qr-card">
          <span class="tk-verified-pill">${ICO_CHECK}<span>${H.esc(H.t("tkt.verified"))}</span></span>
          <div class="tk-qr-frame" id="tkQrFrame">${qrSvg}</div>
          <div class="tk-tips">
            <p class="tk-tip-row">${ICO_SUN}<span>${H.esc(H.t("tkt.tipBright"))}</span></p>
            <p class="tk-tip-row">${ICO_CAM}<span>${H.esc(H.t("tkt.tipShot"))}</span></p>
          </div>
        </article>

        <article class="pg-card tk-info-card">
          <div class="tk-event-head">
            <p class="eyebrow">${H.esc(H.t("tkt.freeEntry"))}</p>
            <h2>${H.esc(expoTitle)}</h2>
          </div>

          <ul class="tk-meta-list">
            <li>
              ${H.svg("calendar", "ico")}
              <div>
                <span class="tk-meta-lbl">${H.esc(H.t("tkt.datesLbl"))}</span>
                <span class="tk-meta-val">${H.esc(datesText)}</span>
              </div>
            </li>
            <li>
              ${H.svg("pin", "ico")}
              <div>
                <span class="tk-meta-lbl">${H.esc(H.t("tkt.venueLbl"))}</span>
                <span class="tk-meta-val">${H.esc(event.venue)}</span>
                <span class="tk-meta-sub">${H.esc(event.addr)}</span>
              </div>
            </li>
            ${
              travelText
                ? `<li>
                    ${H.svg("arrow", "ico")}
                    <div>
                      <span class="tk-meta-lbl">${H.esc(H.t("tkt.travelLbl"))}</span>
                      <span class="tk-meta-sub">${H.esc(travelText)}</span>
                    </div>
                  </li>`
                : ""
            }
          </ul>

          <div class="tk-actions">
            <div class="tk-wallet-row">
              <button type="button" class="btn btn-sec tk-wallet-btn" data-wallet="apple" aria-describedby="tkWalletStatus">
                ${ICO_WALLET}
                <span>${H.esc(H.t("tkt.appleWallet"))}</span>
              </button>
              <button type="button" class="btn btn-sec tk-wallet-btn" data-wallet="google" aria-describedby="tkWalletStatus">
                ${ICO_WALLET}
                <span>${H.esc(H.t("tkt.googleWallet"))}</span>
              </button>
            </div>

            <p id="tkWalletStatus" class="tk-wallet-status" role="status" aria-live="polite"${walletMsg ? "" : " hidden"}>${H.esc(walletMsg)}</p>

            <div class="tk-secondary-row">
              <button type="button" class="btn btn-cta" data-ics="${H.esc(slug)}">
                ${H.svg("calPlus", "ico")}
                <span>${H.esc(H.t("tkt.addCal"))}</span>
              </button>
              <a class="btn btn-sec" href="/event?id=${encodeURIComponent(slug)}">
                <span>${H.esc(H.t("tkt.eventDetails"))}</span>
                ${H.svg("arrow", "gl")}
              </a>
            </div>
          </div>

          <p class="tk-privacy-note">${H.esc(H.t("tkt.privacyNote"))}</p>
        </article>
      </div>
    `;

    root.querySelectorAll("[data-wallet]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const provider = btn.dataset.wallet === "google" ? "google" : "apple";
        showWalletStatus("tkt.walletOpening", provider);
        btn.disabled = true;
        try {
          const api = await loadWalletApi();
          if (state.result?.token !== token) return;
          const url = new URL(`/v1/wallet/${provider}`, api.baseUrl);
          url.searchParams.set("t", token);
          window.location.assign(url.href);
        } catch {
          showWalletStatus("tkt.walletUnavailable", provider);
        } finally {
          btn.disabled = false;
        }
      });
    });
  }

  async function boot() {
    const raw = location.hash ? location.hash.slice(1).trim() : "";
    state.walletNotice = null;
    state.result = await verifyToken(raw);
    render();
  }

  H.onLang(render);
  window.addEventListener("hashchange", () => {
    void boot();
  });
  void boot();
})();
