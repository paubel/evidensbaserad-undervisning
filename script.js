const english = document.documentElement.lang === "en";
const t = (sv, en) => english ? en : sv;
const get = id => document.getElementById(id);
const masthead = document.querySelector(".masthead");
const updateMastheadHeight = () => {
  document.documentElement.style.setProperty("--masthead-height", `${masthead.offsetHeight}px`);
};
updateMastheadHeight();
new ResizeObserver(updateMastheadHeight).observe(masthead);
const svg = get("evidenceChart");
const dialog = get("infoModal");
const modalTitle = get("modalTitle");
const modalBody = get("modalBody");
const search = get("methodSearch");
const tierFilter = get("tierFilter");
const settingFilter = get("settingFilter");
const outcomeFilter = get("outcomeFilter");
const outcomes = {
  achievement: t("Kunskapsresultat", "Achievement"),
  retention: t("Långtidsminne", "Long-term retention"),
  transfer: t("Förståelse och transfer", "Understanding and transfer"),
  motivation: t("Motivation och engagemang", "Motivation and engagement"),
  behaviour: t("Beteende och studiero", "Behaviour and classroom climate"),
  participation: t("Deltagande", "Participation"),
  language: t("Språkutveckling", "Language development"),
};
for (const [key, label] of Object.entries(outcomes)) outcomeFilter.append(new Option(label, key));
const outcomeKeys = entry => entry.outcomeTags.split(";");
const evidenceLabels = {
  direct: t("Direkt forskningsstöd", "Direct evidence"),
  partial: t("Delvis direkt forskningsstöd", "Partially direct evidence"),
  indirect: t("Indirekt underlag", "Indirect evidence"),
};
const estimateLabels = {
  single: t("Enskild studie", "Single study"),
  meta: t("Metaanalys", "Meta-analysis"),
  approx: t("Övrig uppskattning", "Other estimate"),
  range: t("Spännvidd mellan resultat", "Range across estimates"),
  missing: t("Inget jämförbart värde valt", "No comparable estimate selected"),
};
function evidenceBadge(entry) {
  return element("span", evidenceLabels[entry.directness], "evidence-badge " + entry.directness);
}
const settingLabels = {
  education: t("Prövning i undervisningsmiljö", "Tests in educational settings"),
  lab: t("Laboratorieexperiment", "Laboratory experiments"),
  observation: t("Observation eller processstudier", "Observation or process studies"),
  framework: t("Ramverk eller syntes", "Framework or synthesis"),
};
const perspectiveFilter = get("perspectiveFilter");
const clearFilters = get("clearFilters");
const list = get("listView");
const map = get("mapView");
const resultCount = get("resultCount");
const viewButtons = document.querySelectorAll("[data-view]");
const locale = t("sv-SE", "en-GB");
let currentView = "list";
let expanded = false;
let opener;
const number = (value, digits = 2) => value.toLocaleString(locale, {
  minimumFractionDigits: digits,
  maximumFractionDigits: digits
});
const effect = entry => entry.effectRangeLow != null
  ? `${number(entry.effectRangeLow)} … ${number(entry.effectRangeHigh)}`
  : Number.isFinite(entry.d)
  ? `d/g ≈ ${entry.d.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 3 })}`
  : t("Ej d/g", "No d/g");
const researchPage = t("forskning.html", "research-en.html");
const effectLimit = Math.max(...chartData.filter(entry => Number.isFinite(entry.d)).map(entry => Math.abs(entry.d)));

