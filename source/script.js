/* ═══════════════════════════════════════════════════════════════
   Gabriel Ribeiro — About Me
   Lightweight interactions: mobile nav, sticky header, scroll
   reveal, and active-section highlighting. No dependencies.
   ═══════════════════════════════════════════════════════════════ */
(() => {
  "use strict";

  const header = document.getElementById("site-header");
  const toggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const yearEl = document.getElementById("year");

  /* ── Current year ───────────────────────────────────────────── */
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ── Sticky header: subtle border + shadow once scrolled ────── */
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ── Mobile navigation ──────────────────────────────────────── */
  if (toggle && navLinks) {
    const closeNav = () => {
      if (!navLinks.classList.contains("is-open")) return;
      navLinks.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    };
    const openNav = () => {
      navLinks.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
    };

    toggle.addEventListener("click", () => {
      if (navLinks.classList.contains("is-open")) closeNav();
      else openNav();
    });

    // Close after choosing a destination.
    navLinks.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeNav();
    });

    // Close when clicking outside the header.
    document.addEventListener("click", (event) => {
      if (!navLinks.classList.contains("is-open")) return;
      if (!event.target.closest(".site-header")) closeNav();
    });

    // Close with Escape and return focus to the toggle.
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !navLinks.classList.contains("is-open")) return;
      closeNav();
      toggle.focus();
    });

    // Reset if the viewport grows past the mobile breakpoint.
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeNav();
    });
  }

  /* ── Scroll reveal (respects reduced motion) ────────────────── */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ── Highlight the nav link for the section in view ─────────── */
  const navAnchors = Array.from(
    document.querySelectorAll('.nav-links a[href^="#"]:not(.nav-link-cta)')
  );
  const spySections = navAnchors
    .map((anchor) => document.querySelector(anchor.getAttribute("href")))
    .filter(Boolean);
  const contactSection = document.getElementById("contact");

  if (spySections.length) {
    let currentId = null;

    const setActive = (id) => {
      if (id === currentId) return;
      currentId = id;
      navAnchors.forEach((anchor) => {
        const isActive = id !== null && anchor.getAttribute("href") === `#${id}`;
        anchor.classList.toggle("is-active", isActive);
        if (isActive) anchor.setAttribute("aria-current", "location");
        else anchor.removeAttribute("aria-current");
      });
    };

    // A reading line 40% down the viewport decides the current section.
    const updateActive = () => {
      const line = window.innerHeight * 0.4;
      let found = null;

      for (const section of spySections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > line) {
          found = section.id;
          break;
        }
      }

      // The contact footer is reached via the CTA, so no nav item is active there.
      if (contactSection) {
        const contactRect = contactSection.getBoundingClientRect();
        if (contactRect.top <= line && contactRect.bottom > line) found = null;
      }

      setActive(found);
    };

    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    window.addEventListener("hashchange", updateActive);
    window.addEventListener("load", updateActive);
    updateActive();
  }
})();
