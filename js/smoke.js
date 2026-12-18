/*
  Smoke ribbons
  -------------
  JavaScript version of my SmokeVisualCoding project (C# + SkiaSharp):
  many thin, almost transparent sine ribbons drawn on top of each other with
  additive blending, so they glow where they overlap. Here it moves, follows
  the mouse a little and uses the site colours.

  Built to stay smooth on every device:
  - drawing happens in a Web Worker (OffscreenCanvas) when the browser supports it,
    so scrolling and clicks never wait for the animation
  - it draws at a capped resolution, up to 60 frames per second on computers and
    30 on phones, with evenly spaced frames (also on 120 and 144 Hz screens)
  - it measures itself and draws fewer ribbons on slower devices, then drops to
    30 frames per second; if a device is still too slow it keeps one still frame
  - it pauses while you scroll, when it is off screen or when the tab is hidden

  Usage: <canvas data-smoke></canvas>, or SmokeRibbons.mount(canvas, options).
  Options (also as data attributes): ribbons, speed, center, centerMobile,
  amplitude, fps, interactive.

  This one file is also the worker script (it checks whether it runs in a worker).
*/
(function () {
  "use strict";

  /* ======================= Renderer (page and worker) ======================= */

  // Same colours as the site: cyan → blue → magenta → red → ember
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

  function createRenderer(canvas, opt) {
    const ctx = canvas.getContext("2d", { alpha: true });
    const s = {
      width: 1,
      height: 1,
      scale: 1,
      count: opt.ribbons,
      step: opt.step,
      colors: [],
      pointer: { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, strength: 0, target: 0 },
      samples: [],
      level: 0,
      fps: opt.fps,
      tooSlow: false,
    };

    function prepareColors() {
      // Fewer ribbons get a bit more opacity, so the glow stays the same
      const alpha = Math.min(0.2, 0.07 * (180 / s.count));
      s.colors = Array.from({ length: s.count }, (_, i) => {
        const [r, g, b] = colorAt(i / s.count);
        return `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
      });
    }

    function resize(cssWidth, cssHeight, dpr) {
      s.width = Math.max(1, cssWidth);
      s.height = Math.max(1, cssHeight);
      // Soft glowing lines don't need retina pixels: cap the pixel count
      const budget = opt.pixelBudget * Math.pow(0.8, s.level);
      s.scale = Math.min(Math.min(dpr, 1), Math.sqrt(budget / (s.width * s.height)));
      canvas.width = Math.max(1, Math.round(s.width * s.scale));
      canvas.height = Math.max(1, Math.round(s.height * s.scale));
      prepareColors();
    }

    function draw(t) {
      const { width, height } = s;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(s.scale, 0, 0, s.scale, 0, 0);
      ctx.globalCompositeOperation = "lighter"; // = BlendMode.Plus in SkiaSharp
      ctx.lineWidth = width < 700 ? 1.6 : 2.2;
      ctx.lineJoin = "round";

      const size = Math.min(height, width * 0.7);
      const amp1 = size * 0.16 * opt.amplitude * (0.92 + 0.08 * Math.sin(t * 0.3));
      const amp2 = size * 0.056 * opt.amplitude;
      const spread = size * 0.075;
      const cy = height * (width < 768 ? opt.centerMobile : opt.center);

      const p = s.pointer;
      p.x += (p.tx - p.x) * 0.08;
      p.y += (p.ty - p.y) * 0.08;
      p.strength += (p.target - p.strength) * 0.06;
      const px = p.x * width;
      const pull = (p.y * height - cy) * 0.35 * p.strength;
      const twoSigma2 = 2 * (width * 0.12) ** 2;

      // The x-dependent parts are the same for every ribbon: work them out once per frame
      const step = s.step;
      const points = Math.ceil(width / step) + 2;
      const xs = new Float32Array(points);
      const pinch = new Float32Array(points);
      const bend = new Float32Array(points);
      for (let k = 0; k < points; k++) {
        const x = Math.min(k * step, width);
        xs[k] = x;
        pinch[k] = Math.sin((x / width) * Math.PI);
        bend[k] = pull * Math.exp(-((x - px) ** 2) / twoSigma2) * pinch[k];
      }

      const count = s.count;
      for (let i = 0; i < count; i++) {
        const q = i / count;
        const offset = (q - 0.5) * spread;
        const ph1 = q * 2.2 + t * 0.35;
        const ph2 = -q * 3.5 - t * 0.55;
        ctx.strokeStyle = s.colors[i];
        ctx.beginPath();
        for (let k = 0; k < points; k++) {
          const nx = xs[k] / width;
          const y =
            cy + (Math.sin(nx * 4.5 + ph1) * amp1 + Math.cos(nx * 9.0 + ph2) * amp2) * pinch[k] + offset + bend[k];
          if (k === 0) ctx.moveTo(xs[k], y);
          else ctx.lineTo(xs[k], y);
        }
        ctx.stroke();
      }
    }

    /**
     * Called with how long a frame took to draw. Keeps it light on slow devices:
     * fewer ribbons, coarser lines, fewer pixels, and as a last resort a still frame.
     */
    function adapt(ms) {
      s.samples.push(ms);
      if (s.samples.length < 20) return;
      const avg = s.samples.reduce((a, b) => a + b, 0) / s.samples.length;
      s.samples = [];
      if (avg <= opt.frameBudget) return;
      if (s.count > opt.minRibbons) {
        s.count = Math.max(opt.minRibbons, Math.round(s.count * 0.7));
        s.step = Math.min(28, s.step + 4);
        prepareColors();
      } else if (s.level < 3) {
        s.level += 1;
        resize(s.width, s.height, 1);
      } else if (s.fps > 30) {
        s.fps = 30;
      } else {
        s.tooSlow = true;
      }
    }

    return { state: s, resize, draw, adapt };
  }

  function normalizeOptions(o) {
    const small = (o.width || 1024) < 700;
    const ribbons = Number(o.ribbons ?? 140);
    return {
      ribbons: small ? Math.round(ribbons * 0.55) : ribbons,
      minRibbons: small ? 28 : 48,
      step: small ? 18 : 14,
      speed: Number(o.speed ?? 1),
      center: Number(o.center ?? 0.55),
      centerMobile: Number(o.centerMobile ?? o.center ?? 0.55),
      amplitude: Number(o.amplitude ?? 1),
      fps: Math.min(60, Number(o.fps ?? (small ? 30 : 60))),
      pixelBudget: Number(o.pixelBudget ?? (small ? 320000 : 900000)),
      frameBudget: Number(o.frameBudget ?? 9), // ms per frame before it starts to simplify
      reduceMotion: Boolean(o.reduceMotion),
    };
  }

  /** The animation loop; works the same in a worker and on the page. */
  function createLoop(renderer, opt, raf) {
    let visible = true;
    let running = true;
    let last = 0;
    let start = 0;
    let frame = null;

    function tick(now) {
      frame = null;
      if (!running) return;
      if (!start) start = now;
      // 85% of the interval: on a 60, 120 or 144 Hz screen every drawn frame is
      // the same number of refreshes apart, so the motion stays even.
      if (visible && now - last >= (1000 / renderer.state.fps) * 0.85) {
        last = now;
        const t0 = performance.now();
        renderer.draw(((now - start) / 1000) * opt.speed);
        renderer.adapt(performance.now() - t0);
        if (renderer.state.tooSlow) {
          running = false; // keep the last frame as a still image
          return;
        }
      }
      if (visible) schedule();
    }
    function schedule() {
      if (frame === null && running) frame = raf(tick);
    }

    if (opt.reduceMotion) {
      renderer.draw(0);
      running = false;
    } else {
      schedule();
    }

    let pausedAt = 0;
    return {
      setVisible(v) {
        if (v === visible) return;
        if (!v) pausedAt = performance.now();
        else if (pausedAt && start) start += performance.now() - pausedAt; // carry on where it stopped
        visible = v;
        if (v) schedule();
      },
      redrawStill() {
        if (!running) renderer.draw(0);
      },
    };
  }

  const rafIn = (scope) =>
    typeof scope.requestAnimationFrame === "function"
      ? (cb) => scope.requestAnimationFrame(cb)
      : (cb) => setTimeout(() => cb(performance.now()), 16);

  function applyMessage(renderer, loop, msg) {
    if (msg.type === "resize") {
      renderer.resize(msg.width, msg.height, msg.dpr);
      loop.redrawStill();
    } else if (msg.type === "visible") {
      loop.setVisible(msg.visible);
    } else if (msg.type === "pointer") {
      const p = renderer.state.pointer;
      if (msg.inside) {
        p.tx = msg.x;
        p.ty = msg.y;
      }
      p.target = msg.inside ? 1 : 0;
    }
  }

  /* ======================= Worker side ======================= */

  if (typeof document === "undefined") {
    let renderer = null;
    let loop = null;
    self.onmessage = (e) => {
      const msg = e.data;
      if (msg.type === "init") {
        const opt = normalizeOptions(msg.options);
        renderer = createRenderer(msg.canvas, opt);
        renderer.resize(msg.width, msg.height, msg.dpr);
        loop = createLoop(renderer, opt, rafIn(self));
      } else if (renderer) {
        applyMessage(renderer, loop, msg);
      }
    };
    return;
  }

  /* ======================= Page side ======================= */

  const SCRIPT_URL = document.currentScript && document.currentScript.src;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canUseWorker =
    !!SCRIPT_URL &&
    location.protocol !== "file:" &&
    typeof Worker === "function" &&
    typeof HTMLCanvasElement.prototype.transferControlToOffscreen === "function";

  function readOptions(canvas, options) {
    const d = canvas.dataset;
    const pick = (key) => options[key] ?? d[key];
    return {
      ribbons: pick("ribbons"),
      speed: pick("speed"),
      center: pick("center"),
      centerMobile: pick("centerMobile"),
      amplitude: pick("amplitude"),
      fps: pick("fps"),
      interactive: String(options.interactive ?? d.interactive) !== "false",
      reduceMotion,
    };
  }

  function mount(canvas, options = {}) {
    if (!canvas || canvas.dataset.smokeMounted) return null;
    canvas.dataset.smokeMounted = "true";
    const raw = readOptions(canvas, options);

    let send = null; // talks to the worker, or straight to a renderer on the page
    let onScreen = true;

    const size = () => {
      const r = canvas.getBoundingClientRect();
      return { width: r.width, height: r.height, dpr: window.devicePixelRatio || 1 };
    };
    let scrolling = false;
    let lastSent = null;
    const updateVisible = () => {
      if (!send) return;
      const visible = onScreen && !document.hidden && !scrolling;
      if (visible === lastSent) return;
      lastSent = visible;
      send({ type: "visible", visible });
    };

    function start() {
      const { width, height, dpr } = size();
      if (width < 2 || height < 2) return false; // not laid out yet
      const options = { ...raw, width };

      if (canUseWorker) {
        try {
          const offscreen = canvas.transferControlToOffscreen();
          const worker = new Worker(SCRIPT_URL);
          worker.postMessage({ type: "init", canvas: offscreen, options, width, height, dpr }, [offscreen]);
          send = (msg) => worker.postMessage(msg);
          updateVisible();
          return true;
        } catch (err) {
          // fall back to drawing on the page
        }
      }
      const opt = normalizeOptions(options);
      const renderer = createRenderer(canvas, opt);
      renderer.resize(width, height, dpr);
      const loop = createLoop(renderer, opt, rafIn(window));
      send = (msg) => applyMessage(renderer, loop, msg);
      updateVisible();
      return true;
    }

    // Start once laid out, then pass on new sizes (at most once per frame)
    let pending = false;
    const onResize = () => {
      if (!send) {
        start();
        return;
      }
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        send({ type: "resize", ...size() });
      });
    };
    if ("ResizeObserver" in window) new ResizeObserver(onResize).observe(canvas);
    else window.addEventListener("resize", onResize);
    start();

    if (reduceMotion) return { canvas };

    // Only animate while (nearly) on screen and while the tab is visible
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          onScreen = entries[entries.length - 1].isIntersecting;
          updateVisible();
        },
        { rootMargin: "100px" }
      ).observe(canvas);
    }
    document.addEventListener("visibilitychange", updateVisible);

    // Hold the picture still while the page scrolls, so scrolling gets the whole frame
    let scrollTimer = 0;
    window.addEventListener(
      "scroll",
      () => {
        if (!onScreen) return;
        if (!scrolling) {
          scrolling = true;
          updateVisible();
        }
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          scrolling = false;
          updateVisible();
        }, 150);
      },
      { passive: true }
    );

    // Follow the pointer over the parent element (mouse or trackpad only)
    const host = canvas.parentElement;
    if (raw.interactive && host && window.matchMedia("(hover: hover)").matches) {
      let queued = null;
      host.addEventListener(
        "pointermove",
        (e) => {
          if (!send) return;
          const r = canvas.getBoundingClientRect();
          const first = queued === null;
          queued = { type: "pointer", inside: true, x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
          if (first) {
            requestAnimationFrame(() => {
              send(queued);
              queued = null;
            });
          }
        },
        { passive: true }
      );
      host.addEventListener("pointerleave", () => send && send({ type: "pointer", inside: false }));
    }

    return { canvas };
  }

  function mountAll(root) {
    (root || document).querySelectorAll("canvas[data-smoke]").forEach((c) => mount(c));
  }

  window.SmokeRibbons = { mount, mountAll };
  mountAll();
})();
