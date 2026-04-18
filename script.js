(function () {
  "use strict";

  var THEME_KEY = "intro-page-theme";

  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  function setStoredTheme(value) {
    try {
      localStorage.setItem(THEME_KEY, value);
    } catch (e) {
      /* ignore */
    }
  }

  function getPreferredTheme() {
    var stored = getStoredTheme();
    if (stored === "light" || stored === "dark") return stored;
    return "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme === "light" ? "light" : "dark");
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.textContent = theme === "light" ? "🌙" : "☀️";
      btn.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
    }
  }

  function initTheme() {
    applyTheme(getPreferredTheme());
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var cur = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
        var next = cur === "light" ? "dark" : "light";
        setStoredTheme(next);
        applyTheme(next);
      });
    }
    if (window.matchMedia) {
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
        if (!getStoredTheme()) applyTheme(e.matches ? "dark" : "light");
      });
    }
  }

  function smoothScrollTo(hash) {
    var id = hash.replace(/^#/, "");
    var el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function initNav() {
    var nav = document.getElementById("site-nav");
    var sidebar = document.querySelector(".sidebar");
    var toggle = document.querySelector(".nav-toggle");
    var links = nav ? nav.querySelectorAll('a[href^="#"]') : [];

    if (toggle && sidebar && nav) {
      toggle.addEventListener("click", function () {
        var open = !sidebar.classList.contains("menu-open");
        sidebar.classList.toggle("menu-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      });
    }

    links.forEach(function (a) {
      a.addEventListener("click", function (e) {
        var href = a.getAttribute("href");
        if (href && href.length > 1 && href.startsWith("#")) {
          e.preventDefault();
          smoothScrollTo(href);
          if (sidebar && sidebar.classList.contains("menu-open")) {
            sidebar.classList.remove("menu-open");
            if (toggle) {
              toggle.setAttribute("aria-expanded", "false");
              toggle.setAttribute("aria-label", "Open menu");
            }
          }
        }
      });
    });
  }

  var sectionIds = ["about", "journey", "impact", "leadership", "connect"];

  function initScrollSpy() {
    var navLinks = document.querySelectorAll(".side-nav-list a[href^='#']");
    if (!navLinks.length || !("IntersectionObserver" in window)) return;

    var map = {};
    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) map[id] = el;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          navLinks.forEach(function (link) {
            var href = link.getAttribute("href");
            link.classList.toggle("is-active", href === "#" + id);
          });
        });
      },
      {
        rootMargin: "-42% 0px -42% 0px",
        threshold: 0
      }
    );

    Object.keys(map).forEach(function (id) {
      observer.observe(map[id]);
    });
  }

  function initReveal() {
    var els = document.querySelectorAll(".block");
    if (!els.length) return;
    els.forEach(function (el) {
      el.classList.add("reveal");
    });

    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var obs = new IntersectionObserver(
      function (entries, o) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          o.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );

    els.forEach(function (el) {
      obs.observe(el);
    });
  }

  function initToTop() {
    var btn = document.getElementById("toTop");
    if (!btn) return;

    function toggleVisibility() {
      btn.classList.toggle("is-visible", window.scrollY > 280);
    }

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    btn.addEventListener("click", function () {
      var topEl = document.getElementById("top");
      if (topEl && typeof topEl.scrollIntoView === "function") {
        topEl.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  function initJourneyMore() {
    var btn = document.getElementById("journeyViewMore");
    var panel = document.getElementById("journeyMore");
    if (!btn || !panel) return;

    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var next = !expanded;
      btn.setAttribute("aria-expanded", next ? "true" : "false");
      panel.hidden = !next;
      var label = btn.querySelector(".timeline-view-more-text");
      if (label) {
        label.textContent = next ? "View less" : "View more";
      }
    });
  }

  function setYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initNav();
    initScrollSpy();
    initReveal();
    initToTop();
    initJourneyMore();
    setYear();
  });
})();
