import { services } from "../content";
export default function initServicos(root, life) {
  const q = (s) => root.querySelector(s);
  const options = Array.from(root.querySelectorAll(".ds-option"));
  const popup = q(".ds-example"),
    dismiss = q(".ds-dismiss");
  const canvas = q("canvas"),
    ctx = canvas.getContext("2d");
  const reduced = life.motion;
  const config = { accent: "#818aff", light: 92, space: 100, halo: 15 };

  let w = 0,
    h = 0,
    pixel = 1,
    time = 0,
    last = 0,
    raf = 0,
    inView = false;
  let hover = -1,
    keyboard = -1,
    shown = -1,
    selected = -1;
  const tracker = { x: 0, y: 0, tx: 0, ty: 0 };
  const emphasis = [0, 0, 0, 0, 0, 0];
  const { min, max, sin, cos, PI, abs } = Math;
  const limit = (v) => min(1, max(0, v));
  let seed = 8214;
  function rand() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const glyphs = "0011+:.<>/×230";
  const dots = emphasis.map(() => {
    const a = [];
    for (let i = 0; i <= 22; i++)
      for (let j = 0; j <= 22; j++) {
        const edge = i === 0 || i === 22 || j === 0 || j === 22;
        if (!edge && rand() < 0.17) continue;
        a.push({
          x: i / 11 - 1,
          z: j / 11 - 1,
          edge,
          g: rand() > 0.54 ? glyphs[Math.floor(rand() * glyphs.length)] : "",
          q: rand(),
          a: rand() * 6.28,
        });
      }
    for (let n = 0; n < 50; n++) {
      const u = n % 2 === 0 ? -1 : 1,
        d = rand() * 2 - 1;
      a.push({
        x: n % 4 < 2 ? u : d,
        z: n % 4 < 2 ? d : u,
        edge: true,
        g: "",
        q: 0.9,
        a: rand() * 6.28,
      });
    }
    return a;
  });
  const dust = Array.from({ length: 340 }, () => [
    rand(),
    rand(),
    rand(),
    rand(),
    glyphs[Math.floor(rand() * glyphs.length)],
  ]);
  function draw() {
    if (w < 1 || h < 1) return;
    ctx.clearRect(0, 0, w, h);
    const t = time;
    const unit = min(w * 0.302, h * 0.37);
    const cx = w * 0.495,
      cy = h * 0.509;
    const yaw = 0.774 + sin(t * 0.32) * 0.105 + tracker.x * 0.14;
    const sy = sin(yaw),
      co = cos(yaw),
      slope = 0.411 + 0.024 * sin(t * 0.48) + tracker.y * 0.04;
    const s = max(0.63, unit / 128),
      amp = config.light / 100;
    const shift = (unit * (0.202 + sin(t * 0.8) * 0.011) * config.space) / 100;
    const toPoint = (x, z, base) => {
      const depth = (x * sy + z * co) * 0.7071,
        scale = 1 + 0.05 * depth;
      return [
        cx + unit * (x * co - z * sy) * 0.7071 * scale,
        cy + (base + depth * unit * slope) * scale,
        depth,
      ];
    };
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "500 " + max(6.6, 8.3 * s) + "px Consolas,monospace";
    for (const [a, b, d, f, g] of dust) {
      const x = (a - 0.5) * 3.45,
        y = (((b + 0.026 * t * (0.38 + d)) % 1) - 0.5) * 2.62;
      const alpha =
        limit((abs(x) + abs(y) * 0.64 - 0.54) * 2) *
        limit(2.5 - abs(x) * 1.55) *
        limit(2.8 - abs(y) * 2.3);
      ctx.globalAlpha = limit((0.06 + 0.35 * f) * alpha * amp * (0.73 + 0.27 * sin(t * 1.5 + f * 16)));
      ctx.fillStyle = f > 0.87 ? "#c3c8ff" : config.accent;
      const px = cx + unit * (x + 0.042 * sin(t + y * 5)),
        py = cy + unit * y;
      if (d > 0.59) ctx.fillText(g, px, py);
      else ctx.fillRect(px, py, 1.6 * s, 1.6 * s);
    }
    let picked = 0;
    for (const x of emphasis) picked = max(picked, x);
    for (let i = 5; i >= 0; i--) {
      const lit = emphasis[i],
        muted = 1 - 0.62 * (picked - lit);
      let base = shift * (i - 2.5) + sin(0.92 * t + i * 0.69) * unit * 0.016;
      for (let j = 0; j < 6; j++) base += Math.sign(i - j) * emphasis[j] * unit * 0.087;
      const corners = [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].map(([x, z]) => toPoint(x, z, base));
      const trace = () => {
        ctx.beginPath();
        ctx.moveTo(corners[0][0], corners[0][1]);
        for (let j = 1; j < 4; j++) ctx.lineTo(corners[j][0], corners[j][1]);
        ctx.closePath();
      };
      trace();
      ctx.globalAlpha = 0.79;
      ctx.fillStyle = "#0e1020";
      ctx.fill();
      ctx.fillStyle = config.accent;
      ctx.globalAlpha = 0.047 + lit * 0.18;
      ctx.fill();
      ctx.strokeStyle = config.accent;
      ctx.lineWidth = s * 0.84;
      ctx.globalAlpha = limit((0.34 + 0.5 * lit) * amp * muted);
      ctx.stroke();
      const strip = ctx.createLinearGradient(cx - unit, 0, cx + unit, 0);
      strip.addColorStop(0, config.accent);
      strip.addColorStop(0.5, "#c6cdff");
      strip.addColorStop(1, config.accent);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(corners[1][0], corners[1][1]);
      ctx.lineTo(corners[2][0], corners[2][1]);
      ctx.lineTo(corners[3][0], corners[3][1]);
      ctx.strokeStyle = strip;
      ctx.lineWidth = 1.25 * s;
      ctx.globalAlpha = limit((0.49 + 0.5 * lit) * amp * muted);
      ctx.shadowColor = config.accent;
      ctx.shadowBlur = pixel * (5 + lit * 6);
      ctx.stroke();
      ctx.shadowBlur = 0;
      for (const el of dots[i]) {
        const [x, y, d] = toPoint(el.x, el.z, base);
        const pattern = 0.5 + 0.5 * sin(el.x * 4 + el.z * 6 - i * 0.5 - t * 1.65);
        const light = el.edge ? 0.53 + 0.39 * el.q : 0.15 + 0.3 * el.q + 0.16 * pattern;
        ctx.globalAlpha = limit(
          (light + 0.36 * lit) * muted * amp * (0.86 + 0.14 * sin(t + el.a)) * (0.87 + 0.21 * d),
        );
        ctx.fillStyle = el.q > 0.89 ? "#e3e6ff" : el.q > 0.66 ? "#bfc6ff" : config.accent;
        if (el.g) ctx.fillText(el.g, x, y);
        else {
          const a = (el.edge ? 1.87 : 1.19) * s;
          ctx.fillRect(x - a * 0.5, y - a * 0.5, a, a);
        }
      }
      const flow = ((t * 0.145 + i * 0.156) % 1) * 2;
      const u = flow <= 1 ? flow : 2 - flow;
      const pt = flow <= 1 ? toPoint(1, -1 + 2 * u, base) : toPoint(-1 + 2 * u, 1, base);
      ctx.globalAlpha = limit((0.65 + 0.35 * lit) * muted);
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], (1.6 + 0.9 * lit) * s, 0, 2 * PI);
      ctx.fillStyle = "#f3f4ff";
      ctx.shadowColor = config.accent;
      ctx.shadowBlur = 6 * pixel;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;
  }
  function tick(now) {
    raf = 0;
    if (!inView || reduced.matches || popup.open) return;
    if (now - last >= 33) {
      time += min(0.07, (now - last) / 1000);
      last = now;
      tracker.x += (tracker.tx - tracker.x) * 0.13;
      tracker.y += (tracker.ty - tracker.y) * 0.13;
      for (let i = 0; i < 6; i++) emphasis[i] += (Number(i === selected) - emphasis[i]) * 0.18;
      draw();
    }
    raf = life.request(tick);
  }
  function sync() {
    draw();
    if (!raf && inView && !reduced.matches && !popup.open) {
      last = performance.now();
      raf = life.request(tick);
    }
  }
  function light() {
    selected = shown >= 0 ? shown : hover >= 0 ? hover : keyboard;
    options.forEach((card, i) => card.classList.toggle("ds-lit", i === selected));
    if (reduced.matches || popup.open) {
      for (let i = 0; i < 6; i++) emphasis[i] = Number(selected === i);
      draw();
    }
  }
  function example(i) {
    shown = i;
    q("#ds-example-title").textContent = options[i].querySelector(".ds-name").textContent;
    q("#ds-example-copy").textContent = services[i].example;
    popup.showModal();
    light();
  }
  options.forEach((el, i) => {
    life.on(el, "pointerenter", (e) => {
      if (e.pointerType === "mouse") {
        hover = i;
        light();
      }
    });
    life.on(el, "pointermove", (e) => {
      if (e.pointerType !== "mouse" || reduced.matches) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--ds-x", e.clientX - rect.left + "px");
      el.style.setProperty("--ds-y", e.clientY - rect.top + "px");
    });
    life.on(el, "pointerleave", () => {
      if (i === hover) {
        hover = -1;
        light();
      }
    });
    life.on(el, "focus", () => {
      if (el.matches(":focus-visible")) {
        keyboard = i;
        light();
      }
    });
    life.on(el, "blur", () => {
      if (keyboard === i) {
        keyboard = -1;
        light();
      }
    });
    life.on(el, "click", () => example(i));
  });
  life.on(popup, "close", () => {
    shown = -1;
    light();
    sync();
  });
  life.on(dismiss, "click", () => popup.close());
  life.on(popup, "click", (e) => {
    const r = popup.getBoundingClientRect();
    if (
      e.target === popup &&
      (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    )
      popup.close();
  });
  const figure = q(".ds-figure");
  life.on(figure, "pointermove", (e) => {
    if (e.pointerType !== "mouse" || reduced.matches) return;
    const r = figure.getBoundingClientRect();
    tracker.tx = (2 * (e.clientX - r.left)) / w - 1;
    tracker.ty = (2 * (e.clientY - r.top)) / h - 1;
  });
  life.on(figure, "pointerleave", () => {
    tracker.tx = tracker.ty = 0;
  });
  function resize() {
    pixel = min(2, window.devicePixelRatio || 1);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * pixel);
    canvas.height = Math.round(h * pixel);
    ctx.setTransform(pixel, 0, 0, pixel, 0, 0);
    draw();
  }
  life.on(reduced, "change", sync);
  resize();
  sync();
  const observer = life.resize(resize);
  observer.observe(canvas);
  observer.observe(root);
  life
    .intersection((entries) => {
      inView = entries[0].isIntersecting;
      sync();
    })
    .observe(figure);
}
