// Language links work with both a local file and a GitHub Pages URL.
if (new URLSearchParams(location.search).get("lang") === "ja") {
  document.documentElement.lang = "ja";
  document.title = "増木 貫太 | Kanta Masuki";
  document.querySelector(".alternate").lang = "en";
  document.querySelector("[data-lang=en]").removeAttribute("aria-current");
  document.querySelector("[data-lang=ja]").setAttribute("aria-current", "true");
  for (const link of document.querySelectorAll("[data-href-ja]")) {
    link.href = link.dataset.hrefJa;
  }
  for (const element of document.querySelectorAll("[data-ja]")) {
    element.textContent = element.dataset.ja;
  }
}

const sections = [...document.querySelectorAll("main > section")];
const menu = document.querySelector("nav");
for (const link of menu.querySelectorAll("a")) link.dataset.label = link.textContent;

function showSection() {
  const current = sections.find(section => "#" + section.id === location.hash) || sections[0];
  for (const section of sections) section.hidden = section !== current;
  for (const link of menu.querySelectorAll("a")) {
    if (link.hash === "#" + current.id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  for (const link of document.querySelectorAll(".languages a")) {
    link.hash = current.id;
  }
  window.scrollTo(0, 0);
}

// Keep the menu in place instead of jumping to the fragment's position.
document.querySelector("header").addEventListener("click", event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (link.hash !== location.hash) history.pushState(null, "", link.hash);
  showSection();
});
window.addEventListener("hashchange", showSection);
window.addEventListener("load", () => requestAnimationFrame(() => window.scrollTo(0, 0)));
showSection();
