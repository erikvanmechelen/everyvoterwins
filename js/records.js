const TIER_SLUG = {
  "Statute says": "statute",
  "Documented record": "record",
  "Erik's account": "erik",
  "Open question": "question"
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function terms(query) {
  return query
    .toLowerCase()
    .split(/[^a-z0-9§.]+/i)
    .map((term) => term.trim())
    .filter((term) => term.length > 1);
}

function highlight(text, query) {
  const safe = escapeHtml(text);
  const words = terms(query);
  if (!words.length) return safe;
  const pattern = new RegExp(`(${words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "ig");
  return safe.replace(pattern, "<mark>$1</mark>");
}

function snippet(record, query) {
  const hay = `${record.title} ${record.summary} ${record.text}`;
  const words = terms(query);
  const lower = hay.toLowerCase();
  let index = 0;
  for (const word of words) {
    const found = lower.indexOf(word);
    if (found >= 0) {
      index = Math.max(0, found - 80);
      break;
    }
  }
  const piece = hay.slice(index, index + 240).replace(/\s+/g, " ").trim();
  return highlight(piece, query);
}

function unique(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

function fillSelect(select, values, allLabel) {
  select.innerHTML = `<option value="">${allLabel}</option>` + values.map((value) => `<option>${escapeHtml(value)}</option>`).join("");
}

function matches(record, filters) {
  if (filters.kind && record.kind !== filters.kind) return false;
  if (filters.county && record.county !== filters.county) return false;
  if (filters.municipality && record.municipality !== filters.municipality) return false;
  if (filters.year && record.year !== filters.year) return false;
  if (filters.tier && record.evidence_tier !== filters.tier) return false;
  if (!filters.q) return true;
  const hay = `${record.title} ${record.summary} ${record.kind} ${record.county} ${record.municipality} ${record.evidence_tier} ${record.tags.join(" ")} ${record.text}`.toLowerCase();
  return terms(filters.q).every((term) => hay.includes(term));
}

function renderCounts(index) {
  const root = document.getElementById("record-counts");
  const { records, municipalities, counties, kinds } = index.counts;
  root.innerHTML = `
    <article class="stat"><strong>${records}</strong><span class="stat-label">Records</span></article>
    <article class="stat"><strong>${municipalities.toLocaleString()}</strong><span class="stat-label">Municipalities</span></article>
    <article class="stat"><strong>${counties}</strong><span class="stat-label">Counties</span></article>
    <article class="stat"><strong>${kinds}</strong><span class="stat-label">Kinds</span></article>
  `;
  const max = Math.max(...index.years.map((item) => item.count), 1);
  document.getElementById("year-bars").innerHTML = index.years
    .map(
      (item) => `
        <button class="year-bar" type="button" data-year="${escapeHtml(item.year)}" title="${item.count} records">
          <span class="year-bar-fill" style="height:${Math.max(12, (item.count / max) * 88)}px"></span>
          <span class="meta">${escapeHtml(item.year)}</span>
          <span class="meta">${item.count}</span>
        </button>`
    )
    .join("");
}

function currentFilters() {
  return {
    q: document.getElementById("q").value.trim(),
    kind: document.getElementById("kind").value,
    county: document.getElementById("county").value,
    municipality: document.getElementById("municipality").value,
    year: document.getElementById("year").value,
    tier: document.getElementById("tier").value
  };
}

function renderResults(index) {
  const filters = currentFilters();
  const hits = index.records.filter((record) => matches(record, filters));
  document.getElementById("result-status").textContent = `${hits.length} record${hits.length === 1 ? "" : "s"}`;
  document.getElementById("results").innerHTML = hits
    .map((record) => {
      const q = encodeURIComponent(filters.q);
      return `
        <article class="result-card paper">
          <p class="meta">${escapeHtml(record.kind)} · ${escapeHtml(record.date)} · ${escapeHtml(record.county || "Statewide")}${record.municipality ? " · " + escapeHtml(record.municipality) : ""}</p>
          <h2><a href="view.html?id=${encodeURIComponent(record.id)}&q=${q}">${highlight(record.title, filters.q)}</a></h2>
          <p><span class="badge" data-tier="${TIER_SLUG[record.evidence_tier]}">${escapeHtml(record.evidence_tier)}</span></p>
          <p>${snippet(record, filters.q)}</p>
        </article>`;
    })
    .join("");
}

function bindNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

const index = await fetch("../data/records-index.json").then((response) => response.json());
renderCounts(index);
fillSelect(document.getElementById("kind"), unique(index.records.map((record) => record.kind)), "All kinds");
fillSelect(document.getElementById("county"), unique(index.records.map((record) => record.county)), "All counties");
fillSelect(document.getElementById("municipality"), unique(index.records.map((record) => record.municipality)), "All municipalities");
fillSelect(document.getElementById("year"), unique(index.records.map((record) => record.year)), "All years");
fillSelect(document.getElementById("tier"), unique(index.records.map((record) => record.evidence_tier)), "All tiers");

const params = new URLSearchParams(location.search);
if (params.get("q")) document.getElementById("q").value = params.get("q");

document.getElementById("search-form").addEventListener("input", () => renderResults(index));
document.getElementById("year-bars").addEventListener("click", (event) => {
  const button = event.target.closest("[data-year]");
  if (!button) return;
  document.getElementById("year").value = button.dataset.year;
  renderResults(index);
});
bindNav();
renderResults(index);
