const toggle = document.querySelector("[data-theme-toggle]");
const icon = toggle.querySelector("span");
const root = document.documentElement;
const themeColor = document.querySelector('meta[name="theme-color"]');
const preferenceKey = "x14oji3-theme";

function showTheme(theme) {
  const isLight = theme !== "dark";
  root.dataset.theme = isLight ? "light" : "dark";
  icon.textContent = isLight ? "☾" : "☼";
  const label = isLight ? "切换到深色模式" : "切换到浅色模式";
  toggle.setAttribute("aria-label", label);
  toggle.title = label;
  themeColor.content = isLight ? "#f8f7f3" : "#172029";
}

let preference = null;
try {
  preference = localStorage.getItem(preferenceKey);
} catch {
  // The switch still works for the current page when storage is unavailable.
}
showTheme(preference);
toggle.hidden = false;

toggle.addEventListener("click", () => {
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  showTheme(theme);
  try {
    localStorage.setItem(preferenceKey, theme);
  } catch {
    // The chosen theme is already applied to the page.
  }
});

const navigation = Array.from(document.querySelectorAll(".nav a"));
const sections = navigation.map(link => document.querySelector(link.hash));
let scheduled = false;
function updateNavigation() {
  const edge = document.querySelector(".masthead").getBoundingClientRect().bottom + 40;
  let selected = 0;
  // Notes and Contact may share a row on wide screens.
  for (let i = 1; i < sections.length; i++) {
    const top = sections[i].getBoundingClientRect().top;
    if (top <= edge && (i === 1 || top > sections[selected].getBoundingClientRect().top || location.hash === navigation[i].hash)) selected = i;
  }
  const target = navigation.findIndex(link => link.hash === location.hash);
  if (target > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 &&
      sections[target].getBoundingClientRect().top < window.innerHeight) selected = target;
  navigation.forEach((link, i) => {
    if (i === selected) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  scheduled = false;
}
function scheduleNavigation() {
  if (!scheduled) requestAnimationFrame(updateNavigation);
  scheduled = true;
}
window.addEventListener("scroll", scheduleNavigation, { passive: true });
window.addEventListener("resize", scheduleNavigation);
window.addEventListener("hashchange", scheduleNavigation);
updateNavigation();
