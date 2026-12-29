// @license magnet:?xt=urn:btih:5ac446d35272cc2e4e85e4325b146d0b7ca8f50c&dn=unlicense.txt Unlicense

// Pick any recipe except the current one
const links = [...document.querySelectorAll("#choices a")].filter(a => a.href !== document.referrer);
location.replace(links[Math.floor(Math.random() * links.length)].href);
// @license-end
