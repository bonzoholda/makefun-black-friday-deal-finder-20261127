// Search, filter and sort logic for the deal finder. Pure functions over
// the DEALS array: given a state object they return the deals to show, in
// the order to show them. Nothing here touches the DOM.

import { DEALS, discountPct, savedAmount } from "./deals.js";

export const SORTS = {
  "best-first": "Best first (verdict, then discount)",
  "discount-desc": "Biggest discount %",
  "savings-desc": "Biggest saving in $",
  "price-asc": "Lowest price",
  "price-desc": "Highest price",
};

const VERDICT_RANK = { "new-low": 0, strong: 1, caution: 2 };

export function emptyState() {
  return { query: "", category: "All", store: "All", minDiscount: 0, sort: "best-first" };
}

export function applyFilters(state) {
  const q = state.query.trim().toLowerCase();
  let list = DEALS.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountPct(deal) < state.minDiscount) return false;
    if (q) {
      const hay = (deal.product + " " + deal.blurb + " " + deal.category + " " + deal.store).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  switch (state.sort) {
    case "discount-desc":
      list.sort((a, b) => discountPct(b) - discountPct(a));
      break;
    case "savings-desc":
      list.sort((a, b) => savedAmount(b) - savedAmount(a));
      break;
    case "price-asc":
      list.sort((a, b) => a.sale - b.sale);
      break;
    case "price-desc":
      list.sort((a, b) => b.sale - a.sale);
      break;
    default:
      list.sort(
        (a, b) =>
          VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountPct(b) - discountPct(a),
      );
  }
  return list;
}

export function totalSavings(list) {
  return list.reduce((sum, deal) => sum + savedAmount(deal), 0);
}
