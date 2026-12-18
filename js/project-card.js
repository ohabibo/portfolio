/*
  Project card with an image/video carousel and a full-screen viewer (lightbox).
  createProjectCard(project, index) returns an <article> element.
*/
(function () {
  "use strict";

  const { el, linkAttrs, titleCard } = window.Site;

  /** Slides in order: project.media if set, otherwise images followed by the video. */
  function slidesFor(project) {
    if (Array.isArray(project.media) && project.media.length) {
      return project.media.map((m) =>
        m.type === "video"
          ? { type: "video", src: m.src, poster: m.poster }
          : { type: "image", src: m.src, alt: m.alt || project.title }
      );
    }
    const slides = (project.images || []).map((img) => ({
      type: "image",
      src: img.src,
      alt: img.alt || project.title,
    }));
    if (project.video) slides.push({ type: "video", src: project.video.src, poster: project.video.poster });
    return slides;
  }

  function videoElement(slide, extra) {
    const video = el("video", {
      src: slide.src,
      poster: slide.poster,
      controls: true,
      playsinline: true,
      preload: "metadata",
      ...extra,
    });
    return video;
  }

  /* ---------- Lightbox (one shared viewer for all cards) ---------- */

  const lightbox = (() => {
    let overlay, stage, counter, prevBtn, nextBtn;
    let slides = [];
    let index = 0;
    let onChange = null;
    let lastFocus = null;

    function build() {
      stage = el("div", { class: "lightbox-stage" });
      counter = el("p", { class: "lightbox-counter" });
      prevBtn = el("button", { type: "button", class: "lightbox-btn lightbox-prev glass", "aria-label": "Previous", text: "‹", onclick: () => step(-1) });
      nextBtn = el("button", { type: "button", class: "lightbox-btn lightbox-next glass", "aria-label": "Next", text: "›", onclick: () => step(1) });
      overlay = el(
        "div",
        { class: "lightbox", role: "dialog", "aria-modal": "true", "aria-label": "Media viewer", hidden: true },
        [
          el("button", { type: "button", class: "lightbox-btn lightbox-close glass", "aria-label": "Close", text: "✕", onclick: close }),
          prevBtn,
          nextBtn,
          stage,
          counter,
        ]
      );
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay || e.target === stage) close();
      });
      document.addEventListener("keydown", (e) => {
        if (overlay.hidden) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      });
      document.body.append(overlay);
    }

    function render() {
      const slide = slides[index];
      const media =
        slide.type === "image"
          ? el("img", { src: slide.src, alt: slide.alt || "" })
          : videoElement(slide, { autoplay: true });
      stage.replaceChildren(media);
      const many = slides.length > 1;
      counter.textContent = many ? `${index + 1} / ${slides.length}` : "";
      prevBtn.hidden = nextBtn.hidden = !many;
    }

    function step(dir) {
      index = (index + dir + slides.length) % slides.length;
      render();
      onChange?.(index);
    }

    function open(list, start, changed) {
      if (!overlay) build();
      slides = list;
      index = start;
      onChange = changed;
      lastFocus = document.activeElement;
      render();
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
      overlay.querySelector(".lightbox-close").focus();
    }

    function close() {
      overlay.hidden = true;
      stage.replaceChildren();
      document.body.style.overflow = "";
      lastFocus?.focus?.();
    }

    return { open };
  })();

  /* ---------- Card ---------- */

  function createProjectCard(project, index) {
    const slides = slidesFor(project);
    const total = slides.length;
    let current = 0;
    let go = () => {};

    const media = el("div", { class: "card-media" });

    // Only the visible slide is loaded; the others load when you go to them (or hover the card).
    const loadSlide = (i) => {
      const node = slideNodes[i];
      if (!node || node.dataset.loaded) return;
      node.dataset.loaded = "true";
      const img = node.querySelector("img[data-src]");
      if (img) img.src = img.dataset.src;
      if (node.classList.contains("is-video") && !node.querySelector("video")) node.append(videoElement(slides[i]));
    };

    const slideNodes = slides.map((slide, i) => {
      const wrap = el("div", {
        class: "card-slide" + (i === 0 ? " is-active" : ""),
        "aria-hidden": i === 0 ? "false" : "true",
      });
      if (slide.type === "image") {
        const img = el("img", { "data-src": slide.src, alt: slide.alt, loading: "lazy", decoding: "async" });
        const zoom = el(
          "button",
          { type: "button", class: "slide-zoom", "aria-label": `Open image: ${slide.alt}`, tabindex: i === 0 ? null : "-1" },
          [img]
        );
        zoom.addEventListener("click", () => {
          if (wrap.classList.contains("img-missing")) return;
          lightbox.open(slides, current, (n) => go(n));
        });
        wrap.append(zoom);
        // Missing image (e.g. not copied yet): show a styled placeholder with the project title
        wrap.setAttribute("data-placeholder", project.title);
        img.addEventListener("error", () => wrap.classList.add("img-missing"), { once: true });
      } else {
        wrap.classList.add("is-video"); // the <video> itself is only made when this slide is shown
      }
      return wrap;
    });
    loadSlide(0);

    if (total === 0) {
      media.append(el("div", { class: "card-slide is-active" }, [titleCard({ word: project.title })]));
    } else {
      media.append(...slideNodes);
    }

    media.append(el("div", { class: "card-veil", "aria-hidden": "true" }));
    media.append(
      el("span", { class: "card-year glass" }, [
        project.current ? el("span", { class: "live-dot", "aria-hidden": "true" }) : null,
        project.year,
      ])
    );

    const syncVideoState = () => media.classList.toggle("is-video", slides[current]?.type === "video");

    if (total > 1) {
      const counter = el("span", { class: "card-counter glass" });
      const dots = slides.map((_, i) =>
        el("button", { type: "button", class: "card-dot", "aria-label": `Go to slide ${i + 1}`, onclick: () => go(i) })
      );
      const prev = el("button", {
        type: "button",
        class: "card-arrow card-arrow-prev glass",
        "aria-label": "Previous slide",
        text: "‹",
        onclick: () => go(current - 1),
      });
      const next = el("button", {
        type: "button",
        class: "card-arrow card-arrow-next glass",
        "aria-label": "Next slide",
        text: "›",
        onclick: () => go(current + 1),
      });

      const update = () => {
        counter.textContent = `${current + 1}/${total}`;
        dots.forEach((d, i) => {
          d.classList.toggle("is-active", i === current);
          d.setAttribute("aria-current", i === current ? "true" : "false");
        });
        slideNodes.forEach((node, i) => {
          const zoom = node.querySelector(".slide-zoom");
          if (zoom) zoom.tabIndex = i === current ? 0 : -1;
        });
        syncVideoState();
      };

      go = (i) => {
        const target = (i + total) % total;
        if (target === current) return;
        const leaving = slideNodes[current];
        leaving.classList.remove("is-active");
        leaving.setAttribute("aria-hidden", "true");
        leaving.querySelector("video")?.pause();
        current = target;
        loadSlide(current);
        loadSlide((current + 1) % total);
        slideNodes[current].classList.add("is-active");
        slideNodes[current].setAttribute("aria-hidden", "false");
        update();
      };

      media.append(counter, prev, next, el("div", { class: "card-dots" }, dots));
      update();

      // Get the next image ready as soon as someone shows interest in the card
      const warmUp = () => loadSlide(1);
      media.addEventListener("pointerenter", warmUp, { once: true });
      media.addEventListener("focusin", warmUp, { once: true });

      // Swipe on touch screens (not when starting on video controls)
      let startX = null;
      media.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" || e.target.closest("video")) return;
        startX = e.clientX;
      });
      media.addEventListener("pointerup", (e) => {
        if (startX === null) return;
        const dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
      });
      media.addEventListener("pointercancel", () => (startX = null));
    } else {
      syncVideoState();
    }

    // Text + links
    const title = project.page ? el("a", { href: project.page }, project.title) : project.title;

    const body = el("div", { class: "card-body" }, [
      el("div", { class: "card-head" }, [
        el("h3", { class: "card-title" }, [title]),
        el("span", { class: "card-index", "aria-hidden": "true", text: String(index + 1).padStart(2, "0") }),
      ]),
      project.role
        ? el("p", { class: "card-role" }, [el("span", { text: "Role" }), el("span", { text: project.role })])
        : null,
      el("p", { class: "card-desc", text: project.description }),
      el("div", { class: "tags" }, (project.tags || []).map((t) => el("span", { class: "tag", text: t }))),
      el(
        "div",
        { class: "card-links" },
        (project.links || []).map((link) =>
          el(
            "a",
            { ...linkAttrs(link.href), class: "btn btn-sm " + (link.primary ? "btn-primary" : "btn-outline") },
            [link.label, el("span", { class: "arrow", "aria-hidden": "true", text: "→" })]
          )
        )
      ),
    ]);

    return el(
      "article",
      {
        id: project.slug,
        class: "project-card hud glow-hover reveal" + (project.current ? " is-current" : ""),
        style: `--d:${Math.min(index, 6) * 60}ms`,
      },
      [media, body]
    );
  }

  window.createProjectCard = createProjectCard;
})();
