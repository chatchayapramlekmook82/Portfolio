const rootElement = document.documentElement;
const themeToggleButton = document.getElementById("theme-toggle");

// แก้ไขข้อความบนปุ่มสลับโหมดสว่าง/มืดตรงนี้
const THEME_LABELS = {
  light: "โหมดมืด",
  dark: "โหมดสว่าง",
};

function applyTheme(theme) {
  rootElement.setAttribute("data-bs-theme", theme);

  if (themeToggleButton) {
    themeToggleButton.textContent = THEME_LABELS[theme];
    themeToggleButton.setAttribute("aria-pressed", String(theme === "dark"));
  }
}

if (themeToggleButton) {
  const initialTheme = rootElement.getAttribute("data-bs-theme") === "dark" ? "dark" : "light";
  applyTheme(initialTheme);

  themeToggleButton.addEventListener("click", () => {
    const currentTheme = rootElement.getAttribute("data-bs-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });
}
