// Rendering for the deal finder: deal cards, the deal detail view and the
// result summary. Builds DOM nodes with textContent where the text comes
// from data, and only the small, fixed markup below is set as HTML.

import { CHECKED_AT, DEALS, VERDICTS, discountPct, money, savedAmount } from "./deals.js";

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function verdictBadge(deal) {
  const badge = el("span", "verdict verdict-" + deal.verdict, VERDICTS[deal.verdict].label);
  badge.title = deal.evidence;
  return badge;
}

function storeLink(deal, label) {
  const a = document.createElement("a");
  a.className = "store-link";
  a.href = deal.url;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = label || "View at " + deal.store + " →";
  return a;
}

export function dealCard(deal) {
  const card = el("article", "card");
  const top = el("div", "card-top");
  top.append(el("span", "tag", deal.category), el("span", "store", deal.store));
  card.append(top);

  const title = el("h3", "card-title");
  const titleLink = document.createElement("a");
  titleLink.href = "#/deal/" + deal.id;
  titleLink.textContent = deal.product;
  title.append(titleLink);
  card.append(title);
  card.append(el("p", "card-blurb", deal.blurb));

  const prices = el("div", "prices");
  const sale = el("span", "sale", money(deal.sale));
  const usual = el("span", "usual", money(deal.usual));
  const save = el("span", "save", "Save " + money(savedAmount(deal)) + " · " + discountPct(deal) + "% off");
  prices.append(sale, usual, save);
  card.append(prices);

  card.append(verdictBadge(deal));

  const meta = el("p", "card-meta", "Checked " + CHECKED_AT + " · Source: " + deal.sourceName);
  card.append(meta);

  const actions = el("div", "card-actions");
  actions.append(storeLink(deal));
  const details = document.createElement("a");
  details.className = "details-link";
  details.href = "#/deal/" + deal.id;
  details.textContent = "Why this is a deal";
  actions.append(details);
  card.append(actions);
  return card;
}

export function dealDetail(deal) {
  const wrap = el("section", "detail");
  const back = document.createElement("a");
  back.className = "back-link";
  back.href = "#/";
  back.textContent = "← All deals";
  wrap.append(back);

  const head = el("div", "detail-head");
  head.append(el("span", "tag", deal.category), el("span", "store", deal.store));
  wrap.append(head);
  wrap.append(el("h2", "detail-title", deal.product));
  wrap.append(el("p", "detail-blurb", deal.blurb));

  const prices = el("div", "prices detail-prices");
  prices.append(
    el("span", "sale", money(deal.sale)),
    el("span", "usual", money(deal.usual)),
    el("span", "save", "Save " + money(savedAmount(deal)) + " · " + discountPct(deal) + "% off"),
  );
  wrap.append(prices);
  wrap.append(verdictBadge(deal));

  const verdictBox = el("div", "verdict-box");
  verdictBox.append(el("h3", null, "Is it really a deal?"));
  verdictBox.append(el("p", null, deal.evidence));
  wrap.append(verdictBox);

  const facts = el("dl", "facts");
  const addFact = (term, value) => {
    facts.append(el("dt", null, term), el("dd", null, value));
  };
  addFact("Store", deal.store);
  addFact("Sale price", money(deal.sale));
  addFact("Usual price", money(deal.usual));
  addFact("You save", money(savedAmount(deal)) + " (" + discountPct(deal) + "%)");
  addFact("Price checked", CHECKED_AT);
  addFact("Price source", deal.sourceName);
  wrap.append(facts);

  const actions = el("div", "card-actions detail-actions");
  actions.append(storeLink(deal, "Buy at " + deal.store + " →"));
  const source = document.createElement("a");
  source.className = "details-link";
  source.href = deal.sourceUrl;
  source.target = "_blank";
  source.rel = "noopener";
  source.textContent = "Read the source";
  actions.append(source);
  wrap.append(actions);
  return wrap;
}

export function findDeal(id) {
  return DEALS.find((deal) => deal.id === id) || null;
}

export function renderSummary(list, total) {
  const line = el("p", "summary");
  if (list.length === 0) {
    line.textContent = "No deals match those filters. Try clearing the search or lowering the minimum discount.";
  } else if (list.length === total) {
    line.textContent =
      "Showing all " + total + " verified Black Friday deals — sorted best first.";
  } else {
    line.textContent =
      "Showing " + list.length + " of " + total + " verified deals.";
  }
  return line;
}
