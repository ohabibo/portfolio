/*
  ANIMA page: project facts + devlog.
  Each sprint is a Markdown file in /devlog (see js/data/anima.js).
  The Markdown is copied straight from the GitLab wiki, so this file also
  understands GitLab extras: {width=… height=…} after images, videos written
  as images and :emoji: codes. Relative links (like "uploads/…" or
  "Images/…") point to files next to the Markdown file, just like on GitLab.
*/
(function () {
  "use strict";

  if (typeof ANIMA === "undefined") return;
  const { el, isExternal, observeReveal, titleCard } = window.Site;

  const STATUS = {
    done: { label: "Done", cls: "status-done" },
    "in-progress": { label: "In progress", cls: "status-in-progress" },
    planned: { label: "Planned", cls: "" },
  };

  const EMOJI = {
    slight_smile: "🙂", smile: "😄", smiley: "😃", grin: "😁", wink: "😉", blush: "😊",
    sweat_smile: "😅", joy: "😂", sob: "😭", thinking: "🤔", eyes: "👀", pray: "🙏",
    thumbsup: "👍", "+1": "👍", thumbsdown: "👎", clap: "👏", muscle: "💪", tada: "🎉",
    fire: "🔥", rocket: "🚀", star: "⭐", heart: "❤️", "100": "💯", warning: "⚠️",
    white_check_mark: "✅", heavy_check_mark: "✔️", x: "❌", bulb: "💡", sparkles: "✨",
  };

  /* ---------- Markdown helpers ---------- */

  const escapeHtml = (text) =>
    String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /** Folder of a sprint file, e.g. "devlog/sprint-4/devlog-4.0.md" → "devlog/sprint-4/". */
  const folderOf = (file) => file.slice(0, file.lastIndexOf("/") + 1);

  /** Make a relative link point next to the Markdown file. "/uploads/…" (GitLab style) counts as relative. */
  function resolveUrl(href, base) {
    if (!href || /^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(href)) return href; // http:, mailto:, data:, #anchor
    if (href.startsWith("/") && !href.startsWith("/uploads/")) return href;
    return base + href.replace(/^\.?\//, "");
  }

  function parseAttrs(block) {
    const attrs = {};
    if (!block) return attrs;
    const re = /([a-zA-Z_-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s}]+))/g;
    let m;
    while ((m = re.exec(block))) attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4];
    return attrs;
  }

  /** HTML for ![alt](src){attrs}: an <img>, or a <video>/<audio> for media files (like GitLab does). */
  function mediaHtml({ alt, href, title, attrs }) {
    const src = escapeHtml(href);
    const path = href.split(/[?#]/)[0];
    const pixels = (v) => (v && /^\d+(\.\d+)?(px)?$/.test(v) ? parseFloat(v) : null);
    const percent = attrs.width && /%$/.test(attrs.width) ? parseFloat(attrs.width) : null;
    const w = pixels(attrs.width);
    const h = pixels(attrs.height);

    let extra = "";
    if (w) extra += ` width="${w}"`;
    if (h) extra += ` height="${h}"`;
    if (percent) extra += ` data-pct="${percent}"`;
    const style = [percent ? `width:${percent}%` : "", w && h ? `aspect-ratio:${w} / ${h}` : ""]
      .filter(Boolean)
      .join(";");
    if (style) extra += ` style="${style}"`;

    if (/\.(mp4|webm|mov|m4v|ogv)$/i.test(path)) {
      return `<video class="md-media" src="${src}" controls preload="none" playsinline aria-label="${escapeHtml(alt)}" data-alt="${escapeHtml(alt)}"${extra}></video>`;
    }
    if (/\.(mp3|wav|m4a|oga)$/i.test(path)) {
      return `<audio src="${src}" controls preload="none" aria-label="${escapeHtml(alt)}"></audio>`;
    }
    const titleAttr = title ? ` title="${escapeHtml(title)}"` : "";
    return `<img class="md-media" src="${src}" alt="${escapeHtml(alt)}"${titleAttr} loading="lazy" decoding="async"${extra}>`;
  }

  const gitlabMedia = {
    name: "gitlabMedia",
    level: "inline",
    start(src) {
      const i = src.indexOf("![");
      return i < 0 ? undefined : i;
    },
    tokenizer(src) {
      const m = /^!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"([^"]*)")?\s*\)(\{[^}\n]*\})?/.exec(src);
      if (!m) return undefined;
      return { type: "gitlabMedia", raw: m[0], alt: m[1], href: m[2], title: m[3] || "", attrs: parseAttrs(m[4]) };
    },
    renderer(token) {
      return mediaHtml(token);
    },
  };

  if (window.marked && typeof window.marked.use === "function") {
    window.marked.use({ gfm: true, breaks: false, extensions: [gitlabMedia] });
  }

  function renderMarkdown(markdown) {
    if (window.marked && typeof window.marked.parse === "function") return window.marked.parse(markdown);
    // Fallback if the Markdown library didn't load: plain paragraphs.
    return markdown
      .split(/\n{2,}/)
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
  }

  /** Shown instead of an image or video that can't be found. */
  function missingBox(node, label) {
    const file = decodeURIComponent((node.getAttribute("src") || "").split("/").pop() || "");
    return el("div", { class: "md-missing" }, [
      el("strong", { text: label || "Media" }),
      el("span", { text: file ? `${file} not found` : "File not found" }),
    ]);
  }

  /**
   * Turn Markdown into DOM nodes. Works in an inert <template> first, so images
   * only start loading once their links point to the right place.
   */
  function buildProse(markdown, base) {
    const tpl = document.createElement("template");
    tpl.innerHTML = renderMarkdown(markdown);
    const content = tpl.content;

    content.querySelectorAll("img").forEach((img) => {
      img.loading = "lazy";
      img.decoding = "async";
    });
    content.querySelectorAll("audio").forEach((audio) => (audio.preload = "none"));

    content.querySelectorAll("[src], [href], [poster]").forEach((node) => {
      for (const attr of ["src", "href", "poster"]) {
        const value = node.getAttribute(attr);
        if (value) node.setAttribute(attr, resolveUrl(value, base));
      }
    });

    // <a href="video.mp4"><img src="still.jpg"></a> → a real video player with that still as poster
    content.querySelectorAll("a[href]").forEach((a) => {
      const img = a.querySelector("img");
      if (!img || a.children.length !== 1 || !/\.(mp4|webm|mov|m4v)$/i.test(a.getAttribute("href").split(/[?#]/)[0])) return;
      const video = document.createElement("video");
      video.className = "md-media";
      video.src = a.getAttribute("href");
      video.poster = img.getAttribute("src");
      video.controls = true;
      video.preload = "none";
      video.setAttribute("playsinline", "");
      video.setAttribute("aria-label", img.alt || "Video");
      video.dataset.alt = img.alt || "Video";
      const width = img.getAttribute("width");
      if (width && /%$/.test(width)) video.style.width = width;
      a.replaceWith(video);
    });

    const body = el("div", { class: "prose", lang: "nl" });
    body.append(content);
    return body;
  }

  /** Touches on rendered Markdown: links, emoji, captions, side-by-side media, tables. */
  function enhanceProse(root) {
    // New tab for external links and files
    root.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (isExternal(href) || /\.(pdf|zip|mp3|mp4)(#.*)?$/i.test(href)) {
        a.target = "_blank";
        a.rel = "noreferrer";
      }
    });

    // :emoji: codes (outside code blocks)
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach((node) => {
      if (node.parentElement.closest("code, pre")) return;
      const replaced = node.nodeValue.replace(/:([a-z0-9_+-]+):/g, (all, name) => EMOJI[name] || all);
      if (replaced !== node.nodeValue) node.nodeValue = replaced;
    });

    // Missing media → clear placeholder
    root.querySelectorAll("img").forEach((img) => {
      img.loading = "lazy";
      img.decoding = "async";
      const swap = () => img.replaceWith(missingBox(img, img.alt));
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) swap();
      else img.addEventListener("error", swap, { once: true });
    });
    // Videos fetch nothing until they come near the screen; then they load their first frame
    const nearby =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries, observer) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                if (!entry.target.poster) entry.target.preload = "metadata";
                observer.unobserve(entry.target);
              });
            },
            { rootMargin: "400px 0px" }
          )
        : null;
    root.querySelectorAll("video").forEach((video) => nearby?.observe(video));

    root.querySelectorAll("video").forEach((video) => {
      video.addEventListener("error", () => video.replaceWith(missingBox(video, video.dataset.alt || "Video")), { once: true });
    });

    // Paragraph layouts: captions and rows of media
    root.querySelectorAll("p").forEach((p) => {
      const nodes = [...p.childNodes].filter((n) => !(n.nodeType === 3 && !n.nodeValue.trim()));
      const media = nodes.filter((n) => n.nodeType === 1 && n.matches("img, video, audio"));

      if (media.length && media.length === nodes.length) {
        if (media.length > 1) {
          p.classList.add("media-row");
          media.forEach((m) => {
            const declared = m.dataset.pct || (/%$/.test(m.getAttribute("width") || "") ? m.getAttribute("width") : "");
            const pct = parseFloat(declared);
            if (/%$/.test(m.getAttribute("width") || "")) m.removeAttribute("width");
            m.style.width = "";
            m.style.flex = `${pct || 1} 1 0`;
          });
        } else {
          p.classList.add("media-single");
        }
        return;
      }

      // A line that is completely in italics = a caption under an image
      const texts = [];
      const tw = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
      while (tw.nextNode()) if (tw.currentNode.nodeValue.trim()) texts.push(tw.currentNode);
      if (texts.length && texts.every((t) => t.parentElement.closest("em, i") && p.contains(t.parentElement.closest("em, i")))) {
        p.classList.add("caption");
      }
    });

    root.querySelectorAll("table").forEach((table) => {
      // GitLab tables need a header row; drop it when it's empty
      const head = table.querySelector("thead");
      if (head && !head.textContent.trim()) head.remove();
      const wrap = el("div", { class: "table-wrap" });
      table.replaceWith(wrap);
      wrap.append(table);
    });
  }

  /* ---------- Hero ---------- */

  function renderHero() {
    const setText = (id, value) => {
      const node = document.getElementById(id);
      if (node && value) {
        node.textContent = value;
        node.hidden = false;
      }
    };
    setText("anima-studio", ANIMA.studio);
    setText("anima-tagline", ANIMA.tagline);
    setText("anima-summary", ANIMA.summary);

    const facts = document.getElementById("anima-facts");
    if (facts) {
      const rows = [
        ["Period", ANIMA.period],
        ["My role", ANIMA.role],
        ["Team", ANIMA.team],
        ["Tools", (ANIMA.tools || []).join(" · ")],
      ].filter(([, value]) => value);
      facts.replaceChildren(
        ...rows.map(([label, value]) => el("div", null, [el("dt", { text: label }), el("dd", { text: value })]))
      );
    }

    const gitlab = document.getElementById("anima-gitlab");
    if (gitlab) {
      if (ANIMA.gitlab) gitlab.href = ANIMA.gitlab;
      else gitlab.hidden = true;
    }

    const cover = document.getElementById("anima-cover");
    if (cover) {
      cover.append(
        titleCard({
          word: ANIMA.name,
          top: ["◉ In development", "Dark Tech · HvA"],
          bottom: ["Devlog", "2026 – 2027 / S1"],
          image: ANIMA.cover,
        })
      );
    }
  }

  /* ---------- Devlog ---------- */

  const sprints = ANIMA.sprints || [];
  const navList = document.getElementById("devlog-nav-list");
  const entry = document.getElementById("devlog-entry");
  const cache = new Map();
  let activeId = null;

  /** Fetch a sprint's Markdown once. HTML comments (the instructions) are removed. */
  function load(sprint) {
    if (!cache.has(sprint.id)) {
      const request = fetch(sprint.file, { cache: "no-cache" })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.text();
        })
        .then((text) => ({ ok: true, markdown: text.replace(/<!--[\s\S]*?-->/g, "").trim() }))
        .catch((error) => ({ ok: false, error }));
      cache.set(sprint.id, request);
    }
    return cache.get(sprint.id);
  }

  function statusBadge(status) {
    const s = STATUS[status] || STATUS.planned;
    return el("span", { class: `status ${s.cls}` }, [
      status === "in-progress" ? el("span", { class: "live-dot", "aria-hidden": "true" }) : null,
      s.label,
    ]);
  }

  function emptyState(sprint, result) {
    if (!result.ok) {
      if (location.protocol === "file:") {
        return el("div", { class: "devlog-empty" }, [
          el("strong", { text: "Open de site via een (lokale) server" }),
          "Je browser blokkeert het laden van de devlog-bestanden als je het HTML-bestand direct opent. ",
          "Gebruik bijvoorbeeld de Live Server-extensie in VS Code, of bekijk de site op GitHub Pages.",
        ]);
      }
      return el("div", { class: "devlog-empty" }, [
        el("strong", { text: "This devlog couldn't be loaded." }),
        "Please try again later.",
      ]);
    }
    if (sprint.status === "in-progress") {
      return el("div", { class: "devlog-empty" }, [
        el("strong", { text: `${sprint.title} is still in progress.` }),
        "The devlog for this sprint will be published here soon.",
      ]);
    }
    return el("div", { class: "devlog-empty" }, [
      el("strong", { text: "Devlog coming soon." }),
      "This entry hasn't been published here yet.",
    ]);
  }

  function renderEntry(sprint, index, result) {
    const head = el("header", null, [
      el("div", { class: "devlog-entry-head" }, [
        el("p", { class: "eyebrow", text: `◆ Devlog ${sprint.version}` }),
        statusBadge(sprint.status),
      ]),
      el("h2", { class: "devlog-entry-title", text: sprint.title }),
      sprint.topic ? el("p", { class: "devlog-entry-topic", text: sprint.topic }) : null,
      sprint.dates ? el("p", { class: "devlog-entry-dates", text: sprint.dates }) : null,
    ]);

    let body;
    if (result.ok && result.markdown) {
      body = buildProse(result.markdown, folderOf(sprint.file));
      enhanceProse(body);
    } else {
      body = emptyState(sprint, result);
    }

    const prev = sprints[index - 1];
    const next = sprints[index + 1];
    const pager = el("nav", { class: "devlog-pager", "aria-label": "Devlog navigation" }, [
      prev
        ? el("a", { class: "btn btn-outline btn-sm", href: `#${prev.id}` }, [
            el("span", { "aria-hidden": "true", text: "←" }),
            `Devlog ${prev.version}`,
          ])
        : el("span"),
      next
        ? el("a", { class: "btn btn-outline btn-sm", href: `#${next.id}` }, [
            `Devlog ${next.version}`,
            el("span", { class: "arrow", "aria-hidden": "true", text: "→" }),
          ])
        : el("span"),
    ]);

    entry.replaceChildren(head, el("div", { class: "devlog-entry-body" }, [body]), pager);
    document.title = `Devlog ${sprint.version} · ANIMA · Omar Habib`;
  }

  const tabs = sprints.map((s) => {
    const tab = el(
      "a",
      { href: `#${s.id}`, class: "devlog-tab", "data-id": s.id, "aria-current": "false" },
      [
        el("span", { class: "devlog-tab-version", text: `Devlog ${s.version}` }),
        el("span", { class: "devlog-tab-title", text: s.title }),
        s.topic ? el("span", { class: "devlog-tab-topic", text: s.topic }) : null,
        s.dates ? el("span", { class: "devlog-tab-dates", text: s.dates }) : null,
        statusBadge(s.status),
      ]
    );
    navList?.append(el("li", null, [tab]));
    return tab;
  });

  async function select(id, { scroll = false } = {}) {
    const index = sprints.findIndex((s) => s.id === id);
    if (index === -1 || !entry) return;
    activeId = id;
    tabs.forEach((t) => t.setAttribute("aria-current", t.dataset.id === id ? "true" : "false"));

    // On small screens the sprint list scrolls sideways: keep the active one in view.
    if (navList && navList.scrollWidth > navList.clientWidth) {
      const offset = tabs[index].getBoundingClientRect().left - navList.getBoundingClientRect().left;
      navList.scrollBy({ left: offset - 16, behavior: "smooth" });
    }

    const result = await load(sprints[index]);
    if (activeId !== id) return; // another sprint was picked while loading
    renderEntry(sprints[index], index, result);

    if (scroll) {
      const top = entry.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.6) entry.scrollIntoView({ block: "start" });
    }
  }

  const idFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    return sprints.some((s) => s.id === id) ? id : null;
  };

  async function initDevlog() {
    const count = document.getElementById("sprint-count");
    if (count) count.textContent = sprints.length;
    if (!sprints.length || !entry) return;

    const fromHash = idFromHash();
    if (fromHash) {
      await select(fromHash);
      document.getElementById("devlog")?.scrollIntoView({ block: "start" });
      return;
    }

    // Default: the newest sprint that already has text, otherwise the newest sprint.
    const results = await Promise.all(sprints.map(load));
    let pick = sprints.length - 1;
    for (let i = sprints.length - 1; i >= 0; i--) {
      if (results[i].ok && results[i].markdown) {
        pick = i;
        break;
      }
    }
    await select(sprints[pick].id);
  }

  window.addEventListener("hashchange", () => {
    const id = idFromHash();
    if (id && id !== activeId) select(id, { scroll: true });
  });

  renderHero();
  initDevlog();
  observeReveal();
})();
