// ==UserScript==
// @name         Pörssisähkö hinta nyt (Finnish spot price pill)
// @namespace    https://github.com/wiks-sq/sahko-badge
// @version      1.0.0
// @description  Small corner pill showing the current Finnish spot electricity price (c/kWh incl. VAT) on Finnish energy sites. Data from api.porssisahko.net, refreshed every 5 min. No tracking, no accounts.
// @author       wiks-sq
// @license      MIT
// @match        https://porssisahko.net/*
// @match        https://www.helen.fi/*
// @match        https://www.fortum.com/fi/*
// @match        https://www.oomi.fi/*
// @match        https://www.vattenfall.fi/*
// @match        https://www.fingrid.fi/*
// @homepageURL  https://github.com/wiks-sq/sahko-badge
// @supportURL   https://github.com/wiks-sq/sahko-badge/issues
// @connect      api.porssisahko.net
// @grant        GM_xmlhttpRequest
// ==/UserScript==

(function () {
  'use strict';
  // To show the pill on other sites: Tampermonkey/Violentmonkey > this script > Settings > User matches.
  const URL_ = 'https://api.porssisahko.net/v2/latest-prices.json';
  const fmt = v => (Math.round(v * 10) / 10).toFixed(1).replace('.', ',');
  const pill = document.createElement('a');
  pill.href = 'https://github.com/wiks-sq/sahko-badge';
  pill.target = '_blank'; pill.rel = 'noopener';
  pill.textContent = '… c/kWh';
  pill.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:2147483647;padding:6px 10px;border-radius:14px;color:#fff;background:#555;font:600 13px system-ui,sans-serif;text-decoration:none;box-shadow:0 1px 6px #0005';
  document.body.appendChild(pill);
  function apply(text) {
    const j = JSON.parse(text), now = Date.now();
    const c = j.prices.map(p => ({ price: p.price, s: Date.parse(p.startDate), e: Date.parse(p.endDate) }))
      .find(p => p.s <= now && now <= p.e);
    if (!c) return;
    pill.textContent = 'Sähkö nyt ' + fmt(c.price) + ' c/kWh';
    pill.title = 'Pörssisähkö nyt, sis. alv. Lähde: porssisahko.net';
    pill.style.background = c.price < 5 ? '#1a7f37' : c.price < 12 ? '#9a6700' : '#c62828';
  }
  function update() {
    GM_xmlhttpRequest({ method: 'GET', url: URL_, onload: r => { try { apply(r.responseText); } catch (e) {} } });
  }
  update();
  setInterval(update, 5 * 60 * 1000);
})();
