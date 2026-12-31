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

function highlight(text, query) {
  const safe = escapeHtml(text);
  const words = query
    .toLowerCase()
    .split(/[^a-z0-9§.]+/i)
    .map((term) => term.trim())
    .filter((term) => term.length > 1);
  if (!words.length) return safe.replaceAll("\n", "<br>");
  const pattern = new RegExp(`(${words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "ig");
  return safe.replace(pattern, "<mark>$1</mark>").replaceAll("\n", "<br>");
}

const params = new URLSearchParams(location.search);
const id = params.get("id");
const query = params.get("q") || "";
const index = await fetch("../data/records-index.json").then((response) => response.json());
const record = index.records.find((item) => item.id === id);
const root = document.getElementById("record");

if (!record) {
  root.innerHTML = `<h1>Record not found</h1><p><a href="./">Back to Records Reviewer</a></p>`;
} else {
  document.title = `${record.title} · Every Voter Wins`;
  const source = record.official_source_url.startsWith("http")
    ? record.official_source_url
    : `../${record.official_source_url}`;
  const local = record.local_copy ? `../${record.local_copy}` : "";
  root.innerHTML = `
    <p class="meta">${escapeHtml(record.kind)} · ${escapeHtml(record.date)}</p>
    <h1>${highlight(record.title, query)}</h1>
    <p><span class="badge" data-tier="${TIER_SLUG[record.evidence_tier]}">${escapeHtml(record.evidence_tier)}</span></p>
    <p>${highlight(record.summary, query)}</p>
    <p class="meta">${escapeHtml(record.county || "Statewide")}${record.municipality ? " · " + escapeHtml(record.municipality) : ""}</p>
    <p><a class="source-link" href="${escapeHtml(source)}">Open the official source</a>${local ? ` · <a href="${escapeHtml(local)}">Open the local copy</a>` : ""}</p>
    ${record.id === "municipal-rosters-2024-inventory" ? `<p><a href="municipalities.html">Browse municipality rows</a></p>` : ""}
    <div class="record-body">${highlight(record.body || record.text, query)}</div>
  `;
}
