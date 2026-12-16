export default function initConteudos(root, life) {
  const q = (s) => root.querySelector(s);
  const canvas = q(".ct-paper"),
    context = canvas.getContext("2d"),
    flip = q(".ct-flip");
  const reduced = life.motion,
    cfg = { speed: 45, accent: "#818aff", light: 100 };
  const { sin, cos, PI, max, min, pow, abs } = Math,
    clamp = (n) => max(0, min(n, 1));
  let width = 0,
    height = 0,
    scale = 1,
    raf = 0,
    prev = 0,
    phase = 0.42,
    turn = 0.19,
    idle = 0,
    visible = true,
    manual = false;
  let yaw = 0.16,
    targetYaw = 0.16,
    tilt = 0.55,
    targetTilt = 0.55,
    tone = "129,138,255";
  const color = (a) => "rgba(" + tone + "," + clamp(a) + ")";
  const soft = (a) => "rgba(215,222,255," + clamp((a * cfg.light) / 100) + ")";
  let seed = 1822;
  const rand = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const symbols = "0011:<10/>+100=0-1101";
  const dots = Array.from({ length: 205 }, () => [
    rand() * 2 - 1,
    rand(),
    rand(),
    rand() * 6.28,
    symbols[Math.floor(rand() * symbols.length)],
  ]);
  const rows = Array.from({ length: 3 }, () =>
    Array.from({ length: 15 }, (_, n) => {
      const count =
        n === 0 ? 12 : n % 5 === 4 ? 11 + Math.floor(rand() * 7) : 21 + Math.floor(rand() * 3);
      return Array.from({ length: count }, () => [
        rand() > 0.12 ? symbols[Math.floor(rand() * symbols.length)] : " ",
        0.49 + rand() * 0.48,
      ]);
    }),
  );
  function project(x, y, z) {
    const cross = x * cos(yaw) + z * sin(yaw),
      depth = z * cos(yaw) - x * sin(yaw),
      f = 840 / (840 - depth);
    return [cross * f, (depth * tilt - y * 0.87) * f];
  }
  function point(u, v, side, lift, leaf) {
    const distance = 157 * u,
      theta = leaf * PI;
    const flex = sin(theta),
      curl = theta - flex * (0.4 * (u - 0.31) + v * 0.125);
    const x = side * distance * cos(curl);
    const y =
      lift * 13 +
      distance * sin(curl) +
      (11 + lift * 16) * sin(u * PI * 0.93) * (1 - 0.72 * flex) +
      u * (lift * 25 - 3) +
      u * u * v * 2.8;
    const z = v * 100 + flex * 12 * sin(u * PI);
    return project(x, y, z);
  }
  function trace(points, stroke, w, fill) {
    const c = context;
    c.beginPath();
    points.forEach(([x, y], i) => {
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    });
    if (fill) {
      c.closePath();
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.lineWidth = w;
      c.strokeStyle = stroke;
      c.stroke();
    }
  }
  function page(side, lift, leaf, face) {
    const c = context,
      P = (u, v) => point(u, v, side, lift, leaf);
    const back = [],
      front = [];
    for (let k = 0; k <= 32; k++) {
      back.push(P(k / 32, -1));
      front.push(P(1 - k / 32, 1));
    }
    const mid = P(0.05, 0.2),
      edge = P(1, 0.2),
      active = leaf > 0 && leaf < 1;
    const g = c.createLinearGradient(mid[0], mid[1], edge[0] + 0.1, edge[1]);
    const strength = active ? 0.45 : 0.26;
    g.addColorStop(0, "#111327");
    g.addColorStop(0.43, active ? "#303669" : "#242948");
    g.addColorStop(1, "#15182c");
    trace(
      [...back, ...front],
      face ? soft(active ? 0.87 : 0.58) : color(0.62),
      face ? 1.55 : 1,
      face ? g : "#14172c",
    );
    if (!face) return;
    trace(front, soft(0.82), 1.6);
    trace([P(0.99, -1), P(0.99, 1)], color(0.9), 1.1);
    trace([P(0.073, -0.98), P(0.073, 0.98)], color(0.5), 0.95);
    const base = rows[active ? 2 : side < 0 ? 0 : 1];
    const narrow = abs(cos(leaf * PI));
    c.save();
    c.textBaseline = "middle";
    c.textAlign = "center";
    for (let row = 0; row < base.length; row++) {
      const v = -0.82 + row * 0.115;
      const chars = base[row];
      const points = [];
      for (let k = 0; k <= 12; k++)
        points.push(
          P(
            side > 0 ? 0.14 + (chars.length * 0.033 * k) / 12 : 0.91 - (chars.length * 0.033 * k) / 12,
            v,
          ),
        );
      trace(points, soft(row === 0 ? 0.53 : strength * 0.52), row === 0 ? 2.25 : 0.98);
      for (let col = 0; col < chars.length; col++) {
        const [ch, a] = chars[col];
        if (ch === " ") continue;
        const u = side > 0 ? 0.14 + col * 0.033 : 0.91 - col * 0.033;
        const [x, y] = P(u, v),
          [x1, y1] = P(u + side * 0.012, v);
        const light = pow(0.5 + 0.5 * cos(row * 0.49 + u * 4 - phase * 2.46), 3);
        c.save();
        c.translate(x, y);
        c.rotate(Math.atan2(y1 - y, x1 - x));
        c.scale(0.7 + 0.3 * narrow, 0.75 + 0.13 * (v + 1));
        c.font = "600 7.2px Consolas,monospace";
        c.fillStyle = soft(a * (0.58 + light * 0.68));
        c.fillText(ch, 0, 0);
        c.restore();
      }
    }
    c.restore();
  }
  function render() {
    if (!scale || !width || !height) return;
    const c = context;
    c.clearRect(0, 0, width, height);
    c.save();
    c.translate(width * 0.482, height * 0.641 + scale * 2.8 * sin(phase * 1.73));
    c.scale(scale, scale);
    c.lineCap = "round";
    c.lineJoin = "round";
    c.font = "500 8px Consolas,monospace";
    for (const [x, y, s, v, ch] of dots) {
      const a = (y + phase * (0.068 + s * 0.036)) % 1;
      const sy = 52 - a * 254 + 28 * cos(x * 4.3),
        sx = x * (173 + a * 33) + 11 * sin(v + a * 5);
      c.fillStyle = color((0.15 + 0.6 * s) * sin(a * PI) * (0.56 + 0.44 * cos(phase * 1.87 + v)));
      if (s > 0.39) c.fillText(ch, sx, sy);
      else c.fillRect(sx, sy, 1.9, 1.9);
    }
    for (const side of [-1, 1]) {
      const cover = [];
      for (let k = 0; k <= 25; k++)
        cover.push(project(side * k * 6.61, 7 * sin((k * PI) / 25) - 6, -106));
      for (let k = 25; k >= 0; k--)
        cover.push(project(side * k * 6.61, 7 * sin((k * PI) / 25) - 6, 106));
      trace(cover, color(0.88), 2.1, "#13172e");
      for (let k = 0; k < 6; k++) page(side, k / 6, 0, false);
      page(side, 1, 0, true);
    }
    const p = turn * turn * (3 - 2 * turn);
    if (p > 0.002 && p < 0.998) page(1, 1.015, p, true);
    c.restore();
  }
  function resize() {
    const rect = canvas.getBoundingClientRect(),
      dpr = min(2.4, max(1.65, devicePixelRatio || 1));
    const widthOfBlock = root.clientWidth;
    width = rect.width;
    height = rect.height;
    scale = min(width / (widthOfBlock > 675 && widthOfBlock <= 877 ? 514 : 472), height / 370);
    const w = Math.ceil(width * dpr),
      h = Math.ceil(height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    render();
  }
  function loop(now) {
    if (prev && now - prev < 32) {
      raf = life.request(loop);
      return;
    }
    const dt = prev ? min(0.08, (now - prev) / 1000) : 0;
    prev = now;
    const step = dt * cfg.speed * 0.01;
    if (!reduced.matches) phase += step;
    yaw += (targetYaw - yaw) * 0.12;
    tilt += (targetTilt - tilt) * 0.12;
    if (turn < 1) {
      turn = min(1, turn + (manual ? dt * 0.92 : step * 0.78));
      if (turn === 1) {
        manual = false;
        idle = 0;
      }
    } else if (!reduced.matches) {
      idle += step;
      if (idle > 1.62) {
        turn = 0;
        idle = 0;
      }
    }
    render();
    if (!reduced.matches || manual) raf = life.request(loop);
  }
  function schedule() {
    life.cancel(raf);
    prev = 0;
    if (visible && !document.hidden && (!reduced.matches || manual)) raf = life.request(loop);
  }
  flip.onclick = () => {
    if (!manual) {
      if (turn >= 0.83) turn = 0;
      manual = true;
      schedule();
    }
  };
  flip.onpointermove = (e) => {
    if (reduced.matches || e.pointerType !== "mouse") return;
    const r = canvas.getBoundingClientRect();
    targetYaw = 0.16 + ((e.clientX - r.left) / width - 0.5) * 0.42;
    targetTilt = 0.55 + ((e.clientY - r.top) / height - 0.5) * 0.15;
  };
  flip.onpointerleave = () => {
    targetYaw = 0.16;
    targetTilt = 0.55;
  };
  root.querySelectorAll(".ct-link").forEach((link) => {
    let frame = 0,
      point;
    link.onpointermove = (e) => {
      if (reduced.matches || e.pointerType !== "mouse") return;
      point = e;
      if (frame) return;
      frame = life.request(() => {
        const r = link.getBoundingClientRect();
        link.style.setProperty("--ct-x", point.clientX - r.left + "px");
        link.style.setProperty("--ct-y", point.clientY - r.top + "px");
        frame = 0;
      });
    };
  });
  life.on(reduced, "change", () => {
    manual = false;
    schedule();
  });
  life.on(document, "visibilitychange", schedule);
  life.resize(resize).observe(canvas);
  life
    .intersection(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    })
    .observe(canvas);
  resize();
  schedule();
}
