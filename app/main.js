// Wiring for the deal finder: builds the filter controls, re-renders the
// deal grid on every change, and routes between the grid (#/) and a single
// deal's detail view (#/deal/<id>). All state lives in one object.

import { CATEGORIES, CHECKED_NOTE, DEALS, STORES, money } from "./deals.js";
import { SORTS, applyFilters, emptyState, totalSavings } from "./filters.js";
import { dealCard, dealDetail, findDeal, renderSummary } from "./render.js";

const state = emptyState();
const grid = document.getElementById("grid");
const summary = document.getElementById("summary");
const detailHost = document.getElementById("detail");
const controls = document.getElementById("controls");

function option(value, label) {
  const opt = document.createElement("option");
  opt.value = value;
  opt.textContent = label;
  return opt;
}

function buildControls() {
  const search = document.getElementById("search");
  search.addEventListener("input", () => {
    state.query = search.value;
    renderGrid();
  });

  const category = document.getElementById("category");
  category.append(option("All", "All categories"));
  for (const name of CATEGORIES) category.append(option(name, name));
  category.addEventListener("change", () => {
    state.category = category.value;
    renderGrid();
  });

  const store = document.getElementById("store");
  store.append(option("All", "All stores"));
  for (const name of STORES) store.append(option(name, name));
  store.addEventListener("change", () => {
    state.store = store.value;
    renderGrid();
  });

  const discount = document.getElementById("discount");
  for (const pct of [0, 20, 30, 40, 50]) {
    discount.append(option(String(pct), pct === 0 ? "Any discount" : pct + "% off or more"));
  }
  discount.addEventListener("change", () => {
    state.minDiscount = Number(discount.value);
    renderGrid();
  });

  const sort = document.getElementById("sort");
  for (const [value, label] of Object.entries(SORTS)) sort.append(option(value, label));
  sort.addEventListener("change", () => {
    state.sort = sort.value;
    renderGrid();
  });

  document.getElementById("clear-filters").addEventListener("click", () => {
    Object.assign(state, emptyState());
    search.value = "";
    category.value = "All";
    store.value = "All";
    discount.value = "0";
    sort.value = "best-first";
    renderGrid();
  });
}

function renderGrid() {
  const list = applyFilters(state);
  grid.replaceChildren(...list.map(dealCard));
  summary.replaceChildren(renderSummary(list, DEALS.length));
  detailHost.replaceChildren();
  detailHost.hidden = true;
  controls.hidden = false;
  grid.hidden = false;
}

function renderRoute() {
  const hash = window.location.hash;
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = findDeal(match[1]);
    if (deal) {
      controls.hidden = true;
      grid.hidden = true;
      summary.replaceChildren();
      detailHost.replaceChildren(dealDetail(deal));
      detailHost.hidden = false;
      window.scrollTo(0, 0);
      return;
    }
  }
  renderGrid();
}

function renderStats() {
  const savings = totalSavings(DEALS);
  document.getElementById("stat-deals").textContent = String(DEALS.length);
  document.getElementById("stat-savings").textContent = money(savings);
  document.getElementById("stat-stores").textContent = String(STORES.length);
  document.getElementById("checked-note").textContent = CHECKED_NOTE;
}

buildControls();
renderStats();
window.addEventListener("hashchange", renderRoute);
renderRoute();
