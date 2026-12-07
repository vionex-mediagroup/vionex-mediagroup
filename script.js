/**
 * Vionex Media Group — Official Website Script
 * Handles client-side multi-view navigation, dynamic SEO metadata,
 * active menu states, and responsive mobile drawer accessibility.
 */

(function () {
  "use strict";

  const PAGE_METADATA = {
    home: {
      title: "Vionex Media Group — Independent International Music & Media",
      description:
        "Vionex Media Group is an independent international media brand operating Vionex Music TV and Vionex Radio."
    },
    about: {
      title: "About Us — Vionex Media Group",
      description:
        "Learn about Vionex Media Group, our independent media identity, mission, and international digital broadcasting operations."
    },
    projects: {
      title: "Our Projects — Vionex Media Group",
      description:
        "Explore Vionex Media Group's flagship projects: Vionex Music TV on Kick and Vionex Radio on IsMyRadio."
    },
    "music-tv": {
      title: "Vionex Music TV — International Music Television | Vionex Media Group",
      description:
        "Watch Vionex Music TV live on Kick. International music videos, contemporary hits, and curated thematic programming blocks."
    },
    radio: {
      title: "Vionex Radio — International Internet Radio | Vionex Media Group",
      description:
        "Listen live to Vionex Radio on IsMyRadio. Continuous international music streaming from Vionex Media Group."
    },
    contact: {
      title: "Contact — Vionex Media Group",
      description:
        "Official broadcast links and corporate contact information for Vionex Media Group."
    }
  };

  const DEFAULT_ROUTE = "home";
  const views = document.querySelectorAll(".page-view");
  const navLinks = document.querySelectorAll(".nav-link");
  const routeTriggers = document.querySelectorAll("[data-route]");
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const metaDescriptionTag = document.querySelector('meta[name="description"]');
  const ogTitleTag = document.querySelector('meta[property="og:title"]');
  const ogDescriptionTag = document.querySelector('meta[property="og:description"]');
  const yearSpan = document.getElementById("current-year");

  function closeMobileMenu() {
    if (!primaryNav || !menuToggle) return;
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function toggleMobileMenu() {
    if (!primaryNav || !menuToggle) return;
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNav.classList.toggle("open", !isExpanded);
  }

  function updateSeoMetadata(routeKey) {
    const meta = PAGE_METADATA[routeKey] || PAGE_METADATA[DEFAULT_ROUTE];
    document.title = meta.title;

    if (metaDescriptionTag) {
      metaDescriptionTag.setAttribute("content", meta.description);
    }
    if (ogTitleTag) {
      ogTitleTag.setAttribute("content", meta.title);
    }
    if (ogDescriptionTag) {
      ogDescriptionTag.setAttribute("content", meta.description);
    }
  }

  function activateRoute(rawRoute, options = { updateHash: true, scrollTop: true }) {
    const routeKey = Object.prototype.hasOwnProperty.call(PAGE_METADATA, rawRoute)
      ? rawRoute
      : DEFAULT_ROUTE;

    views.forEach((section) => {
      const isMatch = section.getAttribute("data-view") === routeKey;
      section.hidden = !isMatch;
      section.classList.toggle("active", isMatch);
    });

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("data-route") === routeKey;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    updateSeoMetadata(routeKey);
    closeMobileMenu();

    if (options.updateHash && window.location.hash !== `#${routeKey}`) {
      history.pushState({ route: routeKey }, "", `#${routeKey}`);
    }

    if (options.scrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function getRouteFromHash() {
    const hash = window.location.hash.replace(/^#/, "").trim().toLowerCase();
    return Object.prototype.hasOwnProperty.call(PAGE_METADATA, hash) ? hash : DEFAULT_ROUTE;
  }

  routeTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const targetRoute = trigger.getAttribute("data-route");
      if (!targetRoute) return;
      event.preventDefault();
      activateRoute(targetRoute, { updateHash: true, scrollTop: true });
    });
  });

  if (menuToggle) {
    menuToggle.addEventListener("click", toggleMobileMenu);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (!primaryNav || !menuToggle) return;
    if (
      primaryNav.classList.contains("open") &&
      !primaryNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMobileMenu();
    }
  });

  window.addEventListener("popstate", () => {
    activateRoute(getRouteFromHash(), { updateHash: false, scrollTop: true });
  });

  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  activateRoute(getRouteFromHash(), { updateHash: false, scrollTop: false });
})();
