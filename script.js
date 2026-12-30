// Content is readable without JavaScript; these controls enhance the architecture.
const architecture = document.querySelector("[data-architecture]");
const tabs = [...architecture.querySelectorAll("[data-stage]")];
const panels = tabs.map((tab) => document.getElementById(tab.dataset.stage));
const pipeline = architecture.querySelector(".pipeline");

pipeline.setAttribute("role", "tablist");
pipeline.setAttribute("aria-orientation", "vertical");
architecture.classList.add("is-enhanced");

function selectStage(index, focus = false) {
  tabs.forEach((tab, i) => {
    const selected = i === index;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[i].hidden = !selected;
  });
  if (focus) tabs[index].focus();
}

tabs.forEach((tab, index) => {
  tab.id = "tab-" + tab.dataset.stage;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panels[index].id);
  panels[index].setAttribute("role", "tabpanel");
  panels[index].setAttribute("aria-labelledby", tab.id);

  tab.addEventListener("click", (event) => {
    event.preventDefault();
    selectStage(index);
    history.replaceState(null, "", tab.getAttribute("href"));
  });

  tab.addEventListener("keydown", (event) => {
    let next;
    if (event.key === "ArrowDown") next = (index + 1) % tabs.length;
    if (event.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (event.key === " ") next = index;
    if (next === undefined) return;
    event.preventDefault();
    selectStage(next, true);
    history.replaceState(null, "", tabs[next].getAttribute("href"));
  });
});

function revealHash() {
  let id;
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  const stageIndex = panels.findIndex((panel) => panel.id === id);
  if (stageIndex !== -1) selectStage(stageIndex);
  const target = document.getElementById(id);
  const details = target?.closest("details");
  if (details) details.open = true;
}

selectStage(3);
revealHash();
window.addEventListener("hashchange", revealHash);

// Keep the plain navigation available if the script never runs.
const header = document.querySelector(".site-header");
const nav = header.querySelector(".site-nav");
const menu = header.querySelector(".menu-toggle");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = [...navLinks, header.querySelector(".contact-link")].map(link => document.querySelector(link.hash));
document.documentElement.classList.add("enhanced");
menu.hidden = false;

function setMenu(open) {
  nav.classList.toggle("expanded", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menu.addEventListener("click", () => {
  const opening = !nav.classList.contains("expanded");
  setMenu(opening);
  if (opening) navLinks[0].focus();
});
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("focusin", event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("expanded")) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia("(max-width: 740px)").addEventListener("change", () => setMenu(false));

function markSection() {
  const atEnd = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight;
  const current = atEnd ? sections.at(-1) : sections.findLast(section => section.getBoundingClientRect().top <= innerHeight * .32);
  for (const link of navLinks) {
    if (link.hash === "#" + current?.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

const observer = new IntersectionObserver(markSection, { rootMargin: "-30% 0px -68% 0px" });
sections.forEach(section => observer.observe(section));
// Observe the end separately for contact sections shorter than the viewport.
new IntersectionObserver(markSection, { threshold: 1 }).observe(document.querySelector("footer"));
markSection();