function markEffect(node, entry) {
  if (!Number.isFinite(entry.d)) return;
  node.dataset.direction = entry.d < 0 ? "negative" : "positive";
  node.style.setProperty("--effect-strength", `${100 * Math.abs(entry.d) / effectLimit}%`);
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function sourceContent(value, disclosureLabel) {
  const section = element(disclosureLabel ? "details" : "section", undefined, "modal-sources");
  section.append(disclosureLabel
    ? element("summary", disclosureLabel)
    : element("h3", t("Forskning och källor", "Research and sources")));
  const references = element("ul");
  let hasLink = false;
  for (const citation of value.split(/;\s+/).map(part => part.trim()).filter(Boolean)) {
    const item = element("li");
    const parts = citation.split(/(https:\/\/[^\s<>]+)/g);
    if (parts.length === 3) {
      const [prefix, url, suffix] = parts;
      const title = prefix.trim().replace(/[—–,:\s]+$/, "");
      const link = element("a", title || url);
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      item.append(link, suffix);
      hasLink = true;
    } else {
      for (const part of parts) {
        if (part.startsWith("https://")) {
          const link = element("a", part);
          link.href = part;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          item.append(link);
          hasLink = true;
        } else {
          item.append(part);
        }
      }
    }
    references.append(item);
  }
  if (references.childElementCount) section.append(references);
  if (!hasLink) {
    section.append(element("p", t("Ingen verifierad webblänk finns för den här posten.", "No verified online link is available for this entry.")));
  }
  return section;
}

function showInfoModal(entry, trigger) {
  opener = trigger;
  modalTitle.textContent = entry.method;
  modalBody.replaceChildren();
  const facts = element("dl", undefined, "modal-facts");
  const addFact = (label, value) => {
    if (!value) return;
    const dd = element("dd");
    dd.append(value);
    facts.append(element("dt", label), dd);
  };
  const tier = element("a", `Tier ${entry.tier}`);
  tier.href = `#tier-${entry.tier}`;
  tier.addEventListener("click", () => {
    opener = null;
    dialog.close();
    const target = get(`tier-${entry.tier}`);
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  });
  addFact(t("Evidensstyrka för kausal tolkning", "Strength of evidence for causal interpretation"), tier);
  addFact(t("Underlagets koppling till metoden", "Evidence for this method"), evidenceBadge(entry));
  addFact(t("Typ av skattning", "Estimate type"), estimateLabels[entry.estimateType]);
  addFact(t("Utfall i filtret", "Outcome categories"), outcomeKeys(entry).map(key => outcomes[key]).join(", "));
  addFact(t("Effektstorlek", "Effect size"), entry.effectSummary || (Number.isFinite(entry.d) ? effect(entry) : t("Jämförbart d/g saknas", "No comparable d/g selected")));
  if (hasInterval(entry)) {
    const digits = [entry.ciLow, entry.ciHigh].some(v => Number(v.toFixed(2)) !== v) ? 3 : 2;
    addFact(t("Rapporterat 95 % konfidensintervall", "Reported 95% confidence interval"),
      number(entry.ciLow, digits) + t(" till ", " to ") + number(entry.ciHigh, digits));
  }
  addFact(t("Forskningsmiljö och underlag", "Research setting and evidence"), settingLabels[entry.studySetting] || t("Ej särskilt klassificerad här", "Not separately classified here"));
  addFact(t("Utfall", "Outcome"), entry.outcome);
  addFact(t("Jämförelse", "Comparison"), entry.comparator);
  addFact(t("Studieunderlag", "Study evidence"), entry.studyCountDetail ||
    (entry.studies == null ? undefined : `${entry.studies} · ${t("kan vara uppskattat", "may be estimated")}`));
  addFact(t("Perspektiv och teman", "Perspectives and topics"), entry.perspective && tagList(entry));
  if (entry.classificationNote) {
    const classification = element("div", undefined, "classification-evidence");
    classification.append(element("p", entry.classificationNote));
    classification.append(sourceContent(entry.classificationSources, t("Källor för etikettvalet", "Sources for the tag classification")));
    addFact(t("Motivering till etiketterna", "Why these tags were assigned"), classification);
  }
  addFact(t("Begreppsgrupp", "Concept group"), entry.conceptGroup);
  addFact(t("Typ", "Type"), entry.type);
  addFact(t("Kommentar och underlag för Tier", "Notes and basis for the tier"), entry.note);
  const related = Object.hasOwn(researchByMethod, entry.method) && researchByMethod[entry.method];
  if (related) {
    const links = element("ul");
    for (const background of related) {
      const row = element("li");
      const link = element("a", background);
      link.href = `${researchPage}?${new URLSearchParams({ post: background })}`;
      row.append(link);
      links.append(row);
    }
    addFact(t("Närliggande forskningsbakgrund", "Related research background"), links);
  }
  addFact(t("Status för värdet", "Effect value status"), [entry.valueStatus, entry.valueStatusDetail].filter(Boolean).join(" · "));
  addFact(t("Koppling till handbok", "Handbook reference"), entry.pdfPages && `${t("Sidor", "Pages")} ${entry.pdfPages}. ${entry.pdfContext || ""}`);
  if (entry.info) modalBody.append(element("p", entry.info));
  modalBody.append(facts, sourceContent(entry.source || ""));
  if (!dialog.open) dialog.showModal();
  else {
    modalTitle.tabIndex = -1;
    modalTitle.focus();
  }
  dialog.scrollTop = 0;
}
dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }));

