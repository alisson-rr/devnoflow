export default function initSobre(root, life) {
  const q = (s) => root.querySelector(s);
  const notes = [
    [q(".ar-person").textContent, q(".ar-note").textContent],
    [
      "Alex Sander Meneses Santos",
      "Destaca como Alisson transforma regras de negócio em automações no n8n, levando em conta o contexto da operação.",
    ],
    [
      "Charles Muzykant Pereira",
      "Descreve a experiência de trabalhar com Alisson em projetos complexos e destaca seu conhecimento de programação.",
    ],
    [
      "Everton Oliveira",
      "Destaca o trabalho de frontend, o conhecimento em LLMs e a atenção à qualidade e a melhorias.",
    ],
  ];
  const cfg = { accent: "#818aff", speed: 45, light: 100 },
    reduced = life.motion;
  const touch = q(".ar-touch"),
    canvas = q(".ar-prints"),
    ctx = canvas.getContext("2d");
  const letters = Array.from(q(".ar-writing").querySelectorAll("path")).map((p) => ({
    p,
    len: p.getTotalLength(),
  }));
  let selected = 0,
    visible = true,
    raf = 0,
    prev = 0,
    phase = 0.22,
    ink = 1,
    pulse = 3,
    hot = 0,
    hx = 0,
    hy = 0,
    px = 0,
    py = 0,
    tracking = false;
  const { PI, sin, cos, min, max, hypot, abs, sqrt, exp } = Math,
    clamp = (t) => min(1, max(0, t));
  function showNote(next, dir = 0) {
    selected = (next + notes.length) % notes.length;
    q(".ar-person").textContent = notes[selected][0];
    q(".ar-note").textContent = notes[selected][1];
    q(".ar-count b").textContent = String(selected + 1).padStart(2, "0");
    if (dir && !reduced.matches) {
      const panel = q(".ar-ref");
      panel.getAnimations().forEach((a) => a.cancel());
      panel.animate(
        [
          { opacity: 0.1, transform: "translateX(" + dir * 12 + "px)" },
          { opacity: 1, transform: "translateX(0)" },
        ],
        { duration: 320, easing: "cubic-bezier(.2,.7,.2,1)" },
      );
    }
  }
  q(".ar-back").onclick = () => showNote(selected - 1, -1);
  q(".ar-next").onclick = () => showNote(selected + 1, 1);
  life.on(q(".ar-refs"), "keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const dir = e.key === "ArrowRight" ? 1 : -1;
      showNote(selected + dir, dir);
    }
  });
  let swipe;
  life.on(
    q(".ar-ref"),
    "touchstart",
    (e) => {
      swipe = e.touches[0];
    },
    { passive: true },
  );
  life.on(
    q(".ar-ref"),
    "touchend",
    (e) => {
      if (!swipe) return;
      const end = e.changedTouches[0],
        dx = end.clientX - swipe.clientX,
        dy = end.clientY - swipe.clientY;
      if (abs(dx) > 40 && abs(dx) > abs(dy) * 1.5) {
        const dir = dx < 0 ? 1 : -1;
        showNote(selected + dir, dir);
      }
      swipe = null;
    },
    { passive: true },
  );

  // A procedural loop pattern, built from curved rows of tiny characters.
  const art = document.createElement("canvas"),
    mask = art.getContext("2d"),
    particles = [];
  const side = 560,
    quality = 2.5;
  art.width = art.height = side * quality;
  mask.setTransform(quality, 0, 0, quality, art.width / 2, art.height / 2);
  mask.fillStyle = mask.strokeStyle = "white";
  mask.lineCap = "round";
  mask.lineJoin = "round";
  mask.textAlign = "center";
  mask.textBaseline = "middle";
  let seed = 2135;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const chars = "10010110+1=01:1/0+01<01>10";
  function warp(x, y) {
    const u =
      x +
      8.4 * sin(0.024 * y + 0.8) +
      5.6 * sin(0.026 * x - 0.012 * y) +
      3.2 * cos(0.028 * x + 0.015 * y) -
      0.047 * y;
    const v = y * 1.07 - 19 + 11.5 * sin(0.018 * x + 0.011 * y) + 4.1 * cos(0.016 * x - 0.024 * y);
    const d = hypot((u + 4) / (177 + v * 0.043), v / 219);
    return [u * 0.955 - v * 0.296, u * 0.296 + v * 0.955, d];
  }
  function ridge(path, i) {
    const bright = 0.71 + 0.27 * rand(),
      dense = rand() < 0.25,
      space = 4.45 + 0.43 * rand(),
      gaps = [];
    let track = rand() * 3,
      step = 0,
      pos = 0;
    for (let z = 0; z < 4; z++) gaps.push([rand() * path.length, 6 + rand() * 16]);
    mask.lineWidth = dense ? 1.75 : 1.1;
    mask.font = "600 " + (5.65 + rand() * 0.7) + "px Consolas,monospace";
    for (let a = 1; a < path.length; a++) {
      const [x, y, d] = path[a],
        [x0, y0] = path[a - 1];
      const dx = x - x0,
        dy = y - y0,
        dist = hypot(dx, dy);
      track += dist;
      step += dist;
      pos += dist;
      if (d > 1.18 || dist < 0.001) continue;
      const edge = clamp(
        (1.048 - d + 0.016 * cos(0.071 * y + i * 0.21) + 0.016 * cos(0.042 * x)) / 0.158,
      );
      let weight = edge * (0.83 + 0.17 * sin(pos * 0.038 + 2 * i));
      for (const [p, w] of gaps) weight *= clamp((abs(p - a) - w * 0.5) / 3);
      if (step > 2.4 && weight > 0.1) {
        const back = path[max(0, a - 3)];
        mask.globalAlpha = weight * (dense ? 0.45 : 0.24);
        mask.beginPath();
        mask.moveTo(back[0], back[1]);
        mask.lineTo(x, y);
        mask.stroke();
        step = 0;
      }
      if (track >= space) {
        track %= space;
        if (weight > 0.03 && rand() > 0.046) {
          mask.save();
          mask.translate(x, y);
          mask.rotate(Math.atan2(dy, dx));
          mask.globalAlpha = weight * bright * (0.67 + 0.33 * rand());
          mask.fillText(chars[Math.floor(rand() * chars.length)], 0, 0);
          mask.restore();
        }
        if ((d > 0.76 && rand() < 0.29) || rand() < 0.027) {
          const l = (rand() - 0.42) * 45;
          particles.push([
            x + x * 0.001 * l + (rand() - 0.5) * 31,
            y + y * 0.001 * l + rand() * 38 - 13,
            rand() * 6,
            rand(),
            chars[Math.floor(rand() * chars.length)],
          ]);
        }
      }
    }
  }
  function generate() {
    for (let j = 0; j < 35; j++) {
      const r = 4.9 + j * 8.35,
        bend = 144;
      const points = [];
      if (bend > r) {
        const rad = bend - r;
        for (let k = max(-220, -bend - Math.floor(rad * rad * 0.008)); k < -bend; k++)
          points.push(warp(k, rad));
        const n = Math.round((rad * PI) / 2);
        for (let k = n; k > 0; k--) {
          const th = (k / n) * PI * 0.5;
          points.push(warp(rad * cos(th) - bend, rad * sin(th)));
        }
      } else {
        for (let y = 120; y > 0; y--) points.push(warp(-r - y * y * 0.012, y));
      }
      const n = Math.round(PI * r);
      for (let k = 0; k < n; k++) {
        const th = (k / n) * PI - PI * 0.5;
        points.push(warp(r * sin(th), -r * cos(th)));
      }
      const rad = bend + r,
        m = Math.round((rad * PI) / 2);
      for (let k = 0; k <= m; k++) {
        const th = (k / m) * PI * 0.5;
        points.push(warp(rad * cos(th) - bend, rad * sin(th)));
      }
      for (let k = -bend - 1; k >= -215; k--) points.push(warp(k, rad));
      ridge(points, j);
    }
    for (let i = 0; i < 440; i++) {
      const a = 2 * PI * rand(),
        r = 0.88 + rand() * 0.34,
        pt = warp(182 * r * cos(a), 203 * r * sin(a) + 18);
      particles.push([pt[0], pt[1], rand() * 6, rand(), chars[Math.floor(rand() * chars.length)]]);
    }
  }
  generate();
  const stage = document.createElement("canvas"),
    sc = stage.getContext("2d");
  let w = 0,
    h = 0,
    cx = 0,
    cy = 0,
    scale = 1,
    rgb = "129,138,255";
  function resize() {
    const rect = canvas.getBoundingClientRect(),
      dpr = min(2.4, max(1.5, devicePixelRatio || 1));
    w = rect.width;
    h = rect.height;
    if (!w || !h) return;
    cx = w * 0.5;
    cy = h * 0.453;
    scale = min(w / 466, h / 552);
    const W = Math.ceil(w * dpr),
      H = Math.ceil(h * dpr);
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = stage.width = W;
      canvas.height = stage.height = H;
    }
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * cx, dpr * cy);
    sc.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * cx, dpr * cy);
    paint();
  }
  const tint = (a) => "rgba(" + rgb + "," + clamp(a) + ")";
  function paint() {
    if (!w || !h) return;
    const width = w / scale,
      height = h / scale;
    ctx.clearRect(-width, -height, 2 * width, 2 * height);
    sc.clearRect(-width, -height, 2 * width, 2 * height);
    ctx.save();
    sc.save();
    const breathe = 1 + 0.009 * sin(phase * 1.56),
      moveX = (4 * hot * hx) / 200,
      moveY = (3 * hot * hy) / 200 + 2.3 * sin(phase * 1.48);
    for (const c of [ctx, sc]) {
      c.translate(moveX, moveY);
      c.scale(breathe, breathe);
    }
    ctx.fillStyle = cfg.accent;
    ctx.font = "500 6.8px Consolas,monospace";
    ctx.textAlign = "center";
    for (const [x, y, s, size, char] of particles) {
      const v = phase * (0.85 + size * 0.4) + s,
        shift = sin(v) * 6;
      const m = clamp((251 - abs(x)) / 62) * clamp((248 - abs(y)) / 70);
      ctx.globalAlpha = m * (0.14 + 0.32 * size) * (0.6 + 0.4 * cos(v + s));
      if (size < 0.52) ctx.fillRect(x + shift, y + cos(v) * 6, 1.8, 1.8);
      else ctx.fillText(char, x + shift, y + cos(v) * 6);
    }
    ctx.restore();
    const g = sc.createLinearGradient(-220, -156, 175, 203);
    g.addColorStop(0, tint(0.48));
    g.addColorStop(0.24, "#bfc5ff");
    g.addColorStop(0.48, cfg.accent);
    g.addColorStop(0.73, tint(0.94));
    g.addColorStop(1, tint(0.19));
    sc.fillStyle = g;
    sc.fillRect(-280, -280, 560, 560);
    const shine = (x, y, rad, alpha) => {
      const light = sc.createRadialGradient(x, y, 0, x, y, rad);
      light.addColorStop(0, "rgba(238,243,255," + clamp(alpha) + ")");
      light.addColorStop(0.43, "rgba(201,210,255," + clamp(alpha * 0.6) + ")");
      light.addColorStop(1, tint(0));
      sc.fillStyle = light;
      sc.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    };
    shine(111 * sin(phase * 1.14) - 9, -68 * cos(phase * 1.5) - 21, 138, 0.89);
    if (hot > 0.01) shine(hx, hy, 114, hot);
    if (pulse < 1) {
      const ring = sc.createRadialGradient(0, -18, 0, 0, -18, 330);
      ring.addColorStop(max(0, pulse - 0.16), tint(0));
      ring.addColorStop(pulse, "rgba(244,246,255," + sin(PI * pulse) + ")");
      ring.addColorStop(min(1, pulse + 0.16), tint(0));
      sc.fillStyle = ring;
      sc.fillRect(-280, -280, 560, 560);
    }
    const shade = sc.createLinearGradient(0, 43, 0, 219);
    shade.addColorStop(0, "#0000");
    shade.addColorStop(1, "#080813df");
    sc.fillStyle = shade;
    sc.fillRect(-280, 43, 560, 240);
    sc.globalCompositeOperation = "destination-in";
    sc.drawImage(art, -280, -280, 560, 560);
    sc.restore();
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = clamp(cfg.light / 100);
    ctx.drawImage(stage, 0, 0);
    if (cfg.light > 100) {
      ctx.globalAlpha = clamp((cfg.light - 100) / 100);
      ctx.globalCompositeOperation = "lighter";
      ctx.drawImage(stage, 0, 0);
    }
    ctx.restore();
  }
  const total = letters.reduce((a, b) => a + b.len, 0);
  function write() {
    let done = ink * total;
    letters.forEach(({ p, len }) => {
      p.style.strokeDasharray = String(len + 1);
      p.style.strokeDashoffset = String(len + 1 - clamp(done / len) * (len + 1));
      done -= len;
    });
  }
  function frame(now) {
    if (prev && now - prev < 31) {
      raf = life.request(frame);
      return;
    }
    const dt = prev ? min(0.07, (now - prev) * 0.001) : 0;
    prev = now;
    if (!reduced.matches) phase += dt * cfg.speed * 0.01;
    pulse += dt * 0.71;
    hx += (px - hx) * 0.18;
    hy += (py - hy) * 0.18;
    hot += ((tracking ? 1 : 0) - hot) * 0.21;
    if (ink < 1) {
      ink = min(1, ink + dt * 0.565);
      write();
    }
    paint();
    if (!reduced.matches || ink < 1) raf = life.request(frame);
  }
  function schedule() {
    life.cancel(raf);
    prev = 0;
    if (visible && !reduced.matches && !document.hidden) raf = life.request(frame);
    if (reduced.matches) {
      ink = 1;
      write();
    }
  }
  touch.onpointermove = (e) => {
    if (reduced.matches || e.pointerType !== "mouse") return;
    const rect = canvas.getBoundingClientRect();
    tracking = true;
    px = (e.clientX - rect.left - cx) / scale;
    py = (e.clientY - rect.top - cy) / scale;
  };
  touch.onpointerleave = () => {
    tracking = false;
  };
  touch.onclick = () => {
    pulse = 0;
    ink = 0;
    write();
    if (reduced.matches) {
      prev = 0;
      life.cancel(raf);
      raf = life.request(frame);
    }
  };
  life.on(reduced, "change", () => {
    tracking = false;
    schedule();
  });
  life.on(document, "visibilitychange", schedule);
  life.resize(resize).observe(canvas);
  life
    .intersection(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    })
    .observe(touch);
  resize();
  schedule();
}
