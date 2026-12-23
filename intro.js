/*
  Runs the Veni Vidi intro on the home page: the panel wipes in, the wordmark
  rises, the featured piece slides in, then it lifts away like a curtain
  to reveal the gallery. The featured piece is the one marked featured in art.js.
*/

const FEATURED = PIECES.find((art) => art.featured) || PIECES[0];

const intro = document.getElementById("intro");
const introImage = document.getElementById("intro-image");
const introFeatured = document.getElementById("intro-featured");
const introFeaturedTitle = document.getElementById("intro-featured-title");
const introEnter = document.getElementById("intro-enter");

const INTRO_STEPS = [
  ["is-panel", 300],  // panel wipes in
  ["is-word", 1500],  // wordmark rises
  ["is-art", 2500],   // featured piece slides in behind
];
let introTimers = [];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// True when a link inside the site brought the visitor here (e.g. from the
// timeline). The intro plays on every other visit and on every refresh.
function cameFromThisSite() {
  const nav = performance.getEntriesByType("navigation")[0];
  if (nav && nav.type === "reload") return false;
  try {
    return new URL(document.referrer).origin === location.origin;
  } catch (e) {
    return false; // no referrer: typed in, a bookmark, or a link from elsewhere
  }
}

function clearIntroTimers() {
  introTimers.forEach((t) => clearTimeout(t));
  introTimers = [];
}

function isSettled() {
  return intro.classList.contains("is-settled");
}

function playIntro() {
  clearIntroTimers();
  // Reset to the blank wall instantly, then animate forward.
  intro.classList.add("no-anim");
  intro.classList.remove("is-panel", "is-word", "is-art", "is-settled");
  document.body.classList.add("intro-active");
  window.scrollTo(0, 0);
  void intro.offsetWidth; // force the reset to apply before re-enabling transitions
  intro.classList.remove("no-anim");

  INTRO_STEPS.forEach(([cls, ms]) => {
    introTimers.push(setTimeout(() => intro.classList.add(cls), ms));
  });
}

function settleIntro({ animate = true } = {}) {
  if (isSettled()) return;
  clearIntroTimers();
  if (!animate) intro.classList.add("no-anim");
  intro.classList.add("is-panel", "is-word", "is-art", "is-settled");
  document.body.classList.remove("intro-active");
  if (animate) {
    playWallEntrance();
  } else {
    void intro.offsetWidth;
    intro.classList.remove("no-anim");
  }
}

function setupIntro() {
  if (!FEATURED) return;
  // Stop the browser from jumping back down the page on reload while the intro plays.
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  introImage.src = FEATURED.image;
  introImage.alt = FEATURED.title;
  introFeaturedTitle.textContent =
    `${FEATURED.title} — ${FEATURED.artist}${FEATURED.year ? ", " + FEATURED.year : ""}`;

  if (prefersReducedMotion() || cameFromThisSite()) {
    settleIntro({ animate: false });
    if (location.hash) jumpToEra(location.hash.slice(1));
  } else {
    // Browsing the timeline leaves a tag like #c19 in the address. Drop it so
    // a refresh or bookmark still opens with the intro, from the top.
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    playIntro();
  }

  introEnter.addEventListener("click", () => settleIntro());
  introFeatured.addEventListener("click", () => Modal.open(PIECES, PIECES.indexOf(FEATURED)));

  // While the intro is up, the first scroll / swipe / scroll key settles it.
  const settleOnScroll = () => {
    if (!isSettled() && !Modal.isOpen()) settleIntro();
  };
  window.addEventListener("wheel", settleOnScroll, { passive: true });
  window.addEventListener("touchmove", settleOnScroll, { passive: true });
  document.addEventListener("keydown", (e) => {
    if (isSettled() || Modal.isOpen()) return;
    if (["ArrowDown", "PageDown", " ", "End"].includes(e.key)) {
      e.preventDefault();
      settleIntro();
    }
  });
}

setupIntro();