function isBackdrop(event) {
  const bounds = dialog.getBoundingClientRect();
  return event.target === dialog && (
    event.clientX < bounds.left || event.clientX >= bounds.right ||
    event.clientY < bounds.top || event.clientY >= bounds.bottom
  );
}
let pointerStartedOutside = false;
dialog.addEventListener("pointerdown", event => {
  pointerStartedOutside = isBackdrop(event);
});
dialog.addEventListener("click", event => {
  if (pointerStartedOutside && isBackdrop(event)) dialog.close();
  pointerStartedOutside = false;
});

const perspectives = entry => entry.perspective?.split(";").map(value => value.trim()) || [];
function tagList(entry) {
  const tags = element("span", undefined, "entry-tags");
  for (const perspective of perspectives(entry)) {
    tags.append(element("span", perspective, "entry-tag"));
  }
  return tags;
}

const availablePerspectives = [...new Set(chartData.flatMap(perspectives))];
availablePerspectives.sort((a, b) => a.localeCompare(b, locale));
const researchPerspectives = new Set([
  t("Kognitivt perspektiv / Science of Learning", "Cognitive perspective / Science of Learning"),
  t("Socialkognitiva perspektiv", "Social cognitive perspectives"),
  t("Konstruktivism", "Constructivism"),
  t("Sociokulturellt perspektiv", "Sociocultural perspective"),
  t("Behaviorism", "Behaviourism"),
]);
for (const label of availablePerspectives) {
  const group = get(researchPerspectives.has(label) ? "researchPerspectiveOptions" : "researchTopicOptions");
  group.append(new Option(label, label));
}

function normalise(value) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}
const entryText = entry => normalise([entry.method, entry.info, entry.note, entry.perspective, entry.conceptGroup, entry.evidenceScope].join(" "));
const searchIndex = chartData.map(entry => ({
  entry,
  text: entryText(entry),
  perspectives: perspectives(entry)
}));

function renderResults() {
  const terms = normalise(search.value.trim()).split(/\s+/);
  const matches = expanded ? chartData : searchIndex.filter(item =>
    terms.every(term => item.text.includes(term)) &&
    (!outcomeFilter.value || outcomeKeys(item.entry).includes(outcomeFilter.value)) &&
    (!settingFilter.value || item.entry.studySetting === settingFilter.value) &&
    (!tierFilter.value || String(item.entry.tier) === tierFilter.value) &&
    (!perspectiveFilter.value || item.perspectives.includes(perspectiveFilter.value))
  ).map(item => item.entry);
  resultCount.textContent = `${matches.length} ${t("träffar", "matches")}`;
  clearFilters.disabled = expanded || (!search.value && !tierFilter.value && !perspectiveFilter.value && !settingFilter.value && !outcomeFilter.value);
  list.hidden = !matches.length || (!expanded && currentView !== "list");
  get("listKey").hidden = currentView !== "list" || !matches.length;
  get("mapKey").hidden = currentView !== "map" || !matches.length;
  const displayArea = get("displayArea");
  const primaryView = currentView === "map" ? map : list;
  if (displayArea.firstElementChild !== primaryView) displayArea.prepend(primaryView);
  map.hidden = (!expanded && currentView !== "map") || !matches.length;
  list.replaceChildren();
  if (!matches.length) {
    list.hidden = false;
    list.append(element("p", t("Inga träffar. Prova ett annat sökord eller rensa filtren.", "No matches. Try a different search term or clear the filters."), "empty-state"));
    return;
  }
  if (!map.hidden) renderChart(matches);
  if (list.hidden) return;
  for (let tier = 1; tier <= 6; tier++) {
    const entries = matches.filter(entry => entry.tier === tier);
    if (!entries.length) continue;
    entries.sort((a, b) => {
      const first = a.d ?? a.effectRangeHigh ?? -Infinity;
      const second = b.d ?? b.effectRangeHigh ?? -Infinity;
      return first === second ? a.method.localeCompare(b.method, locale) : second - first;
    });
    const group = element("section", undefined, "result-group");
    const heading = element("h3");
    const guide = element("a", `Tier ${tier}`);
    guide.href = `#tier-${tier}`;
    heading.append(guide);
    const rows = element("ul", undefined, "result-list");
    entries.forEach(entry => rows.append(resultRow(entry)));
    group.append(heading, rows);
    list.append(group);
  }

}

