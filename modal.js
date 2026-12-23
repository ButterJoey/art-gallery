/*
  The artwork pop-up (modal) with prev/next, shared by the gallery and
  timeline pages. Each page calls:
    Modal.open(list, index)   — show list[index]; prev/next move through list
    Modal.isOpen()
  Needs the #modal-overlay markup from index.html / timeline.html.
*/

// Skip half-filled template entries (no title or image yet) so they don't show up broken.
const PIECES = ARTWORKS.filter(
  (art) => art.title && art.title.trim() && art.image && !art.image.endsWith("/.jpg")
);

// "Between 1825 and 1827" → "1825–1827", so dates sit neatly after a name
function madeDate(art) {
  return String(art.year || "").replace(/^Between (\d+) and (\d+)$/i, "$1–$2");
}

const Modal = (() => {
  const overlay = document.getElementById("modal-overlay");
  const image = document.getElementById("modal-image");
  const text = document.getElementById("modal-text");
  const year = document.getElementById("modal-year");
  const title = document.getElementById("modal-title");
  const meta = document.getElementById("modal-meta");
  const description = document.getElementById("modal-description");
  const closeBtn = document.getElementById("modal-close");
  const prevBtn = document.getElementById("modal-prev");
  const nextBtn = document.getElementById("modal-next");

  const nav = document.getElementById("modal-nav");

  let opener = null; // gets keyboard focus back on close
  let list = [];
  let index = -1;

  function show(art) {
    image.src = art.image;
    image.alt = art.title;
    title.textContent = art.title;
    year.textContent = art.depicted || "";
    year.hidden = !art.depicted;
    const made = madeDate(art);
    meta.textContent = `${art.artist}${made ? ", " + made : ""}${art.medium ? " · " + art.medium : ""}`;

    description.innerHTML = art.description
      .split("\n\n")
      .map((para) => `<p>${para}</p>`)
      .join("");

    nav.hidden = list.length < 2;
    [[prevBtn, -1], [nextBtn, 1]].forEach(([btn, offset]) => {
      const other = list[(index + offset + list.length) % list.length];
      btn.querySelector("strong").textContent = other.title;
    });
    text.scrollTop = 0;
    overlay.scrollTop = 0;
  }

  function open(newList, newIndex) {
    list = newList;
    index = newIndex;
    opener = document.activeElement;
    overlay.hidden = false;
    show(list[index]);
    document.body.style.overflow = "hidden";
    closeBtn.focus({ preventScroll: true });
  }

  function showByOffset(offset) {
    if (list.length === 0) return;
    index = (index + offset + list.length) % list.length;
    show(list[index]);
  }

  function close() {
    overlay.hidden = true;
    document.body.style.overflow = "";
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
  }

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", () => showByOffset(-1));
  nextBtn.addEventListener("click", () => showByOffset(1));

  document.addEventListener("keydown", (e) => {
    if (overlay.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") showByOffset(-1);
    if (e.key === "ArrowRight") showByOffset(1);
    if (e.key === "Tab") {
      // Keep Tab inside the pop-up
      const stops = nav.hidden ? [closeBtn, text] : [closeBtn, text, prevBtn, nextBtn];
      const at = stops.indexOf(document.activeElement);
      e.preventDefault();
      stops[(at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length].focus();
    }
  });

  return { open, close, isOpen: () => !overlay.hidden };
})();
