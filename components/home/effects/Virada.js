export default function initVirada(root, life) {
  const one = (s) => root.querySelector(s),
    all = (s) => Array.from(root.querySelectorAll(s));
  const steps = all(".dv-step"),
    layers = all(".dv-layer");
  const routes = all(".dv-route"),
    pins = all(".dv-pin"),
    lengths = routes.map((el) => el.getTotalLength());
  const art = one(".dv-visual"),
    canvas = one(".dv-atmos"),
    ctx = canvas.getContext("2d");
  const reduced = life.motion;
  const prefs = { accent: "#818aff", pace: 4.2, depth: 3.5, glow: 76 };
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const smooth = (v) => v * v * (3 - 2 * v);
  let chosen = reduced.matches ? 2 : 0,
    preview = -1,
    display = -1,
    playing = !reduced.matches;
  let onScreen = false,
    frame = 0,
    last = 0,
    progress = reduced.matches ? 1 : 0,
    seconds = 0,
    width = 0,
    height = 0,
    artTop = 0,
    artHeight = 0;
  const tilt = { x: 0, y: 0, aimX: 0, aimY: 0 };
  const lift = [0, 0, 0];
  const glyphs = "1010+:.<>/×503";
  let seed = 45916;
  const rnd = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const particles = Array.from({ length: 1560 }, () => [
    rnd(),
    rnd(),
    rnd(),
    rnd(),
    rnd(),
    glyphs[Math.floor(rnd() * glyphs.length)],
  ]);
  function paint() {
    ctx.clearRect(0, 0, width, height);
    const compact = width <= 690;
    const unit = Math.max(0.69, width / 980);
    const t = seconds * 0.28;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "500 " + Math.max(6.4, 0.0083 * width) + "px Consolas,monospace";
    for (const [u, k, j, b, r, char] of particles) {
      const along = (u + seconds * (0.012 + 0.007 * k)) % 1;
      const off =
        (k - 0.5) * (0.075 + 0.14 * Math.pow(Math.cos(along * 7 + t * 0.75), 2)) + (j - 0.5) * 0.023;
      const angle = along * 7.1 + 0.51 * Math.sin(t);
      let x, y, a;
      if (compact) {
        x = (0.54 + 0.46 * Math.sin(angle - 0.28) + off) * width;
        y = artTop + artHeight * (along + 0.07 * Math.cos(t + along * 13) + off * 0.6);
        a = 0.24 * Math.min(1, along * 8, (1 - along) * 9);
      } else {
        x = width * (1.085 - 0.44 * along + 0.103 * Math.sin(angle) + off * (b > 0.85 ? 2 : 1));
        y = -0.02 * width + width * (0.42 * along + 0.055 * Math.sin(along * 10 + t) + 0.27 * off);
        a =
          (0.41 - 0.22 * along) *
          clamp((x / width - 0.635) * 9) *
          clamp(along * 7) *
          clamp((1 - along) * 6);
        if (r < 0.18) {
          x = width * (0.702 + 0.24 * Math.sin(angle + 0.5) + off);
          y = artTop + artHeight * (along + 0.03 * Math.cos(t + along * 11) + off * 0.5);
          a = 0.14 * clamp(along * 6) * clamp((1 - along) * 6);
        }
      }
      if (x < 0 || x > width || y < 0 || y > height || a < 0.01) continue;
      ctx.globalAlpha = clamp((a * (0.36 + r * 0.85) * prefs.glow) / 76);
      ctx.fillStyle = b > 0.84 ? "#bdc3ff" : prefs.accent;
      if (j > 0.47) ctx.fillText(char, x, y);
      else ctx.fillRect(x, y, unit * (0.9 + b), unit * (0.9 + b));
    }
    ctx.globalAlpha = 1;
  }
  function paths(index, part) {
    routes.forEach((route, i) => {
      const moving = index === i;
      const f = moving ? clamp((part - 0.2) / 0.73) : index > i ? 1 : 0;
      const length = lengths[i];
      const along = length * smooth(f);
      route.style.strokeDasharray = length + " " + length;
      route.style.strokeDashoffset = String(length - along);
      const dot = route.getPointAtLength(along);
      pins[i].setAttribute("cx", dot.x);
      pins[i].setAttribute("cy", dot.y);
      pins[i].style.opacity = moving && f > 0.01 && f < 0.99 ? "1" : "0";
    });
  }
  function render() {
    const next = preview === -1 ? chosen : preview;
    const part = preview === -1 ? progress : 1;
    if (display !== next) {
      steps.forEach((step, i) => {
        step.setAttribute("aria-pressed", String(i === next));
        layers[i].classList.toggle("dv-lit", i === next);
      });
      display = next;
    }
    steps[next].style.setProperty("--fill", Math.max(0.015, part).toFixed(3));
    paths(next, part);
    tilt.x += 0.11 * (tilt.aimX - tilt.x);
    tilt.y += 0.11 * (tilt.aimY - tilt.y);
    layers.forEach((layer, i) => {
      const factor = [1, -0.45, 0.75][i];
      const floating = !reduced.matches;
      const dx = floating ? tilt.x * prefs.depth * factor : 0;
      const dy = floating
        ? tilt.y * prefs.depth * factor + Math.sin(seconds * 1.07 + i * 2.25) * prefs.depth * 0.51
        : 0;
      const target = i === next && !reduced.matches ? -prefs.depth : 0;
      lift[i] = floating ? lift[i] + 0.16 * (target - lift[i]) : target;
      layer.style.setProperty("--drift", dy.toFixed(2) + "px");
      layer.style.setProperty("--rise", lift[i].toFixed(2) + "px");
      layer.style.translate = dx.toFixed(2) + "px 0";
    });
  }
  function tick(now) {
    frame = 0;
    if (!onScreen || !playing) return;
    if (now - last >= 32) {
      const d = Math.min(0.09, (now - last) / 1000);
      last = now;
      seconds += d;
      if (preview === -1) {
        progress += d / prefs.pace;
        if (progress >= 1) {
          progress -= 1;
          chosen = (chosen + 1) % 3;
        }
      }
      render();
      if (!reduced.matches) paint();
    }
    frame = life.request(tick);
  }
  function sync() {
    render();
    paint();
    if (onScreen && playing && !frame) {
      last = performance.now();
      frame = life.request(tick);
    }
  }
  steps.forEach((el, i) => {
    life.on(el, "pointerenter", (e) => {
      if (e.pointerType === "mouse") {
        preview = i;
        render();
      }
    });
    life.on(el, "pointerleave", () => {
      if (preview === i) {
        preview = -1;
        render();
      }
    });
    life.on(el, "focus", () => {
      if (el.matches(":focus-visible")) {
        preview = i;
        render();
      }
    });
    life.on(el, "blur", () => {
      if (preview === i) {
        preview = -1;
        render();
      }
    });
    life.on(el, "click", () => {
      chosen = i;
      preview = -1;
      progress = 1;
      playing = false;
      sync();
    });
  });
  life.on(art, "pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const box = art.getBoundingClientRect();
    tilt.aimX = (2 * (e.clientX - box.left)) / box.width - 1;
    tilt.aimY = (2 * (e.clientY - box.top)) / box.height - 1;
  });
  life.on(art, "pointerleave", () => {
    tilt.aimX = tilt.aimY = 0;
  });
  function resize() {
    const d = Math.min(2, window.devicePixelRatio || 1);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    artTop = art.getBoundingClientRect().top - canvas.getBoundingClientRect().top;
    artHeight = art.clientHeight;
    canvas.width = Math.round(width * d);
    canvas.height = Math.round(height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    paint();
  }
  life.on(reduced, "change", () => {
    playing = !reduced.matches;
    progress = playing ? 0 : 1;
    sync();
  });
  resize();
  sync();
  const watcher = life.resize(resize);
  watcher.observe(canvas);
  watcher.observe(art);
  life
    .intersection((items) => {
      onScreen = items[0].isIntersecting;
      sync();
    })
    .observe(root);
}
