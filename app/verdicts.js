// Bargain Beacon — the "is it really a deal" verdict.
// A verdict is computed from the discount alone, never from a claim
// the store did not make. Deep cuts on current models are real deals;
// small cuts on brand-new hardware are routine sales, however loud
// the banner is.

export function discountPct(deal) {
  if (!deal.usual || deal.usual <= deal.sale) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function savedAmount(deal) {
  return Math.max(0, deal.usual - deal.sale);
}

// label, short evidence rule, and the CSS class for the badge.
export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (pct >= 55) {
    return { label: "True bargain", cls: "v-bargain",
      why: pct + "% off the store's usual price — a rare, deep cut." };
  }
  if (pct >= 40) {
    return { label: "Strong price", cls: "v-strong",
      why: pct + "% off — well below the usual price." };
  }
  if (pct >= 25) {
    return { label: "Good deal", cls: "v-good",
      why: pct + "% off — a solid saving on a current model." };
  }
  if (pct >= 15) {
    return { label: "Fair deal", cls: "v-fair",
      why: pct + "% off — worth it if you already wanted it." };
  }
  return { label: "Routine sale", cls: "v-routine",
    why: "Only " + pct + "% off — a small cut; the saving is real but modest." };
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(n) {
  if (n >= 1000) return "$" + Math.round(n).toLocaleString("en-US");
  return money(n);
}
