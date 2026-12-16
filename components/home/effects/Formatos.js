export default function initFormatos(root, life) {
  const one = (s) => root.querySelector(s),
    all = (s) => Array.from(root.querySelectorAll(s));
  const cards = all(".ft-way"),
    picks = all(".ft-pick");
  const reduced = life.motion;
  const cfg = { accent: "#818aff", speed: 45, brightness: 100 };
  const { sin, cos, abs, PI, min, max, floor } = Math,
    turn = 2 * PI;
  const frac = (v) => v - floor(v),
    clamp = (v) => max(0, min(v, 1));
  let seed = 62941,
    t = 0,
    frame = 0,
    last = 0,
    hover = -1,
    focus = -1,
    pinned = -1;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const glyphs = "0+1:.01><8/01";
  const tile = 28,
    atlas = document.createElement("canvas");
  const colors = [cfg.accent, "#b7beff", "#edf0ff"];
  const layers = all("canvas").map((el) => ({
    el,
    ctx: el.getContext("2d"),
    w: 0,
    h: 0,
    visible: false,
    weight: 0,
    goal: 0,
    dx: 0,
    dy: 0,
    tx: 0,
    ty: 0,
    dust: Array.from({ length: 185 }, () => [rand(), rand(), rand(), rand(), rand() * turn]),
  }));
  function palette() {
    root.style.setProperty("--ft-accent", cfg.accent);
    colors[0] = cfg.accent;
    atlas.width = glyphs.length * tile;
    atlas.height = tile * 3;
    const g = atlas.getContext("2d");
    g.textBaseline = "middle";
    g.textAlign = "center";
    g.font = "600 22px Consolas,monospace";
    colors.forEach((c, i) => {
      g.fillStyle = c;
      for (let j = 0; j < glyphs.length; j++) g.fillText(glyphs[j], (j + 0.5) * tile, (i + 0.5) * tile);
    });
  }
  function grain() {
    return {
      code: rand() < 0.58 ? -1 : floor(rand() * glyphs.length),
      tone: rand(),
      size: rand(),
      j: rand(),
      a: rand() * turn,
    };
  }
  const tiles = [];
  for (const y of [-1, 1])
    for (const x of [-1, 1])
      for (const z of [-1, 1]) {
        const faces = [];
        for (let face = 0; face < 3; face++) {
          const array = [];
          for (let u = 0; u <= 6; u++)
            for (let v = 0; v <= 6; v++) {
              const edge = u === 0 || v === 0 || u === 6 || v === 6;
              const a = (u - 3) / 3,
                b = (v - 3) / 3;
              array.push({
                ...grain(),
                edge,
                xyz: face === 0 ? [a, -1, b] : face === 1 ? [1, b, a] : [a, b, 1],
              });
            }
          faces.push(array);
        }
        tiles.push({ x, y, z, faces });
      }
  const spiral = Array.from({ length: 1250 }, (_, i) => ({ ...grain(), f: i / 1250 }));
  const chains = Array.from({ length: 2 }, () =>
    Array.from({ length: 690 }, (_, i) => ({ ...grain(), f: i / 690 })),
  );
  function mark(view, x, y, d, opacity, index, tone) {
    if (opacity < 0.023) return;
    const ctx = view.ctx;
    ctx.globalAlpha = clamp(opacity * cfg.brightness * 0.01);
    if (index < 0) {
      ctx.fillStyle = colors[tone];
      ctx.fillRect(x - d / 2, y - d / 2, d, d);
    } else ctx.drawImage(atlas, index * tile, tone * tile, tile, tile, x - d / 2, y - d / 2, d, d);
  }
  function dot(view, p, x, y, alpha, glint = 0) {
    const v = p.tone + glint * 0.23;
    const k = (p.code < 0 ? 1.05 + 1.1 * p.size : 5.5 + 2.3 * p.size) * view.unit;
    mark(
      view,
      view.cx + x * view.r,
      view.cy + y * view.r,
      k,
      alpha * (0.88 + 0.12 * sin(p.a + t * 2)) * (1 + 0.14 * view.weight),
      p.code,
      v > 0.93 ? 2 : v > 0.56 ? 1 : 0,
    );
  }
  function build(view) {
    const u = 0.735 + 0.12 * sin(0.92 * t) + 0.19 * view.dx + 0.17 * view.weight;
    const a = sin(u),
      b = cos(u),
      pitch = 0.49 + 0.07 * sin(0.84 * t) + 0.12 * view.dy;
    const c = sin(pitch),
      d = cos(pitch),
      gap = 0.368 + 0.061 * view.weight + 0.009 * cos(t * 1.6);
    const order = tiles
      .map((tile) => ({ tile, depth: (tile.x * a + tile.z * b) * d - tile.y * c }))
      .sort((i, j) => i.depth - j.depth);
    for (const { tile: cell } of order) {
      const lift = cell.x === 1 && cell.y === -1 && cell.z === 1 ? view.weight * 0.063 : 0;
      for (let side = 0; side < 3; side++)
        for (const p of cell.faces[side]) {
          const x = cell.x * gap + p.xyz[0] * 0.316,
            z = cell.z * gap + p.xyz[2] * 0.316,
            y = cell.y * gap + p.xyz[1] * 0.316 - lift;
          const w = x * a + z * b,
            k = 1 + 0.04 * (w * d - y * c);
          const depth = w * d - y * c;
          const light = [0.73, 0.57, 0.42][side] + depth * 0.13;
          const wave = clamp(1 - abs(frac(t * 0.24 - y * 0.3 + x * 0.19) - 0.5) * 9);
          dot(
            view,
            p,
            (x * b - z * a) * k * 0.91,
            (y * d + w * c) * k * 0.91,
            (p.edge ? 0.74 : light * 0.77) + 0.19 * wave,
            p.edge ? 0.47 : wave * 0.74,
          );
        }
    }
  }
  function evolve(view) {
    const tilt = 0.28 + 0.08 * sin(0.82 * t) + view.dx * 0.13;
    const c = cos(tilt),
      s = sin(tilt);
    for (const p of spiral) {
      const u = frac(p.f + t * 0.043);
      const a = turn * (u * 2.6 - 0.15) + 0.31 * sin(0.52 * t);
      const v = cos(p.a),
        depth = sin(a);
      const r = 0.415 + 0.37 * u + 0.061 * v + view.weight * 0.052;
      const x = cos(a) * r;
      const y =
        (0.5 - u) * (1.59 + view.weight * 0.17) + depth * (0.136 + 0.064 * view.dy) + sin(p.a) * 0.083;
      const pulse = clamp(1 - abs(frac(t * 0.31) - u) * 8.5);
      const fade = min(1, u * 23, (1 - u) * 22);
      dot(
        view,
        p,
        x * c - y * s,
        x * s + y * c,
        (0.48 + 0.25 * p.j + 0.23 * depth + 0.22 * pulse) * fade,
        pulse + 0.23 * depth,
      );
    }
  }
  function partner(view) {
    const tilt = -0.408 + 0.075 * cos(0.87 * t) + 0.13 * view.dx;
    const c = cos(tilt),
      s = sin(tilt),
      spread = 0.48 - 0.07 * view.weight + 0.04 * sin(1.08 * t);
    for (let pass = 0; pass < 2; pass++)
      for (let i = 0; i < 2; i++) {
        const side = i ? 1 : -1;
        const angle = side * (0.76 + view.weight * 0.09) + 0.09 * sin(t * 0.74) + view.dy * 0.15;
        for (const p of chains[i]) {
          const a = turn * frac(p.f + t * 0.075 * side);
          const r = 0.656 + 0.114 * cos(p.a + t * 0.77);
          const x = side * spread + r * cos(a),
            v = r * sin(a),
            w = 0.114 * sin(p.a + t * 0.77);
          const y = v * cos(angle) - w * sin(angle);
          const z = v * sin(angle) + w * cos(angle);
          if ((z > 0 ? 1 : 0) !== pass) continue;
          const light = 0.5 + 0.5 * cos(a + t * 0.83 + side);
          const fade = z < 0 && abs(x) < 0.22 ? 0.35 : 1;
          dot(
            view,
            p,
            x * c - y * s,
            x * s + y * c,
            (0.49 + 0.25 * p.j + 0.33 * z + 0.12 * light) * fade,
            light * 0.66 + (i ? 0.28 : 0),
          );
        }
      }
  }
  const drawShape = [build, evolve, partner];
  function draw(view, i) {
    const { w, h, ctx } = view;
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    view.r = min(w * 0.34, h * 0.403);
    view.unit = max(0.73, min(1.2, view.r / 63));
    view.cx = w * 0.5 + view.dx * view.r * 0.052;
    view.cy = h * 0.524 + view.dy * view.r * 0.04 + view.r * 0.018 * sin(t * 1.6 + i * 2);
    for (const [u, v, k, f, a] of view.dust) {
      const x = frac(u + t * 0.009 * (k + 0.38)) * w;
      const y = h * (v + 0.057 * sin(t * 0.97 + a));
      const factor = clamp(1.12 - abs(x / w - 0.5) * 1.96) * clamp(1.5 - abs(y / h - 0.5) * 3);
      const alpha = (0.11 + 0.28 * k) * factor * (0.75 + 0.25 * sin(t + a));
      mark(
        view,
        x,
        y,
        (f > 0.74 ? 6.8 : 1.45) * view.unit,
        alpha,
        f > 0.74 ? floor(k * glyphs.length) : -1,
        k > 0.84 ? 1 : 0,
      );
    }
    drawShape[i](view);
    ctx.globalAlpha = 1;
  }
  function frameTick(now) {
    frame = 0;
    if (reduced.matches || document.hidden || !layers.some((layer) => layer.visible)) return;
    if (now - last >= 33) {
      t += min(0.08, (now - last) / 1000) * cfg.speed * 0.01;
      last = now;
      layers.forEach((v, i) => {
        if (!v.visible) return;
        v.dx += (v.tx - v.dx) * 0.135;
        v.dy += (v.ty - v.dy) * 0.135;
        v.weight += (v.goal - v.weight) * 0.135;
        draw(v, i);
      });
    }
    frame = life.request(frameTick);
  }
  function render() {
    const current = hover >= 0 ? hover : focus >= 0 ? focus : pinned;
    layers.forEach((v, i) => {
      v.goal = Number(i === current);
      cards[i].classList.toggle("ft-active", current === i);
      picks[i].setAttribute("aria-pressed", String(pinned === i));
      if (reduced.matches) v.weight = v.goal;
      draw(v, i);
    });
    if (!reduced.matches && !frame && !document.hidden && layers.some((v) => v.visible)) {
      last = performance.now();
      frame = life.request(frameTick);
    }
  }
  function resize() {
    const resolution = min(2, window.devicePixelRatio || 1);
    layers.forEach((v) => {
      v.w = v.el.clientWidth;
      v.h = v.el.clientHeight;
      v.el.width = Math.round(v.w * resolution);
      v.el.height = Math.round(v.h * resolution);
      v.ctx.setTransform(resolution, 0, 0, resolution, 0, 0);
    });
    render();
  }
  cards.forEach((card, i) => {
    const v = layers[i];
    life.on(card, "pointerenter", (e) => {
      if (e.pointerType === "mouse") {
        hover = i;
        render();
      }
    });
    life.on(card, "pointermove", (e) => {
      if (reduced.matches || e.pointerType !== "mouse") return;
      const b = card.getBoundingClientRect(),
        x = e.clientX - b.left,
        y = e.clientY - b.top;
      card.style.setProperty("--x", x + "px");
      card.style.setProperty("--y", y + "px");
      v.tx = (2 * x) / b.width - 1;
      v.ty = (2 * y) / b.height - 1;
    });
    life.on(card, "pointerleave", () => {
      v.tx = v.ty = 0;
      if (hover === i) {
        hover = -1;
        render();
      }
    });
    life.on(picks[i], "focus", () => {
      if (picks[i].matches(":focus-visible")) {
        focus = i;
        render();
      }
    });
    life.on(picks[i], "blur", () => {
      if (focus === i) {
        focus = -1;
        render();
      }
    });
    life.on(picks[i], "click", () => {
      pinned = pinned === i ? -1 : i;
      focus = hover = -1;
      render();
    });
  });
  life.on(root, "keydown", (e) => {
    if (e.key === "Escape") {
      pinned = focus = hover = -1;
      render();
    }
  });
  life.on(document, "visibilitychange", render);
  life.on(reduced, "change", render);
  palette();
  resize();
  const ro = life.resize(resize);
  const io = life.intersection((entries) => {
    for (const e of entries) layers.find((v) => v.el === e.target).visible = e.isIntersecting;
    render();
  });
  layers.forEach((v) => {
    ro.observe(v.el);
    io.observe(v.el);
  });
}
