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
showTheme(preference ?? root.dataset.theme);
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
