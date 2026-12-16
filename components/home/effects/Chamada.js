export default function initChamada(root, life) {
  const q = (s) => root.querySelector(s);
  const scene = q(".cx-scene"),
    canvas = q("canvas"),
    ctx = canvas.getContext("2d"),
    cta = q(".cx-cta");
  const reduced = life.motion;
  const cfg = { accent: "#818aff", speed: 45, light: 100 };
  const { sin, cos, exp, abs, pow, PI, min, max, floor } = Math,
    clamp = (x) => min(1, max(0, x)),
    fract = (x) => x - floor(x);
  const lerp = (a, b, f) => a + (b - a) * f;
  const chars = "01.+:/<>•=×01235";
  let seed = 8043;
  const rand = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const glyph = () => chars[floor(rand() * chars.length)];
  const rows = Array.from({ length: 53 }, (_, i) => ({
    u: i / 26 - 1,
    offset: rand(),
    speed: 0.024 + 0.014 * rand(),
    energy: 0.62 + 0.38 * rand(),
    items: Array.from({ length: 148 }, () => ({
      g: glyph(),
      s: rand(),
      v: rand(),
      k: rand(),
      d: rand() > 0.81 ? rand() - 0.5 : 0,
    })),
  }));
  const stars = Array.from({ length: 248 }, () => ({
    x: rand(),
    y: rand(),
    t: rand() * 6.28,
    z: rand(),
    p: rand(),
    g: glyph(),
  }));
  const scatter = Array.from({ length: 154 }, (_, i) => ({
    side: i % 2 ? 1 : -1,
    travel: rand() - 0.43,
    up: 0.27 + 0.42 * rand(),
    delay: rand() * 0.44,
    z: rand(),
    v: rand() * 6.28,
    spin: 1.2 + rand() * 4,
    g: glyph(),
  }));
  let w = 0,
    h = 0,
    mobile = false,
    t = 0.58,
    visible = true,
    frame = 0,
    last = 0;
  let high = 0,
    hover = false,
    focus = false,
    pulse = 6,
    repeat = 0,
    scale = 1,
    brand = "129,138,255";
  const pointer = { x: -1000, y: -1000, target: 0, strength: 0 };
  let headingY = 0.35,
    bodyY = 0.6,
    noteY = 0.8;
  const tone = (a) => "rgba(" + brand + "," + clamp(a) + ")";
  function resize() {
    const box = scene.getBoundingClientRect();
    w = box.width;
    h = box.height;
    mobile = w <= 650;
    if (w <= 0 || h <= 0) return;
    headingY = (q("h2").getBoundingClientRect().bottom - box.top) / h;
    bodyY = (q(".cx-caption").getBoundingClientRect().bottom - box.top) / h;
    noteY = (q(".cx-note").getBoundingClientRect().bottom - box.top) / h;
    scale = mobile ? max(0.68, w / 592) : max(0.77, w / 1024);
    const d = min(2, max(1.5, devicePixelRatio || 1));
    const W = Math.round(w * d),
      H = Math.round(h * d);
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    ctx.setTransform(d, 0, 0, d, 0, 0);
    paint();
  }
  function quiet(x, y) {
    const k = abs(x - 0.5);
    const nearTitle = clamp((y - headingY + 0.01) / 0.095);
    const nearAction = clamp((y - bodyY) / 0.085);
    const pastCopy = clamp((y - noteY - 0.005) * 16);
    const gap = mobile ? 0.428 : lerp(lerp(0.384, 0.289, nearTitle), max(0.186, 141 / w), nearAction);
    return 0.035 + 0.965 * max(pastCopy, clamp((k - gap) * (mobile ? 15 : 9)));
  }
  function halo(x, y, rx, ry, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    grad.addColorStop(0, tone(opacity));
    grad.addColorStop(0.57, tone(opacity * 0.38));
    grad.addColorStop(1, tone(0));
    ctx.fillStyle = grad;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  function glint(x, y, r, a) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = clamp(a);
    ctx.fillStyle = "#dbdfff";
    ctx.beginPath();
    ctx.moveTo(0, -r);
    for (let i = 0; i < 4; i++) {
      ctx.quadraticCurveTo(0, 0, r * 0.8, 0);
      ctx.rotate(PI * 0.5);
    }
    ctx.fill();
    ctx.restore();
  }
  function current() {
    const n = mobile ? 82 : 148,
      count = mobile ? 37 : 53;
    const phase = t * 0.54,
      unit = (mobile ? 0.53 : 1) * h;
    const mid = (1 + noteY) * 0.5;
    for (let row = 0; row < count; row++) {
      const band = rows[mobile ? Math.round((row * 52) / (count - 1)) : row];
      const u = band.u;
      const depth = 0.56 + 0.44 * cos(u * 1.49);
      for (let j = 0; j < n; j++) {
        const item = band.items[j],
          v = (j + band.offset) / n;
        const x = fract(v + t * band.speed) * 1.03 - 0.015;
        if (x < -0.01 || x > 1.01) continue;
        const a = abs(x - 0.5) * 2;
        const twist = sin(12.8 * x - 0.75 + 0.45 * sin(phase)),
          strand = sin(12 * x + 2 * u - 0.78 * phase);
        const trough = exp(-pow((a - 0.46) * 5.8, 2));
        const lift = (mobile ? 0.6 : 0.61) * pow(a, 2.37);
        let y =
          mid * h +
          unit *
            (-lift +
              0.032 * sin(15.2 * x - 0.59 * phase) +
              0.038 * strand +
              0.015 * cos(24 * x + phase + 3 * u));
        y += unit * (0.043 + 0.098 * a) * u * twist + unit * (0.015 + 0.047 * trough) * u * u;
        if (row % 2 === 1)
          y += unit * (0.022 + a * 0.101) * (0.55 + cos(16 * x + phase + u * 0.57) * 0.77);
        if (item.d) y += item.d * 0.59 * unit;
        const wave = pulse < 1.5 ? exp(-pow((a - pulse * 1.09) * 6.7, 2)) : 0;
        y -= unit * (0.033 * wave + 0.018 * high) * a;
        let px = x * w;
        const py = y / h;
        if (py < 0 || py > 1.018) continue;
        const safe = quiet(x, py);
        if (safe < 0.065 && item.k < 0.7) continue;
        if (pointer.strength > 0.003) {
          const dx = px - pointer.x,
            dy = y - pointer.y;
          const damp = pointer.strength * exp(-(dx * dx + dy * dy) / (w * w * 0.015));
          px += dx * damp * 0.16;
          y += dy * damp * 0.28;
        }
        const light = 0.49 + 0.51 * cos(5.2 * u + 14 * x - 1.48 * t);
        const crest = 0.5 + 0.5 * cos(23 * x + u * 2.6 + t);
        const peak = 0.24 + 0.47 * light + 0.25 * crest + 0.53 * wave + 0.13 * high;
        const alpha =
          cfg.light *
          0.01 *
          safe *
          peak *
          depth *
          band.energy *
          (item.d ? 0.34 : 1) *
          (0.82 + item.v * 0.32);
        if (alpha < 0.021) continue;
        ctx.globalAlpha = clamp(alpha);
        ctx.fillStyle =
          item.v > 0.949 || (wave > 0.7 && item.v > 0.6)
            ? "#f0efff"
            : item.v > 0.72
              ? "#b8bfff"
              : cfg.accent;
        if (item.s < 0.49 || item.d) {
          const side = (item.s < 0.12 ? 2.38 : 1.42) * scale;
          ctx.fillRect(px, y, side, side);
        } else ctx.fillText(item.g, px, y);
      }
    }
    ctx.globalAlpha = 1;
  }
  function celebration() {
    if (pulse < 0.43 || pulse > 3.5) return;
    const amount = mobile ? 68 : scatter.length;
    for (let j = 0; j < amount; j++) {
      const p = scatter[j],
        age = (pulse - 0.43 - p.delay) * 0.9;
      if (age <= 0 || age >= 2) continue;
      const run = 1 - exp(-age * 1.7);
      const x = 0.5 + p.side * (0.362 + 0.305 * p.travel * run + 0.034 * sin(age * 3 + p.v));
      const y =
        (mobile ? 0.925 : 0.65) -
        (mobile ? 0.87 : 1) * p.up * (1 - (age - 1) * (age - 1)) +
        0.046 * cos(p.v);
      if (y < 0 || y > 1 || x < 0 || x > 1) continue;
      const clearTop = clamp(((mobile ? 0.14 : 0.184) - y) * 19) * clamp((abs(x - 0.5) - 0.16) * 9);
      const fade = clamp(age * 6) * clamp((2 - age) * 1.25) * max(quiet(x, y), clearTop);
      if (fade < 0.06) continue;
      const px = x * w,
        py = y * h,
        angle = p.spin * age + p.v;
      if (p.z > 0.9) {
        glint(px, py, scale * (5 + 2 * cos(angle)), fade);
        continue;
      }
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(angle * p.side);
      ctx.fillStyle = p.z > 0.69 ? "#dce0ff" : p.z > 0.3 ? cfg.accent : "#a6acff";
      ctx.globalAlpha = fade * (0.56 + 0.42 * p.z);
      if (p.z < 0.38) ctx.fillRect(-scale, -scale * 2, scale * 2.15, scale * (3 + 3 * abs(sin(angle))));
      else ctx.fillText(p.g, 0, 0);
      ctx.restore();
    }
  }
  function paint() {
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    ctx.font = "500 " + max(6.65, (mobile ? 8.35 : 9.1) * scale) + "px Consolas,monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const sideY = mobile ? 0.84 : 0.59;
    halo(0.035 * w, h * sideY, 0.245 * w, 0.42 * h, ((0.09 + 0.06 * high) * cfg.light) / 100);
    halo(0.965 * w, h * (sideY - 0.04), 0.247 * w, 0.43 * h, ((0.099 + 0.062 * high) * cfg.light) / 100);
    for (const star of stars) {
      const u = fract(star.y - t * (0.006 + 0.008 * star.z)),
        x = star.x + 0.012 * sin(t + star.t);
      const fade = quiet(x, u) * clamp(u * 18) * clamp((1 - u) * 13);
      if (fade < 0.04) continue;
      const sparkle = pow(0.5 + 0.5 * cos(t * 2.23 + star.t), 4);
      const light = fade * (0.09 + star.z * 0.25 + sparkle * 0.48);
      if (star.p > 0.96) glint(w * x, u * h, scale * (2 + 4 * sparkle), light);
      else {
        ctx.globalAlpha = light;
        ctx.fillStyle = star.p > 0.78 ? "#b4baff" : cfg.accent;
        if (star.p > 0.6) ctx.fillText(star.g, x * w, u * h);
        else ctx.fillRect(x * w, u * h, 1.8 * scale, 1.8 * scale);
        ctx.globalAlpha = 1;
      }
    }
    current();
    celebration();
  }
  function tick(now) {
    if (last && now - last < 32) {
      frame = life.request(tick);
      return;
    }
    const dt = last ? min(0.08, (now - last) / 1000) : 0;
    last = now;
    t += (dt * cfg.speed) / 100;
    const active = hover || focus;
    high += ((active ? 1 : 0) - high) * 0.15;
    pointer.strength += (pointer.target - pointer.strength) * 0.14;
    pulse += dt;
    repeat += dt;
    if (!active && repeat > 9.6) {
      repeat = 0;
      pulse = 0;
    }
    paint();
    frame = life.request(tick);
  }
  function schedule() {
    life.cancel(frame);
    last = 0;
    if (!reduced.matches && visible && !document.hidden) frame = life.request(tick);
  }
  function respond() {
    if (!reduced.matches && pulse > 0.97) {
      pulse = 0;
      repeat = 0;
    }
  }
  life.on(cta, "pointerenter", () => {
    hover = true;
    respond();
  });
  life.on(cta, "pointerleave", () => {
    hover = false;
  });
  life.on(cta, "focus", () => {
    focus = true;
    respond();
  });
  life.on(cta, "blur", () => {
    focus = false;
  });
  life.on(scene, "pointermove", (e) => {
    if (reduced.matches || e.pointerType !== "mouse") return;
    const b = scene.getBoundingClientRect();
    pointer.x = e.clientX - b.left;
    pointer.y = e.clientY - b.top;
    pointer.target = 1;
  });
  life.on(scene, "pointerleave", () => {
    pointer.target = 0;
  });
  life.on(reduced, "change", schedule);
  life.on(document, "visibilitychange", schedule);
  life
    .intersection(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    })
    .observe(scene);
  life.resize(resize).observe(scene);
  resize();
  schedule();
}
