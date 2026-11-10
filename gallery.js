/*
  Renders the gallery from ARTWORKS (defined in art.js): rows of paintings that
  float sideways in an endless loop and pause on hover. As the intro lifts, the
  rows glide in from alternating sides. Choosing an era or searching shows the
  pieces standing still, as does a device set to reduce motion. The pop-up lives
  in modal.js.
*/

const ROW_COUNT = 3;
const ROW_SECONDS = [110, 135, 120]; // one full loop of each row; higher = slower
// A varied rhythm: each piece gets a size and a drop, repeating along the wall
const SIZES = [1, 0.8, 1.12, 0.88, 1.05, 0.76];
const DROPS = [0, 56, 14, 72, 30, 48];
const MENU = (typeof ERA_MENU !== "undefined" ? ERA_MENU : []).concat([{ label: "All", tags: null }]);

const eraNav = document.getElementById("era-nav");

const wall = document.getElementById("gallery-wall");
const noResults = document.getElementById("no-results");
const searchInput = document.getElementById("search-input");

let searchTerm = "";
let activeEra = "All";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Era menu ---------- */

function renderEraNav() {
  eraNav.innerHTML = "";
  MENU.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = item.label;
    btn.setAttribute("aria-pressed", String(item.label === activeEra));
    btn.addEventListener("click", () => {
      activeEra = item.label;
      renderEraNav();
      renderWall();
    });
    eraNav.appendChild(btn);
  });
}

function matchesEra(art) {
  const item = MENU.find((m) => m.label === activeEra);
  if (!item || !item.tags) return true;
  return (art.tags || []).some((tag) => item.tags.includes(tag));
}

/* ---------- Wall ---------- */

function getVisibleList() {
  let list = PIECES.filter(matchesEra);

  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    list = list.filter(
      (art) =>
        art.title.toLowerCase().includes(term) ||
        art.artist.toLowerCase().includes(term)
    );
  }

  return list;
}

function renderTile(art, list, index, { copy = false } = {}) {
  const tile = document.createElement("button");
  tile.type = "button";
  tile.className = "art-tile";
  tile.style.setProperty("--size", SIZES[index % SIZES.length]);
  tile.style.setProperty("--drop", `${DROPS[index % DROPS.length]}px`);
  tile.setAttribute("aria-label", `View ${art.title} by ${art.artist}`);
  if (copy) {
    // Repeats exist only to make the loop seamless, so keyboards and screen readers skip them
    tile.tabIndex = -1;
    tile.setAttribute("aria-hidden", "true");
  }

  tile.innerHTML = `
    <img src="${art.image}" alt="">
    <span class="art-tile-title">${art.title}</span>
    ${art.depicted ? `<span class="art-tile-badge">${art.depicted}</span>` : ""}
  `;

  const img = tile.querySelector("img");
  img.addEventListener("load", () => img.classList.add("loaded"));
  // In case the image is already cached and "load" won't fire again
  if (img.complete) img.classList.add("loaded");

  tile.addEventListener("click", () => Modal.open(list, list.indexOf(art)));
  return tile;
}

function renderFloating() {
  wall.className = "gallery-wall is-floating";
  for (let r = 0; r < ROW_COUNT; r++) {
    const pieces = PIECES.filter((art, i) => i % ROW_COUNT === r);
    const row = document.createElement("div");
    row.className = "float-row";
    const track = document.createElement("div");
    track.className = "float-track" + (r % 2 ? " is-reversed" : "");
    track.style.setProperty("--seconds", `${ROW_SECONDS[r % ROW_SECONDS.length]}s`);

    // Four copies of the row: the animation slides by exactly half the track
    // (two copies), so the loop is seamless and still fills very wide screens.
    for (let copy = 0; copy < 4; copy++) {
      pieces.forEach((art, i) => {
        track.appendChild(renderTile(art, PIECES, i + r * 2, { copy: copy > 0 }));
      });
    }
    row.appendChild(track);
    wall.appendChild(row);
  }
}

function renderStill(list) {
  wall.className = "gallery-wall";
  list.forEach((art, i) => wall.appendChild(renderTile(art, list, i)));
}

function renderWall() {
  const list = getVisibleList();

  wall.innerHTML = "";
  noResults.hidden = list.length > 0;

  if (!reducedMotion && activeEra === "All" && !searchTerm) renderFloating();
  else renderStill(list);
}

// Called by intro.js as the curtain lifts: each row glides in from alternating
// sides and slows to a stop in place, while its paintings keep floating.
function playWallEntrance() {
  [...wall.querySelectorAll(".float-row")].forEach((row, i) => {
    const from = i % 2 ? -100 : 100;
    row.animate(
      [{ transform: `translateX(${from}vw)` }, { transform: "translateX(0)" }],
      { duration: 2600, delay: i * 140, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" }
    );
  });
}

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value.trim();
  renderWall();
});

/* ---------- Era links (footer, or arriving from another page) ---------- */

function showEra(label) {
  if (!MENU.some((m) => m.label === label)) return;
  activeEra = label;
  renderEraNav();
  renderWall();
}

function scrollToGallery() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = reduced ? "auto" : "smooth";
  document.querySelector(".controls").scrollIntoView({ behavior, block: "start" });
}

// Footer era links filter in place instead of reloading the page
document.getElementById("site-footer").addEventListener("click", (e) => {
  const link = e.target.closest("a[data-era]");
  if (!link) return;
  e.preventDefault();
  showEra(link.dataset.era);
  history.replaceState(null, "", "?era=" + encodeURIComponent(link.dataset.era));
  scrollToGallery();
});

// index.html?era=Napoleonic → open with that era selected
const eraFromUrl = new URLSearchParams(location.search).get("era");
if (MENU.some((m) => m.label === eraFromUrl)) activeEra = eraFromUrl;

renderEraNav();
renderWall();
