// @license magnet:?xt=urn:btih:5ac446d35272cc2e4e85e4325b146d0b7ca8f50c&dn=unlicense.txt Unlicense

const list = document.getElementById("sort-list");
const compare = {
  title: (a, b) => a.dataset.title.localeCompare(b.dataset.title),
  updated: (a, b) => b.dataset.updated.localeCompare(a.dataset.updated),
  authored: (a, b) => b.dataset.authored - a.dataset.authored || compare.title(a, b),
  contributed: (a, b) => b.dataset.contributed - a.dataset.contributed || compare.title(a, b),
};
const buttons = document.querySelectorAll("[data-sort]");
for (const button of buttons) {
  button.addEventListener("click", () => {
    list.append(...[...list.children].sort(compare[button.dataset.sort]));
    for (const b of buttons) b.setAttribute("aria-pressed", b === button);
  });
}
// @license-end
