// Nusantara Numbers — router and interaction.
//
// Hash routing (#/, #/economy, #/people, #/compare, #/data) so every page is
// a plain link and the back button works. All clicks are handled by one
// delegated listener: the compare indicator buttons, the economy chart
// toggle, and the data-table sort buttons. After each render the page sets
// window.__shotReady = true, which the screenshot tool waits for.

import { viewOverview, viewEconomy, viewPeople, viewCompare, viewData } from "./views.js";

const ROUTES = {
  "/": { view: viewOverview, title: "Overview" },
  "/economy": { view: viewEconomy, title: "Economy" },
  "/people": { view: viewPeople, title: "People" },
  "/compare": { view: viewCompare, title: "Compare" },
  "/data": { view: viewData, title: "Data" },
};

const state = {
  compareIndicator: "gdpPerCapita",
  economyChart: "bar",
  dataSort: { key: "indicator", dir: 1 },
};

const app = document.getElementById("app");

function currentRoute() {
  const hash = location.hash.replace(/^#/, "") || "/";
  return ROUTES[hash] ? hash : "/";
}

function render() {
  const route = currentRoute();
  const { view } = ROUTES[route];
  window.__shotReady = false;
  app.innerHTML = view(state);
  document.querySelectorAll("nav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + route);
    if (a.getAttribute("href") === "#" + route) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.title = `Nusantara Numbers — ${ROUTES[route].title} · Indonesia in numbers`;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

document.addEventListener("click", (e) => {
  const compareBtn = e.target.closest("[data-compare-indicator]");
  if (compareBtn) {
    state.compareIndicator = compareBtn.getAttribute("data-compare-indicator");
    render();
    return;
  }
  const chartBtn = e.target.closest("[data-economy-chart]");
  if (chartBtn) {
    state.economyChart = chartBtn.getAttribute("data-economy-chart");
    render();
    return;
  }
  const sortBtn = e.target.closest("[data-sort]");
  if (sortBtn) {
    const key = sortBtn.getAttribute("data-sort");
    if (state.dataSort.key === key) state.dataSort.dir *= -1;
    else state.dataSort = { key, dir: 1 };
    render();
  }
});

window.addEventListener("hashchange", render);
render();
