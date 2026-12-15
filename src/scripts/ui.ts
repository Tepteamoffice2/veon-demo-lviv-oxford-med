// Small UI behaviours. Everything works without JS too: menus and the booking sheet are <details>,
// the bottom bar is simply always shown, and the directory list is fully open.

// 1. Disclosures (<details> menu and booking sheet): Esc closes, a click on a link inside or outside closes.
const disclosures = Array.from(document.querySelectorAll<HTMLDetailsElement>("[data-menu], [data-book]"));
const closeAll = (except?: HTMLDetailsElement) => disclosures.forEach((d) => { if (d !== except) d.open = false; });
disclosures.forEach((d) => {
  d.addEventListener("toggle", () => { if (d.open) closeAll(d); });
  d.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    if (t.closest("a[href]")) d.open = false;
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const open = disclosures.find((d) => d.open);
  if (open) { open.open = false; open.querySelector<HTMLElement>("summary")?.focus(); }
});
document.addEventListener("click", (e) => {
  const t = e.target as Node;
  disclosures.forEach((d) => { if (d.open && !d.contains(t)) d.open = false; });
});

// 2. Bottom bar (< 1024 px): slides in once the hero call button has left the viewport.
const bar = document.querySelector<HTMLElement>("[data-bottom-bar]");
const heroCta = document.querySelector<HTMLElement>("[data-hero-cta]");
if (bar && heroCta && "IntersectionObserver" in window) {
  bar.classList.add("is-armed");
  new IntersectionObserver(([entry]) => {
    const gone = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    bar.classList.toggle("is-shown", gone);
    if (!gone) { const book = bar.querySelector<HTMLDetailsElement>("[data-book]"); if (book) book.open = false; }
  }).observe(heroCta);
}

// 3. Directory of directions on phones: first items visible, "Показати всі" opens the rest.
const list = document.querySelector<HTMLElement>("[data-directory]");
const toggle = document.querySelector<HTMLButtonElement>("[data-directory-toggle]");
if (list && toggle) {
  const mq = window.matchMedia("(max-width: 599px)");
  const apply = () => {
    if (mq.matches && toggle.getAttribute("aria-expanded") !== "true") {
      list.classList.add("is-collapsed");
      toggle.hidden = false;
    } else if (!mq.matches) {
      list.classList.remove("is-collapsed");
      toggle.hidden = true;
    }
  };
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    list.classList.toggle("is-collapsed", open);
    toggle.textContent = open ? "Показати всі напрями" : "Згорнути список";
  });
  mq.addEventListener("change", apply);
  apply();
}
