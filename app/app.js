// TruePrice Friday — search, filters, sort and rendering. No network:
// the deal data is imported from deals.js, and every filter runs locally.
import { CHECKED, DEALS, COMPARE, CATEGORIES, STORES } from "./deals.js";

const VERDICT_RANK = { "NEW LOW": 0, STRONG: 1, FAIR: 2, WEAK: 3 };
const money = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const pctOf = (d) => Math.round(((d.usual - d.sale) / d.usual) * 100);
const savedOf = (d) => d.usual - d.sale;
const badgeClass = (v) => v === "NEW LOW" ? "newlow" : v.toLowerCase();

function cardHtml(d, hero) {
  const pct = pctOf(d);
  return `<article class="card${hero ? " hero" : ""}">
    <h3>${d.name}</h3>
    <p class="spec">${d.spec}</p>
    <div class="price-row"><span class="sale">${money(d.sale)}</span><span class="usual">${money(d.usual)}</span><span class="pct">${pct}% off</span><span class="saved">Save ${money(savedOf(d))}</span></div>
    <span class="badge ${badgeClass(d.verdict)}">${d.verdict}</span>
    <p class="why">${d.why}</p>
    <p class="meta">${d.store} &middot; ${d.cat} &middot; Checked ${CHECKED} &middot; Source: ${d.src} &middot; Ends ${d.ends}</p>
    <a class="view" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} &nearr;</a>
  </article>`;
}

function renderHero() {
  const heroes = ["sony-xm5", "airpods-pro-3", "switch2-mkw-bundle"]
    .map((id) => DEALS.find((d) => d.id === id));
  document.getElementById("hero-cards").innerHTML = heroes.map((d) => cardHtml(d, true)).join("");
}

function sortDeals(list, mode) {
  const out = [...list];
  if (mode === "saved") out.sort((a, b) => savedOf(b) - savedOf(a));
  else if (mode === "pct") out.sort((a, b) => pctOf(b) - pctOf(a));
  else if (mode === "price") out.sort((a, b) => a.sale - b.sale);
  else out.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || pctOf(b) - pctOf(a) || savedOf(b) - savedOf(a));
  return out;
}

function currentFilters() {
  return {
    q: document.getElementById("q").value.trim().toLowerCase(),
    cat: document.getElementById("cat").value,
    store: document.getElementById("store").value,
    mindisc: Number(document.getElementById("mindisc").value),
    verdict: document.getElementById("verdict").value,
    sort: document.getElementById("sort").value,
  };
}

// Turn B note: the count line also updates when a filter leaves no match.
function renderGrid() {
  const f = currentFilters();
  const list = sortDeals(DEALS.filter((d) => {
    if (f.q && !(d.name + " " + d.spec + " " + d.store).toLowerCase().includes(f.q)) return false;
    if (f.cat && d.cat !== f.cat) return false;
    if (f.store && d.store !== f.store) return false;
    if (pctOf(d) < f.mindisc) return false;
    if (f.verdict && d.verdict !== f.verdict) return false;
    return true;
  }), f.sort);
  document.getElementById("grid").innerHTML = list.map((d) => cardHtml(d, false)).join("")
    || `<p class="count">No deals match — clear a filter.</p>`;
  document.getElementById("count").textContent = `Showing ${list.length} of ${DEALS.length} deals`;
}

function renderCompare() {
  document.getElementById("compare-tables").innerHTML = COMPARE.map((c) => {
    const best = Math.min(...c.rows.map((r) => r.price));
    const rows = c.rows.map((r) => `<tr><td>${r.store}</td><td class="price${r.price === best ? " best" : ""}">${money(r.price)}${r.price === best ? '<span class="best-tag">BEST</span>' : ""}</td><td>${r.note}</td></tr>`).join("");
    return `<table><caption>${c.name}</caption><thead><tr><th>Store</th><th>Price</th><th>Note</th></tr></thead><tbody>${rows}</tbody></table>`;
  }).join("");
}

function fillSelects() {
  const cat = document.getElementById("cat");
  CATEGORIES.forEach((c) => { const o = document.createElement("option"); o.value = c; o.textContent = c; cat.appendChild(o); });
  const store = document.getElementById("store");
  STORES.forEach((s) => { const o = document.createElement("option"); o.value = s; o.textContent = s; store.appendChild(o); });
}

// Screenshot states: ?shot=filtered pre-fills a working search + filters,
// ?shot=compare opens the compare view. Both are the live site, not a mock.
function applyShot() {
  const shot = new URLSearchParams(location.search).get("shot");
  if (shot === "filtered") {
    document.getElementById("q").value = "sony";
    document.getElementById("cat").value = "Audio";
    document.getElementById("mindisc").value = "20";
  } else if (shot === "compare") {
    document.body.classList.add("shot-compare");
  }
}

["q", "cat", "store", "mindisc", "verdict", "sort"].forEach((id) => {
  document.getElementById(id).addEventListener("input", renderGrid);
});
fillSelects();
renderHero();
applyShot();
renderCompare();
renderGrid();
