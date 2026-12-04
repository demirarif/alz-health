/*
 * Shared API endpoint, event/topic mappings, idempotency UUID generator and
 * explicit Cloudflare Turnstile widget loader for site forms (T08).
 */
(() => {
  "use strict";

  const LOCAL_HOSTS = new Set(["127.0.0.1", "localhost"]);
  const LOCAL_TEST_SITE_KEY = "1x00000000000000000000AA";
  // Staging Turnstile public site key (Vercel preview / demo; never put secret keys here).
  const STAGING_SITE_KEY = "";
  // Production Turnstile public site key (set before live launch; never put secret keys here).
  const PRODUCTION_SITE_KEY = "";
  const TURNSTILE_SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

  function resolveEnvironment(hostname) {
    const host = String(hostname || "").toLowerCase();
    if (LOCAL_HOSTS.has(host)) return "local";
    if (host.endsWith(".vercel.app")) return "staging";
    return "production";
  }

  const environment = resolveEnvironment(location.hostname);
  const isLocal = environment === "local";
  const isStaging = environment === "staging";

  function resolveBaseUrl(hostname = location.hostname) {
    if (typeof window.__HTE_API_BASE__ === "string" && window.__HTE_API_BASE__.trim()) {
      return window.__HTE_API_BASE__.trim().replace(/\/+$/, "");
    }
    const env = resolveEnvironment(hostname);
    if (env === "local") return "http://127.0.0.1:8787";
    if (env === "staging") return "https://api-staging.healthtourismexpos.com";
    return "https://api.healthtourismexpos.com";
  }

  function resolveTurnstileSiteKey(hostname = location.hostname) {
    if (typeof window.__HTE_TURNSTILE_SITEKEY__ === "string") {
      return window.__HTE_TURNSTILE_SITEKEY__.trim();
    }
    const meta = document.querySelector('meta[name="hte-turnstile-sitekey"]');
    if (meta && meta.content && meta.content.trim()) {
      return meta.content.trim();
    }
    const env = resolveEnvironment(hostname);
    if (env === "local") return LOCAL_TEST_SITE_KEY;
    if (env === "staging") return STAGING_SITE_KEY;
    return PRODUCTION_SITE_KEY;
  }

  function newIdempotencyKey() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    const bytes = new Uint8Array(16);
    if (window.crypto && typeof window.crypto.getRandomValues === "function") {
      window.crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < 16; i += 1) bytes[i] = Math.floor(Math.random() * 256);
    }
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }

  let scriptPromise = null;
  function loadTurnstileApi() {
    if (window.turnstile && typeof window.turnstile.render === "function") {
      return Promise.resolve(window.turnstile);
    }
    if (scriptPromise) return scriptPromise;
    scriptPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-hte-turnstile="1"]');
      if (existing) {
        existing.addEventListener("load", () => {
          if (window.turnstile) resolve(window.turnstile);
          else reject(new Error("turnstile_unavailable"));
        });
        existing.addEventListener("error", () => reject(new Error("turnstile_script_failed")));
        return;
      }
      const script = document.createElement("script");
      script.src = TURNSTILE_SCRIPT_URL;
      script.async = true;
      script.defer = true;
      script.dataset.hteTurnstile = "1";
      script.onload = () => {
        if (window.turnstile && typeof window.turnstile.render === "function") {
          resolve(window.turnstile);
        } else {
          scriptPromise = null;
          reject(new Error("turnstile_unavailable"));
        }
      };
      script.onerror = () => {
        scriptPromise = null;
        script.remove();
        reject(new Error("turnstile_script_failed"));
      };
      document.head.appendChild(script);
    });
    return scriptPromise;
  }

  function mountTurnstile(container, options) {
    const sitekey = resolveTurnstileSiteKey();
    const action = options.action;
    const language = options.language === "tr" ? "tr" : "en";
    let token = "";
    let widgetId = null;
    let disposed = false;

    container.dataset.action = action;
    container.innerHTML = "";

    const api = {
      configured: Boolean(sitekey),
      getToken() {
        return token;
      },
      reset() {
        token = "";
        if (widgetId !== null && window.turnstile && typeof window.turnstile.reset === "function") {
          try {
            window.turnstile.reset(widgetId);
          } catch {
            // ignore
          }
        }
      },
      remove() {
        disposed = true;
        token = "";
        if (widgetId !== null && window.turnstile && typeof window.turnstile.remove === "function") {
          try {
            window.turnstile.remove(widgetId);
          } catch {
            // ignore
          }
        }
        widgetId = null;
        container.innerHTML = "";
      },
    };

    if (!sitekey) {
      if (typeof options.onError === "function") options.onError("config_missing");
      return api;
    }

    loadTurnstileApi()
      .then((turnstile) => {
        if (disposed || !document.contains(container)) return;
        widgetId = turnstile.render(container, {
          sitekey,
          action,
          language,
          ...(options.size ? { size: options.size } : {}),
          theme: "light",
          callback(nextToken) {
            token = String(nextToken || "");
            if (typeof options.onToken === "function") options.onToken(token);
          },
          "expired-callback"() {
            token = "";
            if (typeof options.onExpired === "function") options.onExpired();
          },
          "error-callback"() {
            token = "";
            if (typeof options.onError === "function") options.onError("widget_error");
          },
        });
      })
      .catch(() => {
        if (disposed) return;
        token = "";
        if (typeof options.onError === "function") options.onError("script_failed");
      });

    return api;
  }

  async function postJson(path, payload) {
    const url = `${resolveBaseUrl()}${path}`;
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }
      return { ok: response.ok, status: response.status, data, networkError: false };
    } catch {
      return { ok: false, status: 0, data: null, networkError: true };
    }
  }

  window.HTE_API = {
    get baseUrl() {
      return resolveBaseUrl();
    },
    get turnstileSiteKey() {
      return resolveTurnstileSiteKey();
    },
    environment,
    isLocal,
    isStaging,
    resolveEnvironment,
    resolveBaseUrl,
    resolveTurnstileSiteKey,
    eventSlugs: {
      london: "london-2027",
      dus: "dusseldorf-2027",
    },
    contactKinds: {
      general: "general",
      visitor: "visitor",
      exhibit: "exhibitor",
      b2b: "b2b",
    },
    newIdempotencyKey,
    mountTurnstile,
    postJson,
  };
})();
