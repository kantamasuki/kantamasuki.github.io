// Language links work with both a local file and a GitHub Pages URL.
if (new URLSearchParams(location.search).get("lang") === "ja") {
  document.documentElement.lang = "ja";
  document.title = "増木 貫太 | Kanta Masuki";
  document.querySelector(".alternate").lang = "en";
  document.querySelector("[data-lang=en]").removeAttribute("aria-current");
  document.querySelector("[data-lang=ja]").setAttribute("aria-current", "true");
  for (const element of document.querySelectorAll("[data-ja]")) {
    element.textContent = element.dataset.ja;
  }
}
