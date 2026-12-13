/* Mahalakshmi Ethnic Wear — 2026 refresh. Dependency-free. */
(() => {
  const WA_NUMBER = "917075535652";
  const SHADES = [
    { name: "Rani pink",    color: "#C2185B", on: "#FFFFFF" },
    { name: "Peacock",      color: "#0E7C7B", on: "#FFFFFF" },
    { name: "Marigold",     color: "#EBA00B", on: "#25102B" },
    { name: "Wine",         color: "#7B1E3A", on: "#FFFFFF" },
    { name: "Parrot green", color: "#2F7A1E", on: "#FFFFFF" },
    { name: "Royal blue",   color: "#2B3A9F", on: "#FFFFFF" }
  ];

  let shade = SHADES[0];
  let chosen = false; // only mention a colour in WhatsApp once the visitor picks one

  const root = document.documentElement;
  const waUrl = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  const colourLine = () => (chosen ? ` My colour idea: ${shade.name}.` : "");

  /* ---- Colour picker: builds every [data-swatches] group ---- */
  const groups = document.querySelectorAll("[data-swatches]");
  groups.forEach((group) => {
    SHADES.forEach((s, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "swatch";
      b.style.setProperty("--sw", s.color);
      b.setAttribute("aria-label", s.name);
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", () => applyShade(s));
      group.appendChild(b);
    });
  });

  function applyShade(s) {
    shade = s;
    chosen = true;
    root.style.setProperty("--accent", s.color);
    root.style.setProperty("--on-accent", s.on);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#FFF8F6");
    document.querySelectorAll("[data-shade-name]").forEach((el) => (el.textContent = s.name));
    groups.forEach((g) =>
      [...g.children].forEach((b, i) => b.setAttribute("aria-pressed", String(SHADES[i] === s)))
    );
    updateWhatsAppLinks();
  }

  /* ---- WhatsApp links: [data-wa] (optional value = what they're asking about) ---- */
  function updateWhatsAppLinks() {
    document.querySelectorAll("[data-wa]").forEach((el) => {
      const topic = el.dataset.wa;
      const intro = "Hi Mahalakshmi Ethnic Wear! ";
      const ask = topic ? `I’m interested in ${topic}.` : "I’d love to know more.";
      el.href = waUrl(intro + ask + colourLine());
    });
  }
  updateWhatsAppLinks();

  /* ---- Enquiry form -> WhatsApp (nothing stored) ---- */
  const form = document.getElementById("whatsapp-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const get = (k) => String(d.get(k) || "").trim();
    const lines = ["Hi Mahalakshmi Ethnic Wear!"];
    if (get("name"))     lines.push(`Name: ${get("name")}`);
    if (get("interest")) lines.push(`Looking for: ${get("interest")}`);
    if (chosen)          lines.push(`Colour idea: ${shade.name}`);
    if (get("details"))  lines.push(`Details: ${get("details")}`);
    if (get("phone"))    lines.push(`Phone: ${get("phone")}`);
    const url = waUrl(lines.join("\n"));
    const w = window.open(url, "_blank", "noopener");
    if (!w) window.location.href = url;
  });

  /* ---- Header: border on scroll, mobile menu ---- */
  const header = document.querySelector("[data-header]");
  const onScroll = () => header?.classList.toggle("is-stuck", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("main-nav");
  const setMenu = (open) => {
    toggle?.setAttribute("aria-expanded", String(open));
    toggle?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav?.classList.toggle("is-open", open);
  };
  toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav?.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---- Preserved brand images: fall back gracefully if a file is missing ---- */
  document.querySelectorAll("img[data-asset]").forEach((img) => {
    const frame = img.closest("[data-asset-frame]");
    const miss = () => frame?.classList.add("is-missing");
    img.addEventListener("error", miss);
    if (img.complete && img.naturalWidth === 0) miss();
  });

  /* ---- Footer year ---- */
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
