/*
  Shared site chrome: header, footer, scroll state, reveal-on-scroll
  and image fallbacks. Loaded on every page.
*/
(function () {
  "use strict";

  const NAV_LINKS = [
    { page: "home", href: "index.html", label: "Home" },
    { page: "projects", href: "projects.html", label: "Projects" },
    { page: "cv", href: "cv.html", label: "CV" },
    { page: "contact", href: "contact.html", label: "Contact" },
  ];

  // Pages without their own menu item light up their parent (ANIMA is a project)
  const NAV_PARENT = { anima: "projects" };

  const SOCIAL_LINKS = [
    { label: "GitHub", href: "https://github.com/ohabibo" },
    { label: "LinkedIn", href: "https://linkedin.com/in/omar-habib-a0abbb194" },
    { label: "Itch.io", href: "https://ohabibo.itch.io/" },
  ];

  /* ---------- Helpers ---------- */

  const isExternal = (href) => /^https?:\/\//i.test(href || "");

  /**
   * Tiny DOM builder.
   * el("a", { href: "x.html", class: "btn" }, ["Label", someNode])
   * Text is always inserted as text (no HTML injection).
   */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [key, value] of Object.entries(attrs)) {
        if (value === undefined || value === null || value === false) continue;
        if (key === "class") node.className = value;
        else if (key === "text") node.textContent = value;
        else if (key.startsWith("on") && typeof value === "function") {
          node.addEventListener(key.slice(2), value);
        } else node.setAttribute(key, value === true ? "" : String(value));
      }
    }
    for (const child of [].concat(children ?? [])) {
      if (child === null || child === undefined || child === false) continue;
      node.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return node;
  }

  /** Attributes for a link: external links open in a new tab. */
  function linkAttrs(href) {
    return isExternal(href) ? { href, target: "_blank", rel: "noreferrer" } : { href };
  }

  /* ---------- Header ---------- */

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;
    const page = document.body.dataset.page;
    const current = NAV_PARENT[page] || page;

    const links = NAV_LINKS.map((link) =>
      el(
        "a",
        {
          href: link.href,
          class: "nav-link" + (link.page === current ? " is-active" : ""),
          "aria-current": link.page === page ? "page" : null,
        },
        [el("span", { text: link.label })]
      )
    );

    const header = el("header", { class: "site-header" }, [
      el("div", { class: "container site-header-inner" }, [
        el("a", { href: "index.html", class: "brand", "aria-label": "Omar Habib, home" }, [
          el("span", { class: "brand-mark", "aria-hidden": "true", text: "OH" }),
          el("span", { class: "brand-name", text: "Omar Habib" }),
        ]),
        el("nav", { class: "nav glass", "aria-label": "Main" }, links),
      ]),
    ]);
    mount.replaceWith(header);

    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Footer ---------- */

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;

    const footer = el("footer", { class: "site-footer" }, [
      el("div", { class: "container site-footer-inner" }, [
        el("div", null, [
          el("p", { class: "footer-name", text: "Omar Habib" }),
          el("p", { class: "footer-sub", text: "Software engineer · creative technologist" }),
        ]),
        el("div", { class: "footer-links" }, [
          ...SOCIAL_LINKS.map((l) => el("a", linkAttrs(l.href), l.label)),
          el("a", { href: "contact.html" }, "Contact"),
        ]),
        el("p", { class: "footer-copy", text: `© ${new Date().getFullYear()} · Crafted in code` }),
      ]),
    ]);
    mount.replaceWith(footer);
  }

  /* ---------- Reveal on scroll ---------- */

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let observer = null;

  function observeReveal(root) {
    const nodes = (root || document).querySelectorAll(".reveal:not(.is-visible)");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -80px 0px" }
      );
    }
    nodes.forEach((n) => observer.observe(n));
  }

  /* ---------- Image fallbacks ---------- */

  /**
   * When an image is missing (for example before the images folder is copied
   * over), show a styled placeholder instead of a broken-image icon.
   * Works for <img data-fallback="Text"> anywhere on the page.
   */
  function watchImage(img, label) {
    const markMissing = () => {
      const box = img.parentElement;
      if (!box) return;
      box.classList.add("img-missing");
      box.setAttribute("data-placeholder", label || img.dataset.fallback || img.alt || "");
    };
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) markMissing();
    else img.addEventListener("error", markMissing, { once: true });
  }

  function initImageFallbacks() {
    document.querySelectorAll("img[data-fallback]").forEach((img) => watchImage(img));
  }

  /* ---------- Title card (used for projects without screenshots, e.g. ANIMA) ---------- */

  function titleCard({ word, top = [], bottom = [], image = "" }) {
    // Smoke ribbons behind the title (js/smoke.js); without that script the grid stays on its own
    const ribbons = el("canvas", { class: "smoke-canvas", "aria-hidden": "true" });

    const card = el("div", { class: "title-card" }, [
      el("div", { class: "bg-grid", "aria-hidden": "true" }),
      ribbons,
      top.length ? el("div", { class: "title-card-meta top" }, top.map((t) => el("span", { text: t }))) : null,
      el("span", { class: "title-card-word", text: word }),
      bottom.length ? el("div", { class: "title-card-meta bottom" }, bottom.map((t) => el("span", { text: t }))) : null,
    ]);

    if (window.SmokeRibbons) {
      window.SmokeRibbons.mount(ribbons, { ribbons: 70, center: 0.5, amplitude: 0.75, speed: 0.8 });
    }

    if (image) {
      const img = el("img", { class: "title-card-image", src: image, alt: "", loading: "lazy" });
      card.classList.add("has-image");
      img.addEventListener("error", () => { card.classList.remove("has-image"); img.remove(); }, { once: true });
      card.prepend(img);
    }
    return card;
  }

  /* ---------- Cursor glow (elements with class "glow-hover") ---------- */

  function initGlow(root) {
    if (!window.matchMedia("(hover: hover)").matches) return;
    (root || document).querySelectorAll(".glow-hover:not([data-glow])").forEach((node) => {
      node.dataset.glow = "";
      node.append(el("span", { class: "glow-layer", "aria-hidden": "true" }));
      let pending = null;
      node.addEventListener(
        "pointermove",
        (e) => {
          const first = pending === null;
          pending = e;
          if (!first) return;
          requestAnimationFrame(() => {
            const r = node.getBoundingClientRect();
            node.style.setProperty("--mx", `${pending.clientX - r.left}px`);
            node.style.setProperty("--my", `${pending.clientY - r.top}px`);
            pending = null;
          });
        },
        { passive: true }
      );
    });
  }

  /* Stops a looping CSS animation while it is off screen */
  function pauseOffscreen(selector) {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle("is-paused", !e.isIntersecting));
    });
    document.querySelectorAll(selector).forEach((node) => io.observe(node));
  }

  /* ---------- Boot ---------- */

  window.Site = { el, isExternal, linkAttrs, observeReveal, watchImage, titleCard, initGlow };

  renderHeader();
  renderFooter();
  initImageFallbacks();
  document.documentElement.classList.add("reveal-ready");
  observeReveal();
  initGlow();
  pauseOffscreen(".ticker");
})();
