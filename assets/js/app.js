const toggle = document.querySelector("#theme");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let preference;

try {
  preference = localStorage.getItem("theme");
} catch {
  // Storage may be unavailable in private or local browsing.
}

function applyTheme() {
  const dark = preference ? preference === "dark" : systemTheme.matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  toggle.textContent = dark ? "Switch to light mode" : "Switch to dark mode";
}

applyTheme();
toggle.hidden = false;
systemTheme.addEventListener("change", applyTheme);

toggle.addEventListener("click", () => {
  preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme();
  try {
    localStorage.setItem("theme", preference);
  } catch {
    // The current page still uses the selected theme.
  }
});