function resultRow(entry) {
  const row = element("li");
  const button = element("button", undefined, "result-row");
  button.type = "button";
  const title = element("span", undefined, "result-name");
  title.append(element("strong", entry.method));
  if (entry.conceptGroup) title.append(element("small", entry.conceptGroup));
  if (entry.studySetting) title.append(element("small", settingLabels[entry.studySetting]));
  if (entry.perspective) title.append(tagList(entry));
  title.append(evidenceBadge(entry));
  button.append(title);
  button.dataset.tier = String(entry.tier);
  markEffect(button, entry);
  button.append(element("span", effect(entry), "effect"));
  button.addEventListener("click", () => showInfoModal(entry, button));
  row.append(button);
  return row;
}

const expandButton = get("expandView");
function setExpanded(open) {
  expanded = open;
  get("explore").dataset.expanded = String(open);
  get("searchControls").inert = open;
  get("viewControls").inert = open;
  expandButton.setAttribute("aria-expanded", String(open));
  get("expandLabel").textContent = open ? t("Fäll ihop", "Collapse") : t("Expandera", "Expand");
  renderResults();
}
expandButton.addEventListener("click", () => {
  const displayArea = get("displayArea");
  const returnToTop = expanded && displayArea.getBoundingClientRect().top < 0;
  setExpanded(!expanded);
  if (returnToTop) get("explore").scrollIntoView({ block: "start" });
  expandButton.focus({ preventScroll: true });
});

search.addEventListener("input", renderResults);
tierFilter.addEventListener("change", renderResults);
outcomeFilter.addEventListener("change", renderResults);
settingFilter.addEventListener("change", renderResults);
perspectiveFilter.addEventListener("change", renderResults);
clearFilters.addEventListener("click", () => {
  search.value = "";
  tierFilter.value = "";
  settingFilter.value = "";
  outcomeFilter.value = "";
  perspectiveFilter.value = "";
  renderResults();
  search.focus();
});
for (const button of viewButtons) {
  button.addEventListener("click", () => {
    currentView = button.dataset.view;
    viewButtons.forEach(view => view.setAttribute("aria-pressed", String(view === button)));
    renderResults();
  });
}
document.querySelectorAll("[data-guide-tier]").forEach(link => {
  link.addEventListener("click", () => {
    search.value = "";
    perspectiveFilter.value = "";
    settingFilter.value = "";
    outcomeFilter.value = "";
    tierFilter.value = link.dataset.guideTier;
    if (expanded) setExpanded(false);
    else renderResults();
    search.focus({ preventScroll: true });
  });
});

const tierColors = {
  1: "#b7e4c7",
  2: "#d8f3dc",
  3: "#fff3b0",
  4: "#ffd6a5",
  5: "#ffb5a7",
  6: "#e5989b"
};

const hasInterval = entry => !entry.suppressInterval && Number.isFinite(entry.ciLow) && Number.isFinite(entry.ciHigh);

