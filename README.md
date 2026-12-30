# Xgo Speck Cipher Lab v1000.0

**Price: A$20/month subscription — By Joel Garland / Xgo — © 2026 All Rights Reserved (see LICENSE).**

An original educational app about the Speck/Simon lightweight cipher
controversy: NSA-designed ciphers, rejected for inclusion in international
standards, added to then removed from the Linux kernel.

## What it does

- The full story and timeline (2013 publication → 2017 standards rejection →
  2018 Linux kernel removal), and why trust matters in cryptography
- Block/key size explorer for all 10 Speck variants
- Toy round visualiser (rotate/add/XOR on 16-bit words) — clearly labelled
  **NOT for real encryption**
- Cipher comparison: AES-GCM and ChaCha20-Poly1305 (recommended) vs
  Speck/Simon (avoid for real data) vs home-made ciphers (never)
- Choose-safe-encryption checklist with score
- 5-question quiz, printable report, settings

## Honest limits

- Educational simulator only. The visualiser does not implement Speck and
  protects nothing. Never use it for real data.
- No public backdoor in Speck has been demonstrated; the lab teaches the
  trust/provenance lesson accurately, without claiming one exists.
- For real protection use AES-GCM or ChaCha20-Poly1305 through a
  well-reviewed library. Never roll your own cipher.
- No network calls, no accounts, no data leaves the page.

## Run it

Open `index.html` in any browser. Phone-first (375px), dark red terminal
style, left-hand scrolling icon rail.

## Tests

`node test.js` — 90+ checks.

## Permission

Ask first before coding. Pull request only, at least one approval from Joel
(@xgo-dotcom), Joel merges only. See CONTRIBUTING.md.

## New specifications v1000.0

Upgraded locally to the Xgo new specifications (28 Dec 2026): v1000.0
label visible in-app, left-hand scrolling icon rail with every button
working (active page marked for assistive tech), phone-first layout
with everything in line and no horizontal overflow at 390px, dark
terminal design, honest demo limits in-app and below, and
local/offline-first privacy — no network calls, your data stays on
this device.

### How to use

1. Open `index.html` in any browser (phone-first; use the left-hand scrolling icon rail to move between pages).
2. Read the story and timeline: 2013 publication, 2017 standards rejection, 2018 Linux kernel removal.
3. Explore all 10 Speck block/key sizes, then step through the toy rounds to watch diffusion.
4. Compare AES-GCM and ChaCha20-Poly1305 with Speck/Simon, tick the safe-encryption checklist, try the quiz and print the report.

### Honest limits

Educational simulator only — no real encryption, no network calls, no data leaves this page. The round visualiser is a toy and must never protect real data; no public backdoor in Speck has been demonstrated, but trust was not earned. For real protection use AES-GCM or ChaCha20-Poly1305 through a well-reviewed library; never roll your own cipher.

### Guide and promo

In the GitHub package, see the step-by-step guide picture
`guide.png` and the short promo video `promo.mp4` — they show what
this package does before you open it.

### Permission rules and licence

Ask first: open an issue and get permission before coding on this
project. Pull request only — no direct pushes — with at least one
approval, and moelzy merges. All Rights Reserved © 2026 Joel
Garland / Xgo — do not copy, redistribute or use commercially
without permission (see `LICENSE`).

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.

## Files (17 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support and help

For support or help with this package, contact Xgo through the place you bought or downloaded it from, and say which package and version (v1000.0) you are using and what happened. Never send your password, card details or one-time codes to anyone — Xgo will never ask for them. Payment help and cancellations are handled safely inside Stripe (or PayPal once live) through the checkout link in the app where shown, not by bank transfer, gift card or code. Code changes are ask-first and pull-request only, need moelzy's approval, and only moelzy merges.

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Speck Cipher Lab uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: An original educational app about the Speck/Simon lightweight cipher controversy: NSA-designed ciphers,….
