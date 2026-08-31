(function () {
  "use strict";

  // Footer / index year
  var year = new Date().getFullYear();
  var yearEl = document.getElementById("year");
  var footYearEl = document.getElementById("footYear");
  if (yearEl) yearEl.textContent = year;
  if (footYearEl) footYearEl.textContent = year;

  // Mobile nav toggle
  var toggle = document.getElementById("navToggle");
  var rail = document.getElementById("index");

  if (toggle && rail) {
    toggle.addEventListener("click", function () {
      var isOpen = rail.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close menu after tapping a nav link (mobile)
    rail.querySelectorAll(".index-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        rail.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll-spy: highlight the active section in the index nav
  var sections = document.querySelectorAll(".section[id]");
  var navLinks = document.querySelectorAll(".index-nav a");

  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    var linkMap = {};
    navLinks.forEach(function (link) {
      linkMap[link.getAttribute("data-target")] = link;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var id = entry.target.getAttribute("id");
          var link = linkMap[id];
          if (!link) return;
          if (entry.isIntersecting) {
            navLinks.forEach(function (l) { l.classList.remove("is-active"); });
            link.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach(function (section) { observer.observe(section); });
  }
})();
