// Bargain Beacon — page wiring: search, category / store / discount
// filters and sorting, all client-side over the data in deals.js.

import { DEALS, OFFERS, STORES, CATEGORIES, CHECKED_DATE } from "./deals.js";
import { discountPct, savedAmount } from "./verdicts.js";
import { renderDeals, renderTopPicks, renderTopSavings, renderOffers, renderStats } from "./render.js";

const state = { q: "", category: "All", store: "All", minPct: 0, sort: "pct" };

const grid = document.getElementById("deals");
const countEl = document.getElementById("count");
const emptyEl = document.getElementById("empty");

function applyFilters() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.minPct) return false;
    if (q && !(d.product + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === "pct") list.sort((a, b) => discountPct(b) - discountPct(a));
  if (state.sort === "price") list.sort((a, b) => a.sale - b.sale);
  if (state.sort === "save") list.sort((a, b) => savedAmount(b) - savedAmount(a));
  renderDeals(list, grid);
  countEl.textContent = list.length + " deal" + (list.length === 1 ? "" : "s") + " shown";
  emptyEl.hidden = list.length !== 0;
  return list;
}

function buildControls() {
  const catRow = document.getElementById("categories");
  ["All", ...CATEGORIES].forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (c === "All" ? " active" : "");
    b.textContent = c;
    b.addEventListener("click", () => {
      state.category = c;
      catRow.querySelectorAll(".chip").forEach((x) => x.classList.toggle("active", x === b));
      applyFilters();
    });
    catRow.appendChild(b);
  });

  const storeSel = document.getElementById("store");
  ["All", ...STORES].forEach((s) => {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s === "All" ? "All stores" : s;
    storeSel.appendChild(o);
  });
  storeSel.addEventListener("change", () => { state.store = storeSel.value; applyFilters(); });

  const pctSel = document.getElementById("minpct");
  pctSel.addEventListener("change", () => { state.minPct = Number(pctSel.value); applyFilters(); });

  const sortSel = document.getElementById("sort");
  sortSel.addEventListener("change", () => { state.sort = sortSel.value; applyFilters(); });

  document.getElementById("search").addEventListener("input", (e) => {
    state.q = e.target.value;
    applyFilters();
  });
}

buildControls();
renderStats(DEALS, document.getElementById("stats"));
renderTopPicks(DEALS, document.getElementById("picks"));
renderTopSavings(DEALS, document.getElementById("savings-picks"));
renderOffers(OFFERS, document.getElementById("offers"));
document.getElementById("checked").textContent = "Prices checked " + CHECKED_DATE + " (SGT)";
applyFilters();
