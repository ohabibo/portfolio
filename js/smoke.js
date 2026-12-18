/*
  Smoke ribbons
  -------------
  JavaScript version of my SmokeVisualCoding project (C# + SkiaSharp):
  many thin, almost transparent sine ribbons drawn on top of each other with
  additive blending, so they glow where they overlap. Here it is animated,
  follows the mouse a little and uses the site colours.

  Usage: <canvas data-smoke></canvas>, or SmokeRibbons.mount(canvas, options).
  Options (also as data attributes): ribbons, speed, center (0-1), amplitude.
*/
(function () {
  "use strict";

  // Same colours as the site gradient: cyan → blue → red → ember
  const PALETTE = [
    [0.0, [0, 205, 253]],
    [0.35, [0, 113, 223]],
    [0.62, [198, 21, 131]],
    [0.8, [249, 65, 68]],
    [1.0, [255, 113, 21]],
  ];

  function colorAt(p) {
    for (let i = 1; i < PALETTE.length; i++) {
      const [p1, c1] = PALETTE[i];
      const [p0, c0] = PALETTE[i - 1];
      if (p <= p1) {
        const k = (p - p0) / (p1 - p0);
        return c0.map((v, j) => Math.round(v + (c1[j] - v) * k));
      }
    }
    return PALETTE[PALETTE.length - 1][1];
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function mount(canvas, options = {}) {
    if (!canvas || canvas.dataset.smokeMounted) return null;
    canvas.dataset.smokeMounted = "true";
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const opt = {
      ribbons: Number(options.ribbons ?? canvas.dataset.ribbons ?? 180),
      speed: Number(options.speed ?? canvas.dataset.speed ?? 1),
      center: Number(options.center ?? canvas.dataset.center ?? 0.55),
      centerMobile: Number(options.centerMobile ?? canvas.dataset.centerMobile ?? options.center ?? canvas.dataset.center ?? 0.55),
      amplitude: Number(options.amplitude ?? canvas.dataset.amplitude ?? 1),
      interactive: (options.interactive ?? canvas.dataset.interactive) !== "false",
    };

    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = true;
    let frame = 0;
    let start = performance.now();
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, strength: 0, target: 0 };

    // Colours are fixed per ribbon, so work them out once.
    let colors = [];
    function prepareColors(count) {
      const alpha = Math.min(0.16, 0.07 * (180 / count));
      colors = Array.from({ length: count }, (_, i) => {
        const [r, g, b] = colorAt(i / count);
        return `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
      });
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      // Fewer ribbons on small screens keeps phones smooth
      const count = width < 700 ? Math.round(opt.ribbons * 0.6) : opt.ribbons;
      prepareColors(count);
      if (reduceMotion) draw(0);
    }

    function draw(t) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter"; // = BlendMode.Plus in SkiaSharp
      ctx.lineWidth = width < 700 ? 1.6 : 2.2;
      ctx.lineJoin = "round";

      const count = colors.length;
      const size = Math.min(height, width * 0.7);
      const amp1 = size * 0.16 * opt.amplitude * (0.92 + 0.08 * Math.sin(t * 0.3));
      const amp2 = size * 0.056 * opt.amplitude;
      const spread = size * 0.075;
      const cy = height * (width < 768 ? opt.centerMobile : opt.center);
      const step = width < 700 ? 14 : 10;

      // Ease the pointer so the bend follows smoothly
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      pointer.strength += (pointer.target - pointer.strength) * 0.05;
      const px = pointer.x * width;
      const pull = (pointer.y * height - cy) * 0.35 * pointer.strength;
      const sigma = width * 0.12;

      for (let i = 0; i < count; i++) {
        const p = i / count;
        ctx.strokeStyle = colors[i];
        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const nx = x / width;
          const wave1 = Math.sin(nx * 4.5 + p * 2.2 + t * 0.35) * amp1;
          const wave2 = Math.cos(nx * 9.0 - p * 3.5 - t * 0.55) * amp2;
          const pinch = Math.sin(Math.min(1, nx) * Math.PI); // taper at the edges
          const bend = pull * Math.exp(-((x - px) ** 2) / (2 * sigma * sigma));
          const y = cy + (wave1 + wave2) * pinch + (p - 0.5) * spread + bend * pinch;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    function loop(now) {
      frame = requestAnimationFrame(loop);
      if (!visible) return;
      draw(((now - start) / 1000) * opt.speed);
    }

    // Keep size in sync
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
    else window.addEventListener("resize", resize);
    resize();

    if (reduceMotion) {
      draw(0);
      return { canvas };
    }

    // Only animate while on screen
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
      }).observe(canvas);
    }

    // Follow the pointer over the parent section
    const host = canvas.parentElement;
    if (opt.interactive && host && window.matchMedia("(hover: hover)").matches) {
      host.addEventListener("pointermove", (e) => {
        const r = canvas.getBoundingClientRect();
        pointer.tx = (e.clientX - r.left) / r.width;
        pointer.ty = (e.clientY - r.top) / r.height;
        pointer.target = 1;
      });
      host.addEventListener("pointerleave", () => (pointer.target = 0));
    }

    start = performance.now();
    frame = requestAnimationFrame(loop);
    return { canvas, stop: () => cancelAnimationFrame(frame) };
  }

  function mountAll(root) {
    (root || document).querySelectorAll("canvas[data-smoke]").forEach((c) => mount(c));
  }

  window.SmokeRibbons = { mount, mountAll };
  mountAll();
})();
