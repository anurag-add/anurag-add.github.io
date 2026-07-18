// Theme toggle with localStorage persistence; respects prefers-color-scheme by default.
(function () {
  const stored = localStorage.getItem("theme");
  const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const theme = stored || preferred;
  document.documentElement.setAttribute("data-theme", theme);

  window.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const sync = () => {
      btn.textContent = document.documentElement.getAttribute("data-theme") === "dark" ? "☀ light" : "◐ dark";
    };
    sync();
    btn.addEventListener("click", function () {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      sync();
    });
  });
})();

// BibTeX toggle + copy buttons on publication entries.
window.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-bibtex-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const box = document.getElementById(btn.getAttribute("data-bibtex-toggle"));
      if (box) box.classList.toggle("open");
    });
  });
  document.querySelectorAll("[data-bibtex-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const box = document.getElementById(btn.getAttribute("data-bibtex-copy"));
      if (!box) return;
      navigator.clipboard.writeText(box.textContent.trim()).then(function () {
        const old = btn.textContent;
        btn.textContent = "copied ✓";
        setTimeout(function () { btn.textContent = old; }, 1400);
      });
    });
  });
});
