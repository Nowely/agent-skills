# Corrected report verification

PASS for focused correction. Headless Playwright Chromium opened the actual `review-corrected.html#summary/route7` in a fresh context. `tmp/corrected-browser.mjs` exited 0, with its observations in `tmp/corrected-browser-receipt.json`; no page errors.

The rendered graph omits 4→8, 5→8 and 7→8, and retains 2→8 labelled as a separate malformed-file fixture (BAD, ok, exit 1). Node 4 identifies short deletion, 0 lost and exit 0; node 8 identifies the malformed-file outcome. These are no longer connected as one execution.

The downloaded JSON export names record SHA-256 `2a9b42bdf86f5d7894f89c5a1cbec1bfc24c0f52798c5424301b6b76d55c5873`, diff SHA-256 `dc866aad6f1aedf15b30e009f3e59b5136e12669a6789e931b1dab8b94adf758`, head `08ee1d47fc938c27c31a90d1657d6380e5f92825`, and 21 open items. File SHA-256 for corrected HTML is `8e51f68db21330fde0214db373ae93eb7966770a80b7d6d40ecb5f1dde787f2d`; measured original HTML/JSON hashes still match `final-receipt.json`.

A deep JSON comparison established the only changes from measured `review.json` are removal of those three links and appending one challenge. Consequently the previously checked record facts and limitations remain unchanged; this focused pass does not repeat the full browser and evidence review in `final-verification.md`. The correction is outside the measured run as stated in `correction-receipt.json`.
