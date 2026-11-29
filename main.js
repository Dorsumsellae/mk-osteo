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

// Sections situées sous l'écran au chargement : révélées quand elles y entrent
const pendingSections = [...document.querySelectorAll("main > .section")].filter(
  (section) => section.getBoundingClientRect().top > window.innerHeight
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove("is-pending");
        revealObserver.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px" }
  );
  for (const section of pendingSections) {
    section.classList.add("is-pending");
    revealObserver.observe(section);
  }
}

// Carte du secteur : chaque palier de frais déploie sa zone depuis Condéon
const feeButtons = document.querySelectorAll(".fee[data-zone]");
const mapStatus = document.getElementById("map-status");

for (const button of feeButtons) {
  button.addEventListener("click", () => {
    const wasPressed = button.getAttribute("aria-pressed") === "true";
    for (const other of feeButtons) other.setAttribute("aria-pressed", "false");
    for (const zone of document.querySelectorAll(".map-zone")) zone.classList.remove("is-visible");
    if (wasPressed) {
      mapStatus.textContent = "";
      return;
    }
    button.setAttribute("aria-pressed", "true");
    document.querySelector(`.map-zone[data-zone="${button.dataset.zone}"]`).classList.add("is-visible");
    const label = [...button.querySelector("span").childNodes]
      .filter((node) => node.nodeType === Node.TEXT_NODE)
      .map((node) => node.textContent.trim())
      .join(" : ");
    mapStatus.textContent = `Zone affichée sur la carte : ${label}`;
  });
}
