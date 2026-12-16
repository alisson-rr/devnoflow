import { projects, services } from "../content";
import { homeGo } from "./navigate";
export default function initRodape(root, life, home) {
  const q = (s) => root.querySelector(s),
    dlg = q("dialog");
  const info = q(".ft-info"),
    close = q(".ft-close"),
    reduced = life.motion;
  let origin = null;
  function make(tag, text, parent = info) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    parent.append(el);
    return el;
  }
  function arrow(back = false) {
    const icon = q(".ft-goal svg").cloneNode(true);
    if (back) icon.style.transform = "rotate(180deg)";
    return icon;
  }
  function start(tag, title) {
    q(".ft-tag").textContent = tag;
    q("#ft-detail-title").textContent = title;
    info.replaceChildren();
  }
  function show() {
    if (!dlg.open) {
      dlg.showModal();
    }

    close.focus({ preventScroll: true });
  }
  function steps(items) {
    const list = make("div");
    list.className = "ft-steps";
    items.forEach(([title, copy], i) => {
      const row = make("div", null, list);
      make("i", "0" + (i + 1), row);
      const line = make("span", null, row);
      make("b", title, line);
      if (copy) line.append(" · " + copy);
    });
  }
  function contact() {
    const link = q(".ft-contact a").cloneNode(false);
    link.append("Vamos conversar no WhatsApp", arrow());
    info.append(link);
  }
  function project(i) {
    const data = projects[i];
    home.querySelectorAll("#dnf-projetos .pj-tab")[i].click();
    start(data.wish, data.name);
    make("strong", data.question, make("p"));
    make("p", data.copy);
    steps(data.steps);
    show();
  }
  function service(i) {
    const { title, description, example } = services[i];
    start("Serviços", title);
    make("p", description);
    steps([["Pedido #1048", example]]);
    contact();
    show();
  }
  function page(key) {
    const where = { projects: "projetos", method: "metodo", about: "sobre", faq: "faq" };
    homeGo(where[key]);
    origin = null;
  }
  life.on(q(".ft-grid"), "click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;
    origin = btn;
    const data = btn.dataset;
    if (data.project !== undefined) project(+data.project);
    else if (data.service !== undefined) service(+data.service);
    else page(data.page);
  });
  life.on(close, "click", () => dlg.close());
  life.on(dlg, "click", (e) => {
    if (e.target !== dlg) return;
    const r = dlg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dlg.close();
  });
  life.on(dlg, "close", () => {
    origin?.focus({ preventScroll: true });
    origin = null;
  });

  life.on(q(".ft-top"), "click", () => homeGo("opening"));
  const canvas = q("canvas"),
    pen = canvas.getContext("2d");
  const cfg = { accent: "#818aff", speed: 45, light: 100 };
  const { cos, sin, PI, abs, max, min, exp, floor } = Math;
  const sat = (x) => min(1, max(0, x)),
    fract = (x) => x - floor(x);
  const cup = document.createElement("canvas"),
    c = cup.getContext("2d");
  const glyphs = "01:+./<>{}=01*";
  let seed = 4106;
  const rand = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const flecks = Array.from({ length: 485 }, () => [
    rand(),
    rand(),
    rand(),
    rand(),
    glyphs[floor(rand() * glyphs.length)],
  ]);
  let time = 1.25,
    visible = true,
    handle = 0,
    last = 0,
    hover = 0,
    heat = 0,
    w = 0,
    h = 0,
    bloom = 1;
  function color(light, alpha = 1) {
    const base = parseInt(cfg.accent.slice(1), 16);
    const v = [(base >> 16) & 255, (base >> 8) & 255, base & 255].map((k) =>
      Math.round(light > 0 ? k + (255 - k) * light : k * (1 + light)),
    );
    return "rgba(" + v.join(",") + "," + sat(alpha) + ")";
  }
  function drawCup() {
    cup.width = 600;
    cup.height = 378;
    c.setTransform(3, 0, 0, 3, 300, -177);
    seed = 79123;
    const dot = (x, y, r, k, a) => {
      c.fillStyle = color(k, a);
      c.fillRect(x - r / 2, y - r / 2, r, r);
    };
    const ring = (x, y, rx, ry, start, end, n, weight, alpha, light) => {
      for (let i = 0; i < n; i++) {
        const a = start + ((end - start) * i) / n;
        dot(
          x + rx * cos(a),
          y + ry * sin(a),
          weight * (0.7 + rand() * 0.46),
          light + 0.19 * cos(a + 1.8),
          alpha * (0.4 + 0.6 * rand()),
        );
      }
    };
    for (let j = 0; j < 6; j++)
      ring(-3, 151 + j * 0.9, 83 - j * 2.1, 18, 0, PI, 116, 1.52, 0.83 - j * 0.093, 0.2);
    for (let j = 0; j < 10; j++)
      ring(
        -3,
        151,
        84 - j * 4.9,
        18 - j * 0.9,
        0,
        PI * 2,
        170 - j * 6,
        1.2,
        j === 0 ? 0.95 : 0.37,
        0.15,
      );
    for (let j = 0; j < 4; j++)
      ring(-3, 149 + j * 1.3, 34 - j, 7, 0, PI, 61, 1.9, 0.85 - j * 0.08, 0.25);
    for (let j = 0; j < 5; j++) {
      for (let i = 0; i < 45; i++) {
        const a = -2.26 + (4.07 * i) / 44;
        dot(
          48 + (27 - j * 2.2) * cos(a) + sin(a) * -5,
          114 + (21 - j * 1.9) * sin(a),
          1.5 + rand() * 0.5,
          0.15 - 0.27 * sin(a + j * 0.5),
          0.55 + rand() * 0.45,
        );
      }
    }
    const grad = c.createLinearGradient(-60, 0, 51, 0);
    [
      [0, "#17182d"],
      [0.16, color(-0.47)],
      [0.37, color(-0.81)],
      [0.68, "#101123"],
      [0.91, color(-0.7)],
      [1, color(-0.34)],
    ].forEach(([offset, fill]) => grad.addColorStop(offset, fill));
    c.beginPath();
    c.moveTo(-59, 85);
    c.bezierCurveTo(-58, 113, -51, 137, -31, 148);
    c.bezierCurveTo(-18, 158, 10, 158, 23, 148);
    c.bezierCurveTo(43, 137, 50, 113, 51, 85);
    c.closePath();
    c.fillStyle = grad;
    c.fill();
    for (let j = 0; j < 26; j++) {
      const v = j / 25,
        r = 55 - 26 * Math.pow(v, 3.1);
      const n = Math.round(r * 1.69);
      for (let i = 0; i < n; i++) {
        const a = ((i + rand() * 0.28) * PI) / (n - 1);
        const x = -4 + r * cos(a),
          y = 85 + 62 * v + sin(a) * r * 0.245;
        const d = cos(a),
          shine = exp(-((d + 0.66) ** 2) * 20);
        const strength = 0.18 + 0.38 * shine + 0.51 * abs(d) ** 5 + 0.24 * (1 - v) ** 3 + 0.14 * v;
        const k = 0.23 * shine + 0.13 * abs(d) + 0.24 * (rand() - 0.5);
        if (rand() > 0.68 && abs(d) < 0.86) {
          c.font = "500 3.75px monospace";
          c.fillStyle = color(k, strength * (0.52 + rand() * 0.59));
          c.fillText(glyphs[floor(rand() * glyphs.length)], x - 1, y + 1.3);
        } else dot(x, y, 0.78 + rand() * 0.87, k, strength * (0.45 + rand() * 0.61));
      }
    }
    for (let j = 0; j < 4; j++)
      ring(-4, 85 + j * 1.1, 55, 13.6, 0, PI, 100, 1.5, 0.98 - j * 0.14, 0.46 - j * 0.13);
    c.beginPath();
    c.ellipse(-4, 85, 54, 13.6, 0, 0, 2 * PI);
    c.fillStyle = "#0d0e20";
    c.fill();
    for (let j = 0; j < 6; j++)
      ring(
        -4,
        85 + j * 0.55,
        55 - j * 1.7,
        13.6 - j * 0.53,
        PI,
        2 * PI,
        95,
        1.55,
        1 - j * 0.12,
        0.64 - j * 0.12,
      );
    ring(-4, 87, 48, 10.3, PI * 0.91, PI * 2, 83, 1.15, 0.78, 0.3);
    ring(-4, 85, 54.5, 13.6, 0, PI, 108, 1.6, 0.92, 0.69);
    for (let i = 0; i < 108; i++) {
      const a = rand() * 2 * PI,
        l = rand();
      dot(-4 + 45 * l * cos(a), 88 + 8 * l * sin(a), 0.7 + rand() * 0.92, 0.2, rand() * 0.52);
    }
    c.strokeStyle = color(0.82);
    c.lineWidth = 2.2;
    c.lineJoin = "round";
    c.lineCap = "round";
    c.shadowBlur = 12;
    c.shadowColor = cfg.accent;
    c.beginPath();
    c.moveTo(-12, 118);
    c.lineTo(-19, 124);
    c.lineTo(-12, 130);
    c.moveTo(4, 118);
    c.lineTo(11, 124);
    c.lineTo(4, 130);
    c.moveTo(-1, 115);
    c.lineTo(-7, 133);
    c.stroke();
    c.shadowBlur = 0;
  }
  function paint() {
    if (!w || !h) return;
    const scale = canvas.height / 192,
      extent = canvas.width / scale;
    pen.setTransform(scale, 0, 0, scale, canvas.width / 2, 0);
    pen.clearRect(-extent / 2, 0, extent, 192);
    const t = time;
    pen.save();
    pen.scale(1.58, 1);
    const halo = pen.createRadialGradient(-3, 111, 8, -3, 111, 109);
    halo.addColorStop(0, color(-0.08, 0.2 * bloom));
    halo.addColorStop(0.5, color(-0.05, 0.074 * bloom));
    halo.addColorStop(1, color(0, 0));
    pen.fillStyle = halo;
    pen.fillRect(-extent / 2, 0, extent, 192);
    pen.restore();
    pen.fillStyle = cfg.accent;
    pen.font = "500 6.5px monospace";
    pen.textAlign = "center";
    for (const [f, u, b, k, glyph] of flecks) {
      const v = fract(f + t * (0.022 + 0.008 * u));
      const x = (v - 0.5) * extent;
      const y =
        116 +
        sin(v * 8 + 1.3 + t * 0.55 + u * 0.58) * 25 +
        (u - 0.5) * (29 + 33 * cos(9 * v + t * 0.65)) +
        (k - 0.5) * (b < 0.18 ? 112 : 14);
      const mask = sat((0.5 - abs(0.5 - v)) * 5) * sat((abs(x) - 43) / 65);
      pen.globalAlpha = sat(
        mask * (0.12 + 0.51 * b) * (0.73 + 0.26 * sin(5 * k + 2 * t + 14 * v)) * bloom,
      );
      if (b > 0.34) pen.fillText(glyph, x, y);
      else pen.fillRect(x, y, 1.5, 1.5);
    }
    pen.globalAlpha = 1;
    pen.drawImage(cup, -100, 59, 200, 126);
    pen.font = "500 5.2px monospace";
    for (let k = 0; k < 3; k++) {
      const high = [55, 83, 64][k];
      const x0 = [-23, -5, 14][k];
      pen.fillStyle = color(0.2 + k * 0.1);
      for (let i = 0; i < 89; i++) {
        const [, j, b, n, char] = flecks[i + 89 * k],
          s = fract(i / 89 + t * (0.33 + 0.017 * k));
        const x =
          x0 +
          (0.5 + s) * sin(s * 7.7 - 1.24 * t + k * 0.72) * 6.55 +
          sin(12 * s + t) * 1.75 +
          (j - 0.5) * (6 + 7 * s) +
          heat * s * 10;
        const y = 87 - s * high * (1 + 0.05 * heat);
        pen.globalAlpha = sat(
          (1 - s ** 1.5) * (0.31 + 0.69 * b) * sat(s * 9 + 0.09) * bloom * (1 + 0.25 * heat),
        );
        if (n > 0.76) pen.fillText(char, x, y);
        else pen.fillRect(x, y, 0.6 + 1.2 * b, 0.6 + 1.2 * b);
      }
    }
    pen.globalAlpha = 1;
  }
  function fit() {
    const box = canvas.getBoundingClientRect(),
      ratio = min(2.5, max(2, devicePixelRatio || 1));
    w = box.width;
    h = box.height;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    paint();
  }
  function tick(now) {
    if (reduced.matches || !visible) return;
    if (now - last >= 32) {
      const dt = min(0.055, (now - last) / 1000);
      last = now;
      heat += (hover - heat) * dt * 4.8;
      time += ((dt * cfg.speed) / 100) * (1 + 0.45 * heat);
      paint();
    }
    handle = life.request(tick);
  }
  function sync() {
    life.cancel(handle);
    if (!reduced.matches && visible) {
      last = performance.now();
      handle = life.request(tick);
    }
  }
  life.on(canvas, "pointerenter", () => {
    hover = 1;
  });
  life.on(canvas, "pointerleave", () => {
    hover = 0;
  });
  life.on(reduced, "change", sync);
  function style() {
    root.style.setProperty("--ft-brand", cfg.accent);
    bloom = cfg.light / 100;
    drawCup();
    fit();
  }
  style();
  sync();
  life.resize(fit).observe(canvas);
  life
    .intersection((entries) => {
      visible = entries[0].isIntersecting;
      sync();
    })
    .observe(canvas);
}
