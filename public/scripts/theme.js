const button = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
} else {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", prefersDark);
}

updateIcon();

button?.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");

    const isDark = document.documentElement.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    updateIcon();
});

function updateIcon() {
    if (!button) return;

    const dark = document.documentElement.classList.contains("dark");

    button.textContent = dark ? "☀️" : "🌙";
}