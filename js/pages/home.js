/* Home page: ANIMA spotlight + project grid */
(function () {
  "use strict";

  const { el, observeReveal, titleCard } = window.Site;

  // --- ANIMA spotlight ---
  const art = document.getElementById("anima-art");
  if (art && typeof ANIMA !== "undefined") {
    art.append(
      titleCard({
        word: ANIMA.name,
        top: ["◉ In development", "Dark Tech · HvA"],
        bottom: [
          `Devlog ${ANIMA.sprints[0]?.version ?? ""} – ${ANIMA.sprints[ANIMA.sprints.length - 1]?.version ?? ""}`,
          "S1 · 2026 – 2027",
        ],
        image: ANIMA.cover,
      })
    );

    const summary = document.getElementById("anima-summary");
    const text = [ANIMA.tagline, ANIMA.summary].filter(Boolean).join(" ");
    if (summary && text) summary.textContent = text;

    const track = document.getElementById("sprint-track");
    if (track) {
      ANIMA.sprints.forEach((s) => {
        const done = s.status === "done";
        const inProgress = s.status === "in-progress";
        track.append(
          el("li", null, [
            el(
              "a",
              {
                href: `anima.html#${s.id}`,
                class: "sprint-chip" + (inProgress ? " is-in-progress" : ""),
                title: `Devlog ${s.version}`,
              },
              [
                done ? el("span", { class: "check", "aria-hidden": "true", text: "✓" }) : null,
                inProgress ? el("span", { class: "live-dot", "aria-hidden": "true" }) : null,
                `Sprint ${s.version}`,
                inProgress ? el("span", { class: "sr-only", text: " (in progress)" }) : null,
              ]
            ),
          ])
        );
      });
    }

    const latest = document.getElementById("latest-devlog");
    const last = ANIMA.sprints[ANIMA.sprints.length - 1];
    if (latest && last) {
      latest.href = `anima.html#${last.id}`;
      latest.textContent = `Devlog ${last.version}`;
    }
  }

  // --- Projects ---
  const grid = document.getElementById("project-grid");
  if (grid && typeof PROJECTS !== "undefined") {
    PROJECTS.forEach((p, i) => grid.append(window.createProjectCard(p, i)));
    const count = document.getElementById("project-count");
    if (count) count.textContent = PROJECTS.length;
  }

  observeReveal();
  window.Site.initGlow();
})();
