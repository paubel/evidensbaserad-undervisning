const english = document.documentElement.lang === "en";
const t = (sv, en) => english ? en : sv;
const get = id => document.getElementById(id);
const home = t("index.html", "en.html");
const masthead = document.querySelector(".masthead");
function syncHeaderHeight() {
  document.documentElement.style.setProperty("--masthead-height", `${masthead.offsetHeight}px`);
}
syncHeaderHeight();
new ResizeObserver(syncHeaderHeight).observe(masthead);
const claims = [
  {
    statement: t("En samtidig arbetsminnesuppgift sänker räknehastigheten i experiment med dubbla uppgifter.", "A concurrent working memory task slows arithmetic in dual-task experiments."),
    level: 2,
    result: t("En metaanalys av 21 studier fann att räknehastigheten sjönk med 7–19 procent vid högre arbetsminnesbelastning. Uppgifterna och belastningen varierade mellan experimenten. Bedömningen gäller räknehastighet i dubbeluppgifter och är avgränsad till den här syntesen.", "A meta-analysis of 21 studies found that arithmetic speed fell by 7–19 percent under greater working memory load. Tasks and load varied across experiments. This assessment concerns arithmetic speed in dual tasks and is limited to this synthesis."),
    citation: "Chen & Bailey (2021)",
    url: "https://doi.org/10.1037/xlm0000822"
  },
  {
    statement: t("Verbal och visuell-rumslig belastning stör olika slags huvudräkning på förutsägbart olika sätt.", "Verbal and visuospatial load interfere with different types of mental arithmetic in predictably different ways."),
    status: t("Blandade resultat", "Mixed results"),
    result: t("En förregistrerad laboratoriestudie med 100 deltagare fann inget tydligt stöd för den förutsagda skillnaden mellan uppgifterna. Forskarna beskriver också skillnader mellan tidigare studier.", "A preregistered laboratory study with 100 participants found no clear support for the predicted difference between tasks. The authors also describe inconsistent prior findings."),
    citation: "Chen, Bailey & Jaeggi (2022)",
    url: "https://doi.org/10.5964/jnc.8421"
  }
];
const settings = {
  education: t("Prövning i undervisningsmiljö", "Tests in educational settings"),
  lab: t("Laboratorieexperiment", "Laboratory experiments"),
  observation: t("Observation eller processstudier", "Observation or process studies"),
  framework: t("Ramverk eller syntes", "Framework or synthesis")
};

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function link(url, title) {
  const anchor = element("a", title);
  anchor.href = url;
  return anchor;
}

function sourceList(source) {
  const list = element("ul");
  for (const reference of (source || "").split(/;\s+/).filter(Boolean)) {
    const row = element("li");
    const [title, url, tail] = reference.split(/(https:\/\/[^\s<>]+)/);
    row.append(url ? link(url, title.trim().replace(/[—–,:\s]+$/, "") || url) : title);
    if (tail) row.append(tail);
    list.append(row);
  }
  return list;
}

function claimRows() {
  const section = element("section", undefined, "claim-panel");
  section.append(element("h3", t("Prövade påståenden", "Claims tested")));
  const scale = element("div", undefined, "claim-scale");
  scale.setAttribute("aria-hidden", "true");
  for (let level = 1; level <= 4; level++) scale.append(element("span", `F${level}`));
  section.append(scale);
  for (const claim of claims) {
    const row = element("details", undefined, "claim-row");
    const summary = element("summary");
    summary.append(element("span", claim.statement, "claim-statement"));
    if (claim.level) {
      const track = element("span", undefined, "claim-track");
      const marker = element("span", `F${claim.level}`, "claim-marker");
      marker.style.gridColumn = String(claim.level);
      track.append(marker);
      summary.append(track);
    } else {
      summary.append(element("span", claim.status, "claim-status"));
    }
    row.append(summary, element("p", `${settings.lab}. ${claim.result} `, "claim-result"));
    row.lastElementChild.append(link(claim.url, claim.citation));
    section.append(row);
  }
  return section;
}

function modelCard(entry) {
  const card = element("details", undefined, "research-model");
  const pilot = entry.method === workingMemoryName;
  const summary = element("summary");
  summary.append(element("strong", entry.method), element("span",
    pilot ? t("2 granskade påståenden", "2 assessed claims") : t("Ej bedömd på F-skalan", "Not assessed on the F scale"),
    "claim-status"));
  const body = element("div", undefined, "research-model-body");
  if (entry.info) body.append(element("p", entry.info));
  if (entry.note && !pilot) body.append(element("p", entry.note));
  if (entry.perspective) body.append(element("p", entry.perspective.split("; ").join(" · "), "small"));
  if (settings[entry.studySetting]) body.append(element("p", settings[entry.studySetting], "small"));
  if (entry.classroomRelevance) body.append(element("p", entry.classroomRelevance));
  if (pilot) body.append(claimRows());
  if (entry.source) {
    body.append(element("h3", t("Forskning och källor", "Research and sources")), sourceList(entry.source));
  }
  if (entry.relatedPractices.length) {
    body.append(element("h3", t("Koppling till undervisning", "Links to teaching")));
    body.append(element("p", t("Här finns prövade undervisningsinsatser med en närliggande idé. Varje insats har en egen bedömning.", "These tested teaching practices address a related idea. Each practice has its own assessment.")));
    const related = element("ul");
    for (const name of entry.relatedPractices) {
      const row = element("li");
      row.append(link(`${home}?${new URLSearchParams({ post: name })}`, name));
      related.append(row);
    }
    body.append(related);
  }
  card.append(summary, body);
  return card;
}

document.querySelector('a[href="#f-guide"]')?.addEventListener("click", () => {
  get("f-guide").open = true;
});

const search = get("modelSearch");
const perspective = get("modelPerspective");
const container = get("researchModels");
const normalise = value => value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
const entries = [...researchData].sort((a, b) => {
  const pilotOrder = Number(b.method === workingMemoryName) - Number(a.method === workingMemoryName);
  return pilotOrder || a.method.localeCompare(b.method, t("sv", "en"));
});
const models = entries.map(entry => ({
  name: entry.method,
  text: normalise([entry.method, entry.info, entry.note, entry.perspective].join(" ")),
  tags: entry.perspective?.split("; ") || [],
  card: modelCard(entry)
}));
container.append(...models.map(model => model.card));
const labels = [...new Set(models.flatMap(model => model.tags))].sort((a, b) => a.localeCompare(b, t("sv", "en")));
for (const label of labels) perspective.append(new Option(label, label));

function filterModels() {
  const terms = normalise(search.value.trim()).split(/\s+/);
  let visible = 0;
  for (const model of models) {
    model.card.hidden = !terms.every(term => model.text.includes(term)) ||
      Boolean(perspective.value && !model.tags.includes(perspective.value));
    if (!model.card.hidden) visible++;
  }
  get("modelCount").textContent = `${visible} ${t("poster", "entries")}`;
}
search.addEventListener("input", filterModels);
perspective.addEventListener("change", filterModels);
filterModels();
const post = new URLSearchParams(location.search).get("post");
const selected = models.find(model => model.name === post) || models.find(model => model.name === workingMemoryName);
if (selected) selected.card.open = true;
if (selected && post === selected.name) {
  selected.card.scrollIntoView();
  selected.card.querySelector("summary").focus({ preventScroll: true });
}
