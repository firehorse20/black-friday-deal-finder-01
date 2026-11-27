// Bargain Beacon — renders deal cards, top picks and storewide offers
// into the page. No network calls: everything comes from deals.js.

import { discountPct, savedAmount, verdictFor, money, moneyShort } from "./verdicts.js";
import { CHECKED_AT } from "./deals.js";

function initials(text) {
  return text.split(/\s+/).filter(Boolean).slice(0, 2)
    .map((w) => w[0].toUpperCase()).join("");
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function cardHtml(deal) {
  const pct = discountPct(deal);
  const v = verdictFor(deal);
  return (
    '<article class="card" data-id="' + esc(deal.id) + '">' +
    '<div class="card-top"><span class="tile" aria-hidden="true">' + esc(initials(deal.product)) + '</span>' +
    '<span class="store-badge">' + esc(deal.store) + '</span></div>' +
    '<h3 class="card-name">' + esc(deal.product) + '</h3>' +
    '<p class="card-cat">' + esc(deal.category) + '</p>' +
    '<div class="price-row"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual"><s>' + money(deal.usual) + '</s></span>' +
    '<span class="pct">-' + pct + '%</span></div>' +
    '<p class="save">You save ' + moneyShort(savedAmount(deal)) + '</p>' +
    '<p class="verdict ' + v.cls + '">' + esc(v.label) + '</p>' +
    '<p class="why">' + esc(v.why) + ' ' + esc(deal.note) + '</p>' +
    '<p class="meta">Checked ' + esc(CHECKED_AT) + ' · ' + esc(deal.source) + '</p>' +
    '<a class="cta" href="' + esc(deal.url) + '" target="_blank" rel="noopener">View at ' + esc(deal.store) + ' &rarr;</a>' +
    '</article>'
  );
}

export function renderDeals(list, el) {
  el.innerHTML = list.map(cardHtml).join("");
}

export function renderTopPicks(list, el) {
  const top = [...list].sort((a, b) => discountPct(b) - discountPct(a)).slice(0, 5);
  el.innerHTML = top.map((deal, i) => {
    const pct = discountPct(deal);
    return '<li class="pick"><span class="pick-rank">#' + (i + 1) + '</span>' +
      '<span class="pick-name">' + esc(deal.product) + '</span>' +
      '<span class="pick-store">' + esc(deal.store) + '</span>' +
      '<span class="pick-price">' + money(deal.sale) + ' <s>' + money(deal.usual) + '</s></span>' +
      '<span class="pick-pct">-' + pct + '%</span></li>';
  }).join("");
}

// Top 5 by dollars saved, not by percent: a 68% cut on a $30 game saves
// less than a 30% cut on a $2,500 TV, and shoppers care about the dollars.
export function renderTopSavings(list, el) {
  const top = [...list].sort((a, b) => savedAmount(b) - savedAmount(a)).slice(0, 5);
  el.innerHTML = top.map((deal, i) => {
    const saved = savedAmount(deal);
    return '<li class="pick"><span class="pick-rank">#' + (i + 1) + '</span>' +
      '<span class="pick-name">' + esc(deal.product) + '</span>' +
      '<span class="pick-store">' + esc(deal.store) + '</span>' +
      '<span class="pick-price">' + money(deal.sale) + ' <s>' + money(deal.usual) + '</s></span>' +
      '<span class="pick-pct">-' + moneyShort(saved) + '</span></li>';
  }).join("");
}

export function renderOffers(offers, el) {
  el.innerHTML = offers.map((o) =>
    '<li class="offer"><span class="offer-store">' + esc(o.store) + '</span>' +
    '<span class="offer-text">' + esc(o.text) + '</span>' +
    (o.code ? '<span class="offer-code">Code: ' + esc(o.code) + '</span>' : '') +
    '<span class="offer-until">Ends ' + esc(o.until) + '</span></li>'
  ).join("");
}

export function renderStats(list, el) {
  const totalSaved = list.reduce((s, d) => s + savedAmount(d), 0);
  const best = Math.max(...list.map(discountPct));
  el.innerHTML =
    '<div class="stat"><strong>' + list.length + '</strong><span>verified deals</span></div>' +
    '<div class="stat"><strong>' + new Set(list.map((d) => d.store)).size + '</strong><span>stores</span></div>' +
    '<div class="stat"><strong>-' + best + '%</strong><span>deepest cut</span></div>' +
    '<div class="stat"><strong>' + moneyShort(totalSaved) + '</strong><span>total savings</span></div>';
}
