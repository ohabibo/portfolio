/* Projects page: full archive */
(function () {
  "use strict";

  const grid = document.getElementById("project-grid");
  if (!grid || typeof PROJECTS === "undefined") return;

  PROJECTS.forEach((p, i) => grid.append(window.createProjectCard(p, i)));
  document.querySelectorAll("[data-project-count]").forEach((n) => (n.textContent = PROJECTS.length));

  // Jump to a project when the URL has #slug (e.g. projects.html#dizzyblocks)
  if (location.hash) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) {
      target.classList.add("is-visible");
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    }
  }

  window.Site.observeReveal();
  window.Site.initGlow();
})();
