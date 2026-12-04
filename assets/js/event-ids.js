/*
 * Compact numeric event_id (from 14-byte QR payload) -> site event slug map (window.HTE.data.EV).
 * 1: London 2027 (seeded default), 2: Düsseldorf 2027.
 * WARNING (pre-launch): Remove test mapping `7: "london"` (packages/shared/test-vectors/qr.json fixture) before production deploy.
 */
(() => {
  "use strict";

  window.HTE_EVENT_IDS = {
    1: "london",
    2: "dus",
    // TODO(pre-launch): Delete test-vector event_id 7 before going live.
    7: "london",
  };
})();
