# Pörssisähkö hinta – Finnish electricity price toolbar badge

A small browser extension (Firefox MV3; Chrome build in `chrome/`) that shows the current Finnish spot electricity price (c/kWh incl. VAT) on the toolbar badge, with today's and tomorrow's cheapest hours in the popup.

- Data: public API of [porssisahko.net](https://porssisahko.net) (`api.porssisahko.net`); the only permission requested is `alarms` plus that host.
- No tracking, no accounts, no data collected.
- Load unpacked: Firefox `about:debugging` → Load Temporary Add-on → `manifest.json`; Chrome `chrome://extensions` → Developer mode → Load unpacked → `chrome/`.

More Finnish tools: https://laskurit.marginnotes.me (calculators) · https://gigs.marginnotes.me (security-header / SSL / email-auth checkers).

MIT licensed. Not affiliated with porssisahko.net.

## Userscript

`userscript/sahko-badge.user.js` shows the current spot price as a corner pill on Finnish energy sites (Tampermonkey/Violentmonkey). No tracking.

## Userscript version

[Install](https://raw.githubusercontent.com/wiks-sq/sahko-badge/main/userscript/sahko-badge.user.js) with Tampermonkey or Violentmonkey (click the link with the extension enabled).

Telegram: [Pörssisähkö-botti](https://t.me/porssisahko_hinta_bot) — free Finnish spot price alerts (today/tomorrow, cheapest hours, your own price threshold).

---

Free and open source. If it saves you time, you can [buy me a coffee](https://buymeacoffee.com/wikssq) ☕
