function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function unique(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

function fillSelect(select, values, allLabel) {
  select.innerHTML = `<option value="">${allLabel}</option>` + values.map((value) => `<option>${escapeHtml(value)}</option>`).join("");
}

function sourceLink(sources) {
  const first = String(sources).split(/\s+/)[0];
  if (first.startsWith("http")) {
    return `<a href="${escapeHtml(first)}">Open the source</a>`;
  }
  return escapeHtml(sources);
}

const data = await fetch("../data/municipalities.json").then((response) => response.json());
fillSelect(document.getElementById("muni-county"), unique(data.rows.map((row) => row.county)), "All counties");
fillSelect(document.getElementById("muni-roster"), unique(data.rows.map((row) => row.roster_status)), "All roster statuses");
fillSelect(document.getElementById("muni-mail"), ["Y", "N"], "All");

function render() {
  const q = document.getElementById("muni-q").value.trim().toLowerCase();
  const county = document.getElementById("muni-county").value;
  const roster = document.getElementById("muni-roster").value;
  const mail = document.getElementById("muni-mail").value;
  const hits = data.rows.filter((row) => {
    if (county && row.county !== county) return false;
    if (roster && row.roster_status !== roster) return false;
    if (mail && row["Mail-ballot only (2024)"] !== mail) return false;
    if (!q) return true;
    return `${row.county} ${row.municipality} ${row.type}`.toLowerCase().includes(q);
  });
  document.getElementById("muni-status").textContent = `${hits.length.toLocaleString()} municipalities`;
  document.getElementById("muni-results").innerHTML = hits
    .slice(0, 200)
    .map(
      (row) => `
        <article class="result-card paper">
          <h2>${escapeHtml(row.municipality)}</h2>
          <p class="meta">${escapeHtml(row.county)} · ${escapeHtml(row.type)} · mail-ballot only 2024: ${escapeHtml(row["Mail-ballot only (2024)"])}</p>
          <p>2024 roster status: ${escapeHtml(row.roster_status)}. ${escapeHtml(row.status_2024_detail)}</p>
          <p>2026 note: ${escapeHtml(row.status_2026_detail)}</p>
          <p class="meta">${escapeHtml(row.evidence_tier)}</p>
          <p>${sourceLink(row.sources)}</p>
        </article>`
    )
    .join("");
  if (hits.length > 200) {
    document.getElementById("muni-status").textContent += " · showing the first 200; narrow the filters to see more";
  }
}

document.getElementById("muni-form").addEventListener("input", render);
document.querySelector(".nav-toggle")?.addEventListener("click", () => {
  const nav = document.querySelector(".site-nav");
  const open = nav.classList.toggle("is-open");
  document.querySelector(".nav-toggle").setAttribute("aria-expanded", String(open));
});
render();
