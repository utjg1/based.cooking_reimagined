// @license magnet:?xt=urn:btih:5ac446d35272cc2e4e85e4325b146d0b7ca8f50c&dn=unlicense.txt Unlicense

const list = document.getElementById("all-recipes");
const compare = {
  title: (a, b) => a.dataset.title.localeCompare(b.dataset.title),
  updated: (a, b) => b.dataset.updated.localeCompare(a.dataset.updated),
};
const buttons = document.querySelectorAll("[data-sort]");
for (const button of buttons) {
  button.addEventListener("click", () => {
    list.append(...[...list.children].sort(compare[button.dataset.sort]));
    for (const b of buttons) b.setAttribute("aria-pressed", b === button);
  });
}
// @license-end
