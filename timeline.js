/*
  Builds the timeline, below the gallery on the home page: every piece placed at
  the year it DEPICTS, on alternating sides of one long line and grouped by era
  (reachable from the sticky bar). The piece marked featured in art.js gets a
  large centered spot. All data comes from art.js — pieces without a "depicted"
  year go at the end under "Date unknown".
*/

const ERAS = [
  { id: "c21", name: "21st century", from: 2001, to: Infinity },
  { id: "c20", name: "20th century", from: 1901, to: 2000 },
  { id: "c19", name: "19th century", from: 1801, to: 1900 },
  { id: "c18", name: "18th century", from: 1701, to: 1800 },
  { id: "early-modern", name: "Early modern", from: 1501, to: 1700 },
  { id: "medieval", name: "Medieval", from: 501, to: 1500 },
  { id: "antiquity", name: "Antiquity", from: -Infinity, to: 500 },
];
const UNDATED = { id: "undated", name: "Date unknown" };

const track = document.getElementById("tl-track");
const rail = document.getElementById("tl-rail");
const progressFill = document.getElementById("tl-progress-fill");
const summary = document.getElementById("tl-summary");
const orderButton = document.getElementById("tl-order");

let newestFirst = true;

// "1815" → 1815, "325 BC" → -325, "Between 1825 and 1827" → 1826, "c. 1889" → 1889,
// "May 29, 1453" → 1453 (day numbers are ignored when a 3–4 digit year is present)
function parseYear(value) {
  if (!value) return null;
  const str = String(value);
  let nums = (str.match(/\d+/g) || []).map(Number);
  if (nums.length === 0) return null;
  const years = nums.filter((n) => n >= 100);
  if (years.length) nums = years;
  const year = nums.reduce((a, b) => a + b, 0) / nums.length;
  return Math.round(/\bBC\b|\bBCE\b/i.test(str) ? -year : year);
}

function formatYear(n) {
  if (n < 0) return `${-n} BC`;
  return n < 500 ? `${n} AD` : String(n); // "9 AD" reads better than a bare "9"
}

function gapLabel(art) {
  if (art.eventYear === null || art.madeYear === null) return "";
  const gap = art.madeYear - art.eventYear;
  if (gap === 0) return "Made the same year";
  const years = Math.abs(gap).toLocaleString("en-US") + (Math.abs(gap) === 1 ? " year" : " years");
  return gap > 0 ? `Made ${years} later` : `Made ${years} before`;
}

const DATED = PIECES.map((art) => ({
  art,
  eventYear: parseYear(art.depicted),
  madeYear: parseYear(art.year),
}));

function eraFor(item) {
  if (item.eventYear === null) return UNDATED;
  return ERAS.find((era) => item.eventYear >= era.from && item.eventYear <= era.to);
}

function sortedItems() {
  const dated = DATED.filter((item) => item.eventYear !== null);
  // Stable sort keeps art.js order for pieces depicting the same year.
  dated.sort((a, b) => (newestFirst ? b.eventYear - a.eventYear : a.eventYear - b.eventYear));
  return dated.concat(DATED.filter((item) => item.eventYear === null));
}

function renderSummary() {
  const years = DATED.map((d) => d.eventYear).filter((y) => y !== null);
  const range = years.length
    ? `, from ${formatYear(Math.min(...years))} to ${formatYear(Math.max(...years))}`
    : "";
  summary.textContent = `${PIECES.length} piece${PIECES.length === 1 ? "" : "s"}${range}`;
}

function renderEntry(item, list, side) {
  const { art } = item;
  const entry = document.createElement("button");
  entry.type = "button";
  entry.className = `tl-entry is-${side}`;
  entry.setAttribute("aria-label", `View ${art.title} by ${art.artist}`);

  const made = madeDate(art);
  const year = item.eventYear === null ? "—" : formatYear(item.eventYear);
  const details = [art.medium, gapLabel(item)].filter(Boolean).join(" · ");

  entry.innerHTML = `
    <span class="tl-art"><img src="${art.image}" alt="" loading="lazy"></span>
    <span class="tl-dot" aria-hidden="true"></span>
    <span class="tl-label">
      <span class="tl-year">${year}</span>
      ${art.depicted && art.depicted !== year ? `<span class="tl-meta">${art.depicted}</span>` : ""}
      <span class="tl-title">${art.title}</span>
      <span class="tl-meta">${art.artist}${made ? ", " + made : ""}</span>
      <span class="tl-meta">${details}</span>
    </span>
  `;

  const img = entry.querySelector("img");
  const loaded = () => {
    img.classList.add("loaded");
    entry.classList.toggle("is-portrait", img.naturalHeight > img.naturalWidth);
  };
  img.addEventListener("load", loaded);
  if (img.complete && img.naturalWidth) loaded();

  entry.addEventListener("click", () => Modal.open(list, list.indexOf(art)));
  return entry;
}

