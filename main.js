const toggle = document.querySelector(".menu-toggle");
const panel = document.getElementById("menu-panel");

function setOpen(open) {
  toggle.setAttribute("aria-expanded", String(open));
  panel.hidden = !open;
}

toggle.addEventListener("click", () => {
  setOpen(panel.hidden);
});

panel.addEventListener("click", (event) => {
  if (event.target.closest("a")) setOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !panel.hidden) {
    setOpen(false);
    toggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (!panel.hidden && !event.target.closest(".site-header")) setOpen(false);
});

// En-tête réduit pendant le défilement ; deux seuils pour éviter l'oscillation quand sa hauteur change
const header = document.querySelector(".site-header");

function updateHeader() {
  if (window.scrollY > 120) header.classList.add("is-compact");
  else if (window.scrollY < 20) header.classList.remove("is-compact");
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
