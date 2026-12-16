export default function initProblema(root, life) {
  const get = (s) => root.querySelector(s);
  const canvas = get(".fp-art canvas"),
    ctx = canvas.getContext("2d");
  const cards = Array.from(root.querySelectorAll(".fp-card"));
  const reduced = life.motion;
  const config = { accent: "#818aff", light: 95, tempo: 100 };
  const { PI, sin, cos, pow, sqrt, abs, min, max } = Math,
    tau = PI * 2;
  let rndSeed = 5173;
  function random() {
    rndSeed = (Math.imul(1664525, rndSeed) + 1013904223) >>> 0;
    return rndSeed / 4294967296;
  }
  const clip = (a) => max(0, min(1, a));
  const fract = (a) => a - Math.floor(a);
  const mix = (a, b, u) => a + (b - a) * u;
  const smooth = (a) => a * a * (3 - 2 * a);
  const types = "0011+:.<>/50273×";
  const points = [];
  const add = (count, kind, sign = 1) => {
    for (let i = 0; i < count; i++)
      points.push({
        kind,
        sign,
        u: (i + random()) / count,
        v: random(),
        p: random(),
        j: random(),
        s: random(),
        a: random() * tau,
        code: Math.floor(random() * types.length),
        x: 0,
        y: 0,
        l: 0,
        oldX: 0,
        oldY: 0,
        oldL: 0,
      });
  };
  for (const dir of [-1, 1]) {
    add(310, 0, dir);
    add(430, 1, dir);
    add(145, 2, dir);
    add(260, 3, dir);
  }
  add(93, 4);
  const dust = Array.from({ length: 395 }, () => [
    random(),
    random(),
    random(),
    random(),
    random() * tau,
  ]);
  const shapes = [
    [
      [0.19, "M-27-54V-86H47L79-54V46H47V-22L15-54Z", true],
      [0.95, "M-27-67V-86H46L79-54V46H60 M46-86V-54H79"],
      [0.27, "M-74-49H13L44-18V88H-74Z", true],
      [0.98, "M-74-49H13L44-18V88H-74ZM13-49V-18H44"],
      [0.8, "M-51-1H20M-51 21H20M-51 43H20M-51 65H-9"],
    ],
    [
      [
        0.25,
        "M-44-12L-71 15A40 40 0 0 0-15 71L12 44L-3 29L-30 56A19 19 0 0 1-56 30L-29 3Z M44 12L71-15A40 40 0 0 0 15-71L-12-44L3-29L30-56A19 19 0 0 1 56-30L29-3Z",
        true,
      ],
      [
        0.91,
        "M-44-12L-71 15A40 40 0 0 0-15 71L12 44L-3 29L-30 56A19 19 0 0 1-56 30L-29 3Z M44 12L71-15A40 40 0 0 0 15-71L-12-44L3-29L30-56A19 19 0 0 1 56-30L29-3Z",
      ],
      [
        1,
        "M-40 40L-9 9M9-9L40-40M-67-67L-41-41M-77-38L-61-32M-38-77L-32-61M67 67L41 41M77 38L61 32M38 77L32 61",
      ],
    ],
    [
      [
        0.24,
        "M26-14A30 30 0 1 1-34-14A30 30 0 1 1 26-14 M-67 84V66Q-67 36-37 36H29Q59 36 59 66V84Z",
        true,
      ],
      [0.98, "M26-14A30 30 0 1 1-34-14A30 30 0 1 1 26-14 M-67 84V66Q-67 36-37 36H29Q59 36 59 66V84Z"],
      [0.28, "M27-88H88V-49H59L37-32V-49H27Z M-104-57H-52V-20H-64V-6L-84-20H-104Z", true],
      [
        0.92,
        "M27-88H88V-49H59L37-32V-49H27Z M-104-57H-52V-20H-64V-6L-84-20H-104Z M43-69H44M57-69H58M71-69H72 M-91-39H-66",
      ],
    ],
  ];
  function stencil(layers) {
    const mask = document.createElement("canvas");
    mask.width = mask.height = 256;
    const g = mask.getContext("2d", { willReadFrequently: true });
    g.translate(128, 128);
    g.lineJoin = "round";
    g.lineCap = "round";
    for (const [alpha, d, inside] of layers) {
      const path = new Path2D(d);
      g.globalAlpha = alpha;
      g.fillStyle = g.strokeStyle = "#fff";
      if (inside) g.fill(path);
      else {
        g.lineWidth = 5;
        g.stroke(path);
      }
    }
    const data = g.getImageData(0, 0, 256, 256).data;
    const picks = [];
    for (let j = 0; j < points.length; j++) {
      let u = 0,
        v = 0,
        value = 0,
        passes = 0;
      do {
        u = random() * 234 + 11;
        v = random() * 216 + 20;
        value = data[((v | 0) * 256 + (u | 0)) * 4 + 3] / 255;
        passes++;
      } while (passes < 350 && random() > value + 0.007);
      picks.push([(u - 128) / 100, (v - 128) / 100, 0.09 + value * 0.86]);
    }
    return picks;
  }
  const forms = shapes.map(stencil);
  let w = 0,
    h = 0,
    scale = 0,
    visible = true,
    requested = 0,
    prev = 0;
  let time = 1.2,
    phase = 1,
    shape = 0,
    locked = 0,
    hover = 0,
    focus = 0;
  const atlas = document.createElement("canvas");
  const glyphSize = 28;
  function prepareGlyphs() {
    atlas.width = types.length * glyphSize;
    atlas.height = 3 * glyphSize;
    const g = atlas.getContext("2d");
    g.textBaseline = "middle";
    g.font = "600 22px Consolas,monospace";
    g.textAlign = "center";
    [config.accent, "#b1b7ff", "#e0e3ff"].forEach((color, index) => {
      g.fillStyle = color;
      for (let i = 0; i < types.length; i++)
        g.fillText(types[i], (i + 0.5) * glyphSize, (index + 0.5) * glyphSize);
    });
  }
  function mark(x, y, brightness, d, code, tone) {
    if (brightness < 0.018) return;
    ctx.globalAlpha = clip((brightness * config.light) / 95);
    if (code < 0) {
      ctx.fillStyle = tone === 2 ? "#e0e3ff" : tone === 1 ? "#b1b7ff" : config.accent;
      ctx.fillRect(x - d * 0.5, y - d * 0.5, d, d);
    } else {
      ctx.drawImage(
        atlas,
        code * glyphSize,
        tone * glyphSize,
        glyphSize,
        glyphSize,
        x - d * 0.5,
        y - d * 0.5,
        d,
        d,
      );
    }
  }
  function paint() {
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    const t = time,
      blend = smooth(phase),
      diff = sin(PI * phase);
    const size = min(1.14, max(0.62, scale / 129));
    const cx = w * 0.494,
      cy = h * 0.517 + scale * 0.016 * sin(t * 0.69);
    for (const [a, b, c, d, f] of dust) {
      const v = fract(a + t * (0.008 + d * 0.009));
      const x = (v - 0.5) * 3.68;
      const y = (b - 0.5) * 1.98 + 0.24 * sin(f + t * 0.45) + 0.15 * sin(x * 4.4 + t * 0.22);
      const l =
        (0.07 + 0.29 * c) *
        clip((abs(x) + abs(y) * 0.19 - 0.5) * 1.6) *
        clip(2.32 - abs(y) * 2.05) *
        (0.62 + 0.38 * cos(f + t * 0.9));
      mark(
        cx + x * scale,
        cy + y * scale,
        l,
        d > 0.54 ? size * 1.65 : 8.5 * size,
        d > 0.54 ? -1 : Math.floor(c * types.length),
        0,
      );
    }
    const rimTilt = 0.151 + 0.022 * cos(t * 0.65),
      lean = 0.026 * sin(t * 0.4);
    const level = 0.42 + 0.14 * sin(t * 0.73);
    for (let i = 0; i < points.length; i++) {
      const pt = points[i],
        { kind, u, v, p, j, s, sign, a } = pt;
      let x = 0,
        y = 0,
        light = 0;
      if (shape === 0) {
        if (kind === 0) {
          const phi = t * 0.092 + tau * u * 2;
          const r = 0.765 + (p - 0.5) * 0.028;
          x = r * cos(phi);
          y = sign * (0.91 + (u < 0.5 ? 0.025 : -0.027)) + 0.135 * sin(phi) + (s - 0.5) * 0.016;
          light = 0.54 + 0.33 * sin(phi + 0.45) + 0.15 * j;
        } else if (kind === 1) {
          const phi = t * 0.113 + u * 18 * tau;
          const height = 0.89 * u;
          const r = 0.056 + 0.646 * pow(sin(height * 1.72), 1.48) + (j - 0.5) * 0.032;
          x = r * cos(phi);
          y = sign * height + rimTilt * r * sin(phi);
          light = 0.12 + 0.41 * pow(abs(cos(phi)), 5) + 0.11 * sin(phi) + 0.14 * j;
        } else if (kind === 2) {
          const height = 0.893 * v;
          const r = 0.064 + 0.65 * pow(sin(height * 1.72), 1.48);
          const face = j > 0.5 ? 1 : -1;
          x = face * r + (p - 0.5) * 0.033;
          y = sign * height + (u - 0.5) * 0.059;
          light = 0.41 + 0.45 * j + 0.1 * sin(v * 14 - t);
        } else if (kind === 3) {
          if (sign === -1) {
            const depth = fract(u + t * 0.063);
            const top = level + 0.13;
            const height = top * pow(1 - depth, 0.55);
            const r = (0.043 + 0.616 * pow(sin(height * 1.72), 1.48)) * sqrt(p);
            x = r * cos(a);
            y = -height + r * rimTilt * sin(a);
            light = 0.31 + 0.43 * j + 0.1 * cos(t + u * 20);
          } else {
            const r = 0.66 * sqrt(p),
              mound = (1 - r / 0.66) * (0.77 - level);
            x = r * cos(a);
            y = 0.876 - mound * sqrt(v) - 0.022 * j + r * rimTilt * sin(a);
            light = 0.34 + 0.48 * j + 0.14 * cos(t + p * 12);
          }
        } else {
          const f = fract(u + t * (0.37 + 0.36 * v));
          y = f * f * 0.87 - 0.065;
          x = (p - 0.5) * (0.039 + 0.122 * f * f) + 0.013 * sin(t * 4 + f * 6);
          light = (0.58 + 0.31 * j) * clip((0.8 - y) * 5);
        }
        x += y * lean;
      } else {
        const target = forms[shape - 1][i];
        x = target[0];
        y = target[1];
        light = target[2];
        if (shape === 1) {
          x += y * 0.055 + 0.018 * cos(0.96 * t);
          y -= x * 0.052;
        }
        if (shape === 2) {
          const delta = (0.5 + 0.5 * sin(t * 2.4)) * 0.056 * (x > y ? 1 : -1);
          x += delta;
          y -= delta;
        }
        if (shape === 3) {
          if (y < -0.18 && (x > 0.265 || x < -0.495)) y += 0.027 * sin(t * 2.5 + Math.sign(x) * 1.1);
          x = x * 0.88 + 0.077;
          y = y * 0.88;
        }
        x += 0.008 * sin(t + a);
        y += 0.009 * cos(t * 0.86 + a);
        light *= 0.88 + 0.19 * sin(x * 2.4 - t * 1.6 + a * 0.42);
      }
      const spring = (0.08 + p * 0.29) * diff;
      pt.x = mix(pt.oldX, x, blend) + spring * cos(a + t);
      pt.y = mix(pt.oldY, y, blend) + spring * sin(a + t);
      pt.l = mix(pt.oldL, light, blend) * (1 - diff * 0.4);
      const pixel = s < 0.39;
      const d = (pixel ? 0.88 + p * 1.28 : 7.1 + p * 3.66) * size;
      const tone = j > 0.928 ? 2 : j > 0.675 ? 1 : 0;
      const clearance = clip((pt.x + 1.02) * 7.7);
      mark(
        cx + pt.x * scale,
        cy + pt.y * scale,
        clearance * pt.l * (0.87 + 0.13 * sin(t * 1.6 + a)),
        d,
        pixel ? -1 : pt.code,
        tone,
      );
    }
    ctx.globalAlpha = 1;
  }
  function tick(stamp) {
    requested = 0;
    if (!visible || reduced.matches) return;
    if (stamp - prev > 32) {
      const delta = min(0.06, (stamp - prev) / 1000);
      prev = stamp;
      time += (delta * config.tempo) / 100;
      phase = clip(phase + delta * 1.65);
      paint();
    }
    requested = life.request(tick);
  }
  function render() {
    if (reduced.matches) phase = 1;
    paint();
    if (!requested && !reduced.matches && visible) requested = life.request(tick);
  }
  function update() {
    const next = hover || focus || locked;
    cards.forEach((el, i) => {
      el.classList.toggle("is-active", next === i + 1);
      el.setAttribute("aria-pressed", String(locked === i + 1));
    });
    if (next === shape) return;
    points.forEach((pt) => {
      pt.oldX = pt.x;
      pt.oldY = pt.y;
      pt.oldL = pt.l;
    });
    phase = reduced.matches ? 1 : 0;
    shape = next;
    render();
  }
  cards.forEach((el, i) => {
    const index = i + 1;
    life.on(el, "pointerenter", (e) => {
      if (e.pointerType === "mouse") {
        hover = index;
        update();
      }
    });
    life.on(el, "pointerleave", () => {
      if (hover === index) {
        hover = 0;
        update();
      }
    });
    life.on(el, "pointermove", (e) => {
      if (e.pointerType !== "mouse" || reduced.matches) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--px", e.clientX - rect.left + "px");
      el.style.setProperty("--py", e.clientY - rect.top + "px");
    });
    life.on(el, "focus", () => {
      if (el.matches(":focus-visible")) {
        focus = index;
        update();
      }
    });
    life.on(el, "blur", () => {
      focus = 0;
      update();
    });
    life.on(el, "click", () => {
      locked = locked === index ? 0 : index;
      hover = 0;
      focus = 0;
      update();
    });
  });
  life.on(root, "keydown", (e) => {
    if (e.key === "Escape") {
      hover = focus = locked = 0;
      update();
    }
  });
  function size() {
    const ratio = min(2, window.devicePixelRatio || 1);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    scale = min(h * 0.398, w * 0.356);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    paint();
  }
  life.on(reduced, "change", render);
  prepareGlyphs();
  size();
  render();
  life.resize(size).observe(canvas);
  life
    .intersection((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) render();
    })
    .observe(canvas);
}
