export function initTheme() {
    const themeBtn = document.querySelector(".theme-toggle");
    function updateThemeButton() {
        const isDark = document.body.classList.contains("dark");
        themeBtn.textContent = isDark ? "☀" : "☾";
        themeBtn.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
        themeBtn.setAttribute("aria-pressed", String(isDark));
    }
    function applyTheme(dark) {
        document.body.classList.toggle("dark", dark);
        updateThemeButton();
    }
    applyTheme(localStorage.getItem("theme") === "dark");
    themeBtn.addEventListener("click", () => {
        const dark = !document.body.classList.contains("dark");
        applyTheme(dark);
        localStorage.setItem("theme", dark ? "dark" : "light");
    });
}
