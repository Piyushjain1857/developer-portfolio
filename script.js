// Minimal Vanilla JS for CSE103 Lab 4 Static Portfolio (nav responsiveness, theme override, project filtering)

// Feature-detect native Popover API before conditionally loading fallback
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
}

(() => {
  const header = document.querySelector(".site-header");
  const inner = document.querySelector(".header-inner");
  const navMenu = document.getElementById("site-menu");

  let lastMeasuredWidth = 0;

  function syncNavigationLayout() {
    if (!header || !inner || !navMenu) return;

    const currentWidth = header.clientWidth;
    const isCurrentlyWide = header.classList.contains("is-wide");
    if (!isCurrentlyWide && currentWidth <= lastMeasuredWidth && lastMeasuredWidth !== 0) {
      return;
    }

    const wasOpen = navMenu.matches(":popover-open, .\\:popover-open");
    header.classList.add("is-measuring");
    header.classList.add("is-wide");
    navMenu.removeAttribute("popover");

    const fitsInline = inner.scrollWidth <= inner.clientWidth;

    header.classList.toggle("is-wide", fitsInline);
    if (!fitsInline) {
      navMenu.setAttribute("popover", "auto");
      if (wasOpen && typeof navMenu.showPopover === "function") {
        try {
          navMenu.showPopover();
        } catch (_) {}
      }
    }

    lastMeasuredWidth = currentWidth;
    requestAnimationFrame(() => header.classList.remove("is-measuring"));
  }

  if (typeof ResizeObserver !== "undefined" && header && navMenu) {
    const observer = new ResizeObserver(() => syncNavigationLayout());
    observer.observe(header);
    observer.observe(navMenu);
  } else {
    window.addEventListener("resize", syncNavigationLayout);
  }
  syncNavigationLayout();

  // Close mobile menu popover when selecting an in-page anchor
  if (navMenu) {
    navMenu.addEventListener("click", (event) => {
      const link = event.target.closest("a[href^='#']");
      if (link && navMenu.hasAttribute("popover") && typeof navMenu.hidePopover === "function") {
        try {
          navMenu.hidePopover();
        } catch (_) {}
      }
    });
  }

  // Highlight active navigation section via IntersectionObserver
  const navLinks = Array.from(document.querySelectorAll(".site-menu a[href^='#']"));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (typeof IntersectionObserver !== "undefined" && observedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const activeHref = `#${entry.target.id}`;
            for (const link of navLinks) {
              if (link.getAttribute("href") === activeHref) {
                link.setAttribute("aria-current", "location");
              } else {
                link.removeAttribute("aria-current");
              }
            }
          }
        }
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    observedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  // Color scheme toggle synced cleanly with <meta name="color-scheme">
  const themeToggle = document.getElementById("theme-toggle");
  const schemeMeta = document.querySelector('meta[name="color-scheme"]');
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function getSystemScheme() {
    return darkQuery.matches ? "dark" : "light";
  }

  function getEffectiveScheme() {
    const metaVal = schemeMeta ? schemeMeta.content : "light dark";
    if (metaVal === "light" || metaVal === "dark") return metaVal;
    return getSystemScheme();
  }

  function applyThemeMeta(value) {
    if (!schemeMeta) return;
    schemeMeta.content = value || "light dark";
  }

  if (themeToggle && schemeMeta) {
    themeToggle.addEventListener("click", () => {
      const target = getEffectiveScheme() === "dark" ? "light" : "dark";
      try {
        if (target === getSystemScheme()) {
          localStorage.removeItem("color-scheme");
          applyThemeMeta("light dark");
        } else {
          localStorage.setItem("color-scheme", target);
          applyThemeMeta(target);
        }
      } catch (_) {
        applyThemeMeta(target);
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key === "color-scheme") {
        applyThemeMeta(event.newValue || "light dark");
      }
    });
  }

  // Project category filter controls
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  const filterStatus = document.getElementById("filter-status");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter || "all";
      filterButtons.forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });

      let visibleCount = 0;
      projectCards.forEach((card) => {
        const show = selected === "all" || card.dataset.category === selected;
        card.hidden = !show;
        if (show) visibleCount += 1;
      });

      if (filterStatus) {
        filterStatus.textContent = `Showing ${visibleCount} project${visibleCount === 1 ? "" : "s"}.`;
      }
    });
  });
})();
