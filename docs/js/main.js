(function () {
  "use strict";

  // ---- Footer year ----
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Theme toggle (persisted) ----
  var root = document.documentElement;
  var THEME_KEY = "tombytee-theme";

  function applyTheme(theme) {
    if (theme === "light" || theme === "dark") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
  }

  function currentTheme() {
    var stored = null;
    try { stored = localStorage.getItem(THEME_KEY); } catch (e) {}
    return stored;
  }

  function toggleTheme() {
    var prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    var stored = currentTheme();
    var effective = stored || (prefersLight ? "light" : "dark");
    var next = effective === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  }

  applyTheme(currentTheme());

  var themeToggle = document.getElementById("themeToggle");
  var railThemeToggle = document.getElementById("railThemeToggle");
  if (themeToggle) themeToggle.addEventListener("click", toggleTheme);
  if (railThemeToggle) railThemeToggle.addEventListener("click", toggleTheme);

  // ---- Mobile drawer ----
  var menuToggle = document.getElementById("menuToggle");
  var drawer = document.getElementById("drawer");
  var scrim = document.getElementById("scrim");

  function openDrawer() {
    drawer.classList.add("open");
    scrim.classList.add("open");
  }
  function closeDrawer() {
    drawer.classList.remove("open");
    scrim.classList.remove("open");
  }
  if (menuToggle) menuToggle.addEventListener("click", openDrawer);
  if (scrim) scrim.addEventListener("click", closeDrawer);
  document.querySelectorAll(".drawer-item").forEach(function (a) {
    a.addEventListener("click", closeDrawer);
  });

  // ---- Active section highlighting (rail + drawer) ----
  var sections = document.querySelectorAll("main section[id]");
  var railItems = document.querySelectorAll(".rail-item[data-target]");
  var drawerItems = document.querySelectorAll(".drawer-item[data-target]");

  function setActive(id) {
    railItems.forEach(function (el) {
      el.classList.toggle("active", el.dataset.target === id);
    });
    drawerItems.forEach(function (el) {
      el.classList.toggle("active", el.dataset.target === id);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { io.observe(s); });
  }
})();