function render() {
  const items = sortedItems();
  const list = items.map((item) => item.art); // modal prev/next follows timeline order

  // Group into eras, in display order
  const groups = [];
  items.forEach((item) => {
    const era = eraFor(item);
    let group = groups.find((g) => g.era === era);
    if (!group) {
      group = { era, items: [] };
      groups.push(group);
    }
    group.items.push(item);
  });

  rail.innerHTML = "";
  track.innerHTML = "";

  let onLeft = true; // paintings swap sides all the way down
  groups.forEach(({ era, items: eraItems }) => {
    const link = document.createElement("a");
    link.href = `#${era.id}`;
    link.dataset.era = era.id;
    link.textContent = era.name;
    link.addEventListener("click", (e) => {
      e.preventDefault();
      history.replaceState(null, "", `#${era.id}`);
      jumpToEra(era.id);
    });
    rail.appendChild(link);

    const section = document.createElement("section");
    section.className = "tl-era";
    section.id = era.id;
    section.setAttribute("aria-label", era.name);
    eraItems.forEach((item) => {
      const side = item.art.featured ? "featured" : onLeft ? "left" : "right";
      if (!item.art.featured) onLeft = !onLeft;
      section.appendChild(renderEntry(item, list, side));
    });
    track.appendChild(section);
  });

  update();
}

/* ---------- Jumping to an era ---------- */

// Paintings load as they near the screen and push the page down as they arrive,
// so after a jump the era is held in place until they've settled.
let heldEra = null;
let holdTimer = null;

function jumpToEra(id) {
  heldEra = document.getElementById(id);
  if (!heldEra) return;
  heldEra.scrollIntoView({ behavior: "instant" });
  clearTimeout(holdTimer);
  holdTimer = setTimeout(() => (heldEra = null), 2500);
}

track.addEventListener("load", () => {
  if (heldEra) heldEra.scrollIntoView({ behavior: "instant" });
}, true);

["wheel", "touchstart", "keydown"].forEach((type) =>
  window.addEventListener(type, () => (heldEra = null), { passive: true })
);

/* ---------- Progress line + current era ---------- */

function update() {
  const box = track.getBoundingClientRect();
  const travel = box.height - window.innerHeight;
  const done = travel > 0 ? Math.min(Math.max(-box.top / travel, 0), 1) : 0;
  progressFill.style.width = `${done * 100}%`;

  // Underline the era that has reached the upper part of the window
  const sections = [...track.querySelectorAll(".tl-era")];
  const reached = sections.filter((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.4);
  const active = (reached[reached.length - 1] || sections[0] || {}).id;
  rail.querySelectorAll("a").forEach((a) => {
    if (a.dataset.era === active) {
      if (a.hasAttribute("aria-current")) return;
      a.setAttribute("aria-current", "true");
      // On phones the era names scroll sideways: keep the current one in view
      rail.scrollTo({ left: a.offsetLeft - rail.offsetLeft - 20 });
    }
    else a.removeAttribute("aria-current");
  });
}

let ticking = false;
function requestUpdate() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    update();
  });
}

window.addEventListener("scroll", requestUpdate, { passive: true });
window.addEventListener("resize", requestUpdate);

function showOrder() {
  orderButton.innerHTML = newestFirst
    ? 'Newest<span class="tl-order-word"> first</span> ↓'
    : 'Oldest<span class="tl-order-word"> first</span> ↓';
  orderButton.setAttribute("aria-label", `Order: ${newestFirst ? "newest" : "oldest"} first. Switch to ${newestFirst ? "oldest" : "newest"} first`);
}

orderButton.addEventListener("click", () => {
  newestFirst = !newestFirst;
  showOrder();
  render();
});

showOrder();
renderSummary();
render();
