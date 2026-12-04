/*
 * Public ECDSA P-256 verification keys for client-side QR pass verification (MIMARI §6-§7).
 * Only public keys (verify-only JWK) live here — private signing keys never leave the API Worker secret store.
 * Key #1 matches platform/packages/shared/test-vectors/qr.json for local & staging verification.
 */
(() => {
  "use strict";

  window.HTE_TICKET_KEYS = {
    1: {
      kty: "EC",
      crv: "P-256",
      x: "bLgP4-G_KzfbdvnmvXvAoULr_H3STwq9LHP7w2A8udA",
      y: "Jufk4tTwSHLL6MGjeGL6XNAfsLwlwdH9KJkw_jhQvis",
      ext: true,
      key_ops: ["verify"],
    },
  };
})();
