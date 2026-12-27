import { gaps } from "./data/gaps.js";
import { cases, relatedLeads } from "./data/cases.js";
import { documents } from "./data/documents.js";
import { actions } from "./data/actions.js";
import { inventory } from "./data/inventory.js";

const TIER_LABEL = {
  statute: "Statute says",
  record: "Documented record",
  erik: "Erik's account",
  question: "Open question"
};

function badge(tier) {
  return `<span class="badge" data-tier="${tier}">${TIER_LABEL[tier]}</span>`;
}

function claimsHtml(claims) {
  return claims
    .map(
      (claim) => `
        <div class="claim">
          ${badge(claim.tier)}
          <p>${claim.text}</p>
        </div>`
    )
    .join("");
}

function renderInventory() {
  const root = document.getElementById("inventory-stats");
  if (!root) return;
  const { counties, municipalities } = inventory;
  root.innerHTML = `
    <article class="stat"><strong>${counties.total}</strong><span class="stat-label">Minnesota counties</span></article>
    <article class="stat"><strong>${counties.allElectronic}</strong><span class="stat-label">Counties all-electronic rosters, 2024 SOS map</span></article>
    <article class="stat"><strong>${counties.paper}</strong><span class="stat-label">Counties paper rosters, 2024 SOS map</span></article>
    <article class="stat"><strong>${municipalities.mailOnly2024.toLocaleString()}</strong><span class="stat-label">Mail-ballot-only municipalities, 2024 inventory</span></article>
  `;
}

function renderGaps(filter = "all") {
  const root = document.getElementById("gap-cards");
  if (!root) return;
  root.innerHTML = gaps
    .map((gap) => {
      const hidden = filter !== "all" && gap.kind !== filter ? " hidden" : "";
      return `
        <article class="card${hidden}" data-kind="${gap.kind}" id="${gap.id}">
          <header>
            <h3>${gap.title}</h3>
            ${badge(gap.tier)}
          </header>
          <a class="cite" href="${gap.href}">${gap.cite}</a>
          <p>${gap.summary}</p>
          ${claimsHtml(gap.claims)}
        </article>`;
    })
    .join("");
}

function renderCases() {
  const root = document.getElementById("case-list");
  if (!root) return;
  root.innerHTML = cases
    .map(
      (item) => `
        <article class="case" id="${item.id}">
          <header>
            <div>
              <p class="case-number">${item.number}</p>
              <h3>${item.place}</h3>
              <p class="meta">${item.county} · ${item.status}</p>
            </div>
          </header>
          <p>${item.summary}</p>
          <p class="meta">${item.people.join(" · ")}</p>
          <ol class="timeline">
            ${item.timeline
              .map(
                (event) => `
                  <li>
                    <div class="meta">${event.date}</div>
                    ${badge(event.tier)}
                    <p>${event.text}</p>
                  </li>`
              )
              .join("")}
          </ol>
          <p>${item.links.map((link) => `<a href="${link.href}">${link.label}</a>`).join(" · ")}</p>
        </article>`
    )
    .join("");

  const leads = document.getElementById("related-leads");
  if (leads) {
    leads.innerHTML = relatedLeads
      .map(
        (lead) => `
          <article class="card">
            <header>
              <h3>${lead.place}</h3>
              ${badge(lead.tier)}
            </header>
            <p>${lead.text}</p>
          </article>`
      )
      .join("");
  }
}

function renderDocuments(filter = "all") {
  const root = document.getElementById("library-list");
  if (!root) return;
  root.innerHTML = documents
    .map((doc) => {
      const hidden = filter !== "all" && doc.type !== filter ? " hidden" : "";
      return `
        <article class="library-row${hidden}" data-type="${doc.type}">
          <div>
            <p class="meta">${doc.type} · ${doc.date}</p>
            <h3><a href="${doc.href}">${doc.title}</a></h3>
            <p>${doc.why}</p>
          </div>
        </article>`;
    })
    .join("");
}

function renderActions() {
  const local = document.getElementById("local-actions");
  const statutory = document.getElementById("statutory-fixes");
  const sample = document.getElementById("sample-resolution");
  if (local) {
    local.innerHTML = actions.local
      .map(
        (action) => `
          <article class="action-card" id="${action.id}">
            <h3>${action.title}</h3>
            <p class="cite">${action.cite}</p>
            <p>${action.body}</p>
            ${claimsHtml(action.talkingPoints)}
          </article>`
      )
      .join("");
  }
  if (statutory) {
    statutory.innerHTML = claimsHtml(actions.statutory);
  }
  if (sample) {
    sample.textContent = actions.sampleResolution;
  }
}

function bindFilters(group, onChange) {
  const buttons = document.querySelectorAll(`[data-filter-group="${group}"]`);
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      onChange(button.dataset.filter);
    });
  });
}

function bindNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function restoreHash() {
  const id = decodeURIComponent(location.hash.replace(/^#/, ""));
  if (!id) return;
  const target = document.getElementById(id);
  if (target) target.scrollIntoView();
}

renderInventory();
renderGaps();
renderCases();
renderDocuments();
renderActions();
bindFilters("gaps", renderGaps);
bindFilters("library", renderDocuments);
bindNav();
restoreHash();
window.addEventListener("load", restoreHash);
window.addEventListener("hashchange", restoreHash);
if (document.fonts?.ready) {
  document.fonts.ready.then(restoreHash);
}
