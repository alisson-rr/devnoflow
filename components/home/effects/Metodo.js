export default function initMetodo(root, life) {
  const one = (s) => root.querySelector(s),
    all = (s) => Array.from(root.querySelectorAll(s));
  const wrap = one(".mf-wrap"),
    process = one(".mf-process"),
    parts = all(".mf-part"),
    track = one(".mf-track");
  const art = one(".mf-art"),
    canvas = one("canvas"),
    ctx = canvas.getContext("2d");
  const more = one(".mf-more"),
    dialog = one(".mf-dialog"),
    close = one(".mf-close");
  const reduced = life.motion;
  const cfg = { color: "#818aff", speed: 45, light: 96, seconds: 9 };
  const { min, max, PI, cos, sin, abs, hypot, floor } = Math,
    turn = PI * 2;
  const clamp = (n) => max(0, min(1, n)),
    frac = (n) => n - floor(n);
  let w = 0,
    h = 0,
    t = 0,
    prev = 0,
    raf = 0,
    inFrame = false,
    visible = false;
  let manual = -1,
    hover = -1,
    focus = -1,
    hot = -1,
    scroll = 0,
    demo = 0,
    mode = "start",
    position = reduced.matches ? 1 : 0;
  let marks = [0, 1 / 3, 2 / 3, 1],
    vertical = false;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let seed = 7634;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const characters = "0110+/.:1083<>";
  const beads = Array.from({ length: 3650 }, (_, i) => ({
    a: i / 3650,
    b: random() * turn,
    band: 0.34 + 0.68 * random(),
    q: random(),
    glint: random(),
    spray: random(),
    code: random() < 0.47 ? -1 : floor(random() * characters.length),
  }));
  const dust = Array.from({ length: 310 }, () => [
    random(),
    random(),
    random(),
    random(),
    random() * turn,
  ]);
  const atlas = document.createElement("canvas"),
    tile = 28;
  function prepare() {
    atlas.width = tile * characters.length;
    atlas.height = 3 * tile;
    const g = atlas.getContext("2d");
    g.textBaseline = "middle";
    g.textAlign = "center";
    g.font = "600 22px Consolas,monospace";
    [cfg.color, "#b2b8ff", "#eef0ff"].forEach((c, i) => {
      g.fillStyle = c;
      for (let j = 0; j < characters.length; j++)
        g.fillText(characters[j], (j + 0.5) * tile, (i + 0.5) * tile);
    });
  }
  function glyph(x, y, sz, alpha, code, tone) {
    if (alpha < 0.018) return;
    ctx.globalAlpha = clamp(alpha * cfg.light * 0.01);
    if (code < 0) {
      ctx.fillStyle = tone === 2 ? "#ecedff" : tone === 1 ? "#b2b8ff" : cfg.color;
      ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
    } else {
      ctx.drawImage(atlas, code * tile, tone * tile, tile, tile, x - sz / 2, y - sz / 2, sz, sz);
    }
  }
  function paint() {
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    const r = min(w * (vertical ? 0.356 : 0.317), h * 0.668),
      unit = max(0.62, r / 145);
    const cx = w * (vertical ? 0.5 : 0.538),
      cy = h * 0.49 + sin(t * 0.68) * r * 0.018;
    const angle = -0.215 + 0.046 * sin(t * 0.45) + pointer.x * 0.067;
    const co = cos(angle),
      si = sin(angle);
    const target = 0.12 + 0.76 * position;
    for (const [u, v, q, k, phase] of dust) {
      const x = (u - 0.5) * 2.55 + 0.085 * cos(t * 0.44 + phase),
        y = (v - 0.5) * 1.74 + 0.07 * sin(t * 0.72 + phase);
      const clear = clamp(3 - 2.9 * abs(y)) * clamp((x + 1.29) * 5) * clamp((1.3 - x) * 4);
      glyph(
        cx + x * r,
        cy + y * r,
        (q > 0.7 ? 8 : 1.55) * unit,
        clear * (0.1 + k * 0.24) * (0.64 + 0.36 * sin(t + phase)),
        q > 0.7 ? floor(k * characters.length) : -1,
        0,
      );
    }
    const offset = frac(t * 0.038);
    const first = floor(frac(0.5 - offset) * beads.length);
    for (let step = 0; step < beads.length; step++) {
      const p = beads[(step + first) % beads.length];
      const f = frac(p.a + offset),
        a = turn * f;
      const s = sin(a),
        c = cos(a),
        s2 = sin(2 * a),
        c2 = cos(2 * a);
      const norm = hypot(s, 0.8 * c2);
      const front = s > 0,
        light = 0.5 + 0.5 * sin(3 * a + 0.6 * t + p.b);
      const theta = p.b + 2 * a + 0.53 * t;
      const size =
        (0.119 + 0.034 * cos(2 * a + t * 0.63)) *
        (p.band + (p.spray > 0.946 ? (p.spray - 0.946) * 27 : 0));
      const edge = cos(theta) * size;
      const depth = s * 0.48 + size * sin(theta);
      const scale = 1 + depth * 0.068;
      const px = (-c - (0.8 * c2 * edge) / norm) * scale;
      const py =
        (0.405 * s2 + (s * edge) / norm + depth * (0.057 * sin(0.61 * t) + pointer.y * 0.104)) * scale;
      const x = cx + (px * co - py * si) * r,
        y = cy + (py * co + px * si) * r;
      const distance = abs(f - target),
        near = min(distance, 1 - distance);
      const flare = Math.exp(-near * near * 170);
      const occlusion = front ? 1 : 0.14 + 0.86 * clamp((abs(px) - 0.022) * 6);
      const opacity =
        (0.22 + 0.28 * p.q + 0.2 * light + 0.39 * flare) * occlusion * (p.spray > 0.946 ? 0.36 : 1);
      const tone = p.glint + 0.2 * flare > 0.994 ? 2 : p.glint + 0.28 * flare > 0.69 ? 1 : 0;
      glyph(
        x,
        y,
        (p.code < 0 ? 0.87 + 1.2 * p.q : 7.35 + 3.1 * p.q) * unit * scale,
        opacity,
        p.code,
        tone,
      );
    }
    ctx.globalAlpha = 1;
  }
  function measure() {
    const d = min(2, window.devicePixelRatio || 1);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    vertical = parts[1].offsetTop > parts[0].offsetTop;
    const coords = parts.map((el) => (vertical ? el.offsetTop : el.offsetLeft));
    const length = max(1, coords[3] - coords[0]);
    marks = coords.map((x) => (x - coords[0]) / length);
    process.style.setProperty("--mf-length", length + "px");

    sync();
  }
  function progress() {
    const pick = hover !== -1 ? hover : focus !== -1 ? focus : manual;
    if (pick >= 0) return marks[pick];
    if (reduced.matches && mode === "start") return position;
    if (mode !== "preview") return scroll;
    const u = clamp(demo / cfg.seconds) * 4;
    const a = min(3, floor(u)),
      b = min(3, a + 1);
    const p = clamp((u - a - 0.48) / 0.52);
    return marks[a] + (marks[b] - marks[a]) * (p * p * (3 - 2 * p));
  }
  function update(instant = false) {
    const next = progress();
    if (instant || reduced.matches || abs(position - next) < 0.001) position = next;
    else position += (next - position) * 0.145;
    process.style.setProperty("--done", String(position));
    let best = 0;
    for (let i = 1; i < marks.length; i++)
      if (abs(position - marks[i]) < abs(position - marks[best])) best = i;
    if (best !== hot) {
      hot = best;
      parts.forEach((el, i) => {
        el.classList.toggle("mf-current", i === hot);
        el.classList.toggle("mf-passed", i < hot);
      });
    }
    paint();
  }
  function tick(now) {
    raf = 0;
    if (!visible || reduced.matches || dialog.open) return;
    if (now - prev >= 33) {
      const delta = min(0.075, (now - prev) / 1000);
      prev = now;
      t += delta * cfg.speed * 0.01;
      if (mode === "preview" && manual < 0 && hover < 0 && focus < 0)
        demo = min(cfg.seconds, demo + delta);
      pointer.x += 0.13 * (pointer.tx - pointer.x);
      pointer.y += 0.13 * (pointer.ty - pointer.y);
      update();
    }
    raf = life.request(tick);
  }
  function sync() {
    parts.forEach((el, i) => el.setAttribute("aria-pressed", String(manual === i)));
    if (!reduced.matches || hover >= 0 || focus >= 0 || manual >= 0) update(reduced.matches);
    else paint();
    if (visible && !reduced.matches && !dialog.open && !raf) {
      prev = performance.now();
      raf = life.request(tick);
    }
  }
  const segments = 8,
    ends = Array(segments).fill(0),
    ratios = Array(segments).fill(0);
  function watch(entries) {
    for (const entry of entries) {
      const i = Number(entry.target.dataset.band);
      const part = entry.boundingClientRect;
      ratios[i] = entry.intersectionRatio;
      ends[i] =
        entry.isIntersecting && entry.intersectionRect.height > 0
          ? (i + clamp((entry.intersectionRect.bottom - part.top) / max(1, part.height))) / segments
          : 0;
    }
    const passed = max(...ends);
    inFrame = passed > 0;
    visible = inFrame && !document.hidden;
    if (inFrame) {
      const box = wrap.getBoundingClientRect();
      const a = vertical ? (process.offsetTop + parts[0].offsetHeight * 0.35) / box.height : 0.42;
      const b = vertical
        ? (process.offsetTop + parts[3].offsetTop + parts[3].offsetHeight * 0.44) / box.height
        : 0.91;
      const shown = ratios.reduce((sum, r) => sum + r, 0) / segments;
      if (mode === "start" && passed > 0.91 && shown > 0.86 && !reduced.matches) mode = "preview";
      else if (mode === "start" || passed < 0.9) mode = "scroll";
      scroll = clamp((passed - a) / max(0.15, b - a));
      if (mode === "scroll" && reduced.matches && manual < 0 && hover < 0 && focus < 0) update(true);
    }
    sync();
  }
  parts.forEach((el, i) => {
    life.on(el, "pointerenter", (e) => {
      if (e.pointerType === "mouse") {
        hover = i;
        sync();
      }
    });
    life.on(el, "pointerleave", () => {
      if (hover === i) {
        hover = -1;
        sync();
      }
    });
    life.on(el, "focus", () => {
      if (el.matches(":focus-visible")) {
        focus = i;
        sync();
      }
    });
    life.on(el, "blur", () => {
      if (focus === i) {
        focus = -1;
        sync();
      }
    });
    life.on(el, "click", () => {
      manual = manual === i ? -1 : i;
      hover = focus = -1;
      sync();
    });
  });
  life.on(more, "click", () => {
    dialog.showModal();
  });
  life.on(close, "click", () => dialog.close());
  life.on(dialog, "click", (e) => {
    const r = dialog.getBoundingClientRect();
    if (
      e.target === dialog &&
      (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    )
      dialog.close();
  });
  life.on(dialog, "close", sync);
  life.on(root, "keydown", (e) => {
    if (e.key === "Escape" && !dialog.open) {
      manual = focus = hover = -1;
      sync();
    }
  });
  life.on(art, "pointermove", (e) => {
    if (e.pointerType !== "mouse" || reduced.matches) return;
    const b = canvas.getBoundingClientRect();
    pointer.tx = (2 * (e.clientX - b.left)) / w - 1;
    pointer.ty = (2 * (e.clientY - b.top)) / h - 1;
  });
  life.on(art, "pointerleave", () => {
    pointer.tx = pointer.ty = 0;
  });
  life.on(reduced, "change", () => {
    if (reduced.matches) update(true);
    sync();
  });
  life.on(document, "visibilitychange", () => {
    visible = inFrame && !document.hidden;
    sync();
  });
  prepare();
  measure();
  const ro = life.resize(measure);
  ro.observe(canvas);
  ro.observe(process);
  ro.observe(wrap);
  const io = life.intersection(watch, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) });
  all("[data-band]").forEach((band) => io.observe(band));
}