function renderChart(plottedData) {
  svg.innerHTML = `
    <title id="chartTitle">${t('Evidenskarta över pedagogiska metoder', 'Evidence map of pedagogical methods')}</title>
    <desc id="chartDesc">${t('Effektstorlek per evidensnivå. Kryss och frågetecken saknar valt d/g.', 'Effect size by evidence tier. Crosses and question marks have no selected d/g.')}</desc>
  `;

  const width = 1280;
  const margin = {top: 50, right: 64, bottom: 130, left: 90};
  const innerW = width - margin.left - margin.right;
  const positions = new Map();
  const rowHeight = 38;
  let bandTop = margin.top;
  const bands = Array.from({length: 6}, (_, index) => {
    const tier = index + 1;
    const entries = plottedData.filter(d => d.tier === tier)
      .sort((a, b) => (b.d ?? b.effectRangeHigh ?? -Infinity) - (a.d ?? a.effectRangeHigh ?? -Infinity));
    const height = Math.max(60, 20 + entries.length * rowHeight);
    const band = { tier, top: bandTop, height };
    entries.forEach((entry, row) => positions.set(entry, bandTop + 10 + (row + 0.5) * rowHeight));
    bandTop += height;
    return band;
  });
  const innerH = bandTop - margin.top;
  const height = bandTop + margin.bottom;

  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

  const xMin = -0.85, xMax = 1.15;

  const x = val => margin.left + 100 + (val - xMin) / (xMax - xMin) * (innerW - 100);

  const ns = "http://www.w3.org/2000/svg";
  const make = (name, attrs = {}, parent = svg) => {
    const el = document.createElementNS(ns, name);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    parent.appendChild(el);
    return el;
  };

  const g = make("g", plottedData.length ? {} : {display: "none"});

  // Background bands
  for (const band of bands) {
    make("rect", {
      x: margin.left,
      y: band.top,
      width: innerW,
      height: band.height,
      fill: tierColors[band.tier],
      opacity: 0.95
    }, g);

    make("text", {
      x: 22,
      y: band.top + 25,
      class: "tier-label-main"
    }, g).textContent = `Tier ${band.tier}`;


  }

  // X grid and ticks
  const xTicks = [-0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8, 1];
  xTicks.forEach(tick => {
    const position = x(tick);
    make("line", {x1:position, x2:position, y1:margin.top, y2:margin.top+innerH, class: tick === 0 ? "zero-line" : "grid-line"}, g);
    make("text", {x:position, y:height-88, "text-anchor":"middle", class:"axis"}, g).textContent = number(tick, 1);
  });

  // Cohen rules
  [
    [0.2, t("Liten effekt", "Small effect"), `d≈${number(0.2, 1)}`],
    [0.5, t("Medelstor effekt", "Medium effect"), `d≈${number(0.5, 1)}`],
    [0.8, t("Stor effekt", "Large effect"), `d≈${number(0.8, 1)}`]
  ].forEach(([val, line1, line2]) => {
    make("line", {x1:x(val), x2:x(val), y1:margin.top, y2:margin.top+innerH, stroke:"#475569", "stroke-dasharray":"7 6", opacity:"0.85"}, g);
    const t = make("text", {x:x(val), y:height-55, "text-anchor":"middle", class:"rule-label"}, g);
    make("tspan", {x:x(val), dy:0}, t).textContent = line1;
    make("tspan", {x:x(val), dy:15}, t).textContent = line2;
  });

  // Axes
  make("line", {x1:margin.left, x2:margin.left+innerW, y1:margin.top+innerH, y2:margin.top+innerH, stroke:"#1f2937"}, g);
  make("line", {x1:margin.left, x2:margin.left, y1:margin.top, y2:margin.top+innerH, stroke:"#1f2937"}, g);

  make("text", {x:margin.left + innerW/2, y:height-16, "text-anchor":"middle", class:"axis"}, g)
    .textContent = t("Ungefärlig standardiserad effektstorlek, d/g", "Approximate standardised effect size, d/g");

  make("text", {
    x: margin.left,
    y: 28,
    "text-anchor": "start",
    class: "y-axis-title-top"
  }, g).textContent = t("Evidensstyrka för kausal tolkning", "Strength of evidence for causal interpretation");

  make('line', {x1: margin.left + 86, x2: margin.left + 86, y1: margin.top, y2: margin.top + innerH, stroke: '#64748b', 'stroke-dasharray': '3 4'}, g);
  make('text', {x: margin.left + 38, y: height - 88, 'text-anchor': 'middle', 'font-size': 13}, g).textContent = t('Ej d/g', 'No d/g');

  // Bubbles
  plottedData.forEach(d => {
    const hasRange = d.effectRangeLow != null;
    const hasEffect = Number.isFinite(d.d);
    const px = hasEffect ? x(d.d) : margin.left + 38;
    const py = positions.get(d);
    const r = hasEffect && Number.isFinite(d.studies) ? Math.min(15, 5 + Math.sqrt(d.studies) * 0.78) : 7;
    if (hasEffect && hasInterval(d)) {
      const left = x(d.ciLow), right = x(d.ciHigh);
      make("path", {d: `M${left} ${py} H${right} M${left} ${py-5} v10 M${right} ${py-5} v10`, stroke:"#111827", fill:"none", class:"reported-ci"}, g);
    }
    let point;
    if (hasRange) {
      point = make("g", {class:"point", "data-effect-range":"true"}, g);
      const start = x(d.effectRangeLow);
      const end = x(d.effectRangeHigh);
      make("line", {x1:start, x2:end, y1:py, y2:py, stroke:"#173c57", "stroke-width":14, opacity:0}, point);
      make("line", {x1:start, x2:end, y1:py, y2:py, stroke:"#173c57", "stroke-width":3}, point);
      for (const position of [start, end]) {
        make("circle", {cx:position, cy:py, r:5, fill:"white", stroke:"#173c57", "stroke-width":2}, point);
      }
    } else if (!hasEffect && d.directness === "indirect") {
      point = make("text", {x:px, y:py+6, "text-anchor":"middle", class:"point uncertain"}, g);
      point.textContent = "?";
    } else if (!hasEffect) {
      point = make('path', {d: `M ${px-6} ${py-6} L ${px+6} ${py+6} M ${px+6} ${py-6} L ${px-6} ${py+6}`, stroke: '#111827', 'stroke-width': 3, class: 'point', 'data-missing-effect': 'true'}, g);
    } else if (d.type === "SoL") {
      point = make("rect", {
        x:px-r*0.72, y:py-r*0.72, width:r*1.44, height:r*1.44,
        stroke:"#1d4ed8", "stroke-width":2,
        transform:`rotate(45 ${px} ${py})`, class:"point"
      }, g);
    } else {
      point = make("circle", {
        cx:px, cy:py, r:r,
        stroke:"#111827", "stroke-width":1.2, class:"point"
      }, g);
    }

    point.dataset.estimate = d.estimateType;
    markEffect(point, d);
    point.setAttribute("data-method", d.method);
    const title = make("title", {}, point);
    title.textContent = `${d.method} · Tier ${d.tier} · ${effect(d)} · ${estimateLabels[d.estimateType]} · ${evidenceLabels[d.directness]}`;
    point.addEventListener("click", () => showInfoModal(d, point));
    point.setAttribute("role", "button");
    point.setAttribute("tabindex", "0");
    point.setAttribute("aria-label", title.textContent);
    point.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showInfoModal(d, point);
      }
    });

    // Place text outside the full interval, on the side with more room.
    const leftEdge = hasRange ? x(d.effectRangeLow) : Math.min(px - r, hasInterval(d) ? x(d.ciLow) : px);
    const rightEdge = hasRange ? x(d.effectRangeHigh) : Math.max(px + r, hasInterval(d) ? x(d.ciHigh) : px);
    const alignLeft = leftEdge - margin.left - 100 > width - margin.right - rightEdge;
    const labelX = alignLeft ? leftEdge - 9 : rightEdge + 9;
    const anchor = alignLeft ? "end" : "start";
    const label = d.type === "SoL" ? "SoL: " + d.method : d.method;
    const labelEl = make("text", {
      x:labelX,
      y:py+4,
      "text-anchor":anchor,
      class: d.info ? "label clickable-label" : "label"
    }, g);
    const room = alignLeft ? labelX - margin.left - 94 : width - labelX - 12;
    labelEl.textContent = label;
    if (labelEl.getComputedTextLength && labelEl.getComputedTextLength() > room) {
      let low = 0, high = label.length;
      while (high - low > 1) {
        const mid = Math.floor((low + high) / 2);
        labelEl.textContent = label.slice(0, mid) + "…";
        if (labelEl.getComputedTextLength() <= room) low = mid;
        else high = mid;
      }
      labelEl.textContent = label.slice(0, low) + "…";
    }
    make("title", {}, labelEl).textContent = label;

    if (d.info) {
      labelEl.addEventListener("click", () => showInfoModal(d, point));
    }
  });

}

renderResults();
const linkedMethod = new URLSearchParams(location.search).get("post");
if (linkedMethod) {
  const entry = chartData.find(item => item.method === linkedMethod || item.method.toLowerCase().endsWith(" / " + linkedMethod.toLowerCase())) ??
    chartData.find(item => item.method === linkedMethod + " (SEL)");
  if (entry) showInfoModal(entry, search);
}
