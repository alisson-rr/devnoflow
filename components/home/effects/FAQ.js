export default function initFAQ(root, life) {
  const one = (s) => root.querySelector(s);
  const questions = Array.from(root.querySelectorAll(".fq-question"));
  const canvas = one(".fq-art canvas"),
    ctx = canvas.getContext("2d"),
    reduced = life.motion;
  const cfg = { accent: "#818aff", speed: 45, glow: 100 };
  const { sin, cos, PI, min, max, abs, pow } = Math,
    clamp = (x) => max(0, min(1, x));
  let current = 0,
    visible = true,
    phase = 0,
    elapsed = 4,
    frame = 0,
    last = 0,
    sw = 0,
    sh = 0,
    s = 1;
  let mouseX = 0,
    mouseY = 0,
    dx = 0,
    dy = 0,
    tint = "129,138,255",
    back,
    front;
  const purple = (a) => "rgba(" + tint + "," + clamp(a) + ")",
    ice = (a) => "rgba(210,218,255," + clamp(a) + ")";

  function select(next, user = false) {
    current = next;
    questions.forEach((button, i) => {
      const on = i === current,
        panel = one("#" + button.getAttribute("aria-controls"));
      button.setAttribute("aria-expanded", String(on));
      button.closest(".fq-row").classList.toggle("fq-open", on);
      panel.inert = !on;
      panel.setAttribute("aria-hidden", String(!on));
    });
    if (user) {
      if (current !== -1 && !reduced.matches) elapsed = 0;
    }
  }
  questions.forEach((button, i) => {
    button.onclick = () => select(current === i ? -1 : i, true);
    life.on(button, "keydown", (e) => {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key === "Escape" && current !== -1) {
        e.preventDefault();
        const active = questions[current];
        select(-1, true);
        active.focus({ preventScroll: true });
        return;
      }
      const dest = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: questions.length - 1 }[e.key];
      if (dest === undefined) return;
      e.preventDefault();
      questions[(dest + questions.length) % questions.length].focus();
    });
  });

  let seed = 815;
  const random = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const code = "100+/01=10:10<>0110";
  const char = () => code[Math.floor(random() * code.length)];
  const dust = Array.from({ length: 248 }, () => [
    random() * 416 - 208,
    random() * 257 - 128,
    random(),
    random() * PI * 2,
    char(),
  ]);
  const streams = Array.from({ length: 12 }, () => Array.from({ length: 76 }, char));
  const darkPath = new Path2D(
    "M-43 -64H43Q90 -64 90 -18V17Q90 63 43 63H-19L-58 87Q-64 91 -63 83L-60 61Q-90 54 -90 18V-18Q-90 -64 -43 -64Z",
  );
  const lightPath = new Path2D(
    "M-38 -50H38Q77 -50 77 -12V13Q77 41 52 48L56 66Q57 73 51 70L18 50H-38Q-77 50 -77 12V-12Q-77 -50 -38 -50Z",
  );
  function makeBubble(top) {
    const off = document.createElement("canvas"),
      g = off.getContext("2d");
    off.width = 840;
    off.height = 750;
    g.setTransform(3, 0, 0, 3, 420, 339);
    const shape = top ? lightPath : darkPath,
      depth = top ? 8 : 11;
    g.lineJoin = "round";
    g.lineCap = "round";
    g.save();
    g.translate(0, depth);
    g.shadowColor = "#03040eaa";
    g.shadowBlur = 62;
    g.shadowOffsetY = 21;
    g.fillStyle = "#111426";
    g.fill(shape);
    g.restore();
    for (let layer = depth; layer > 0; layer--) {
      g.save();
      g.translate((top ? -0.4 : 0.42) * layer, layer);
      g.fillStyle = top ? "#242849" : "#141729";
      g.fill(shape);
      g.lineWidth = 0.8;
      g.strokeStyle = layer === depth ? purple(0.62) : layer % 3 === 0 ? purple(0.28) : purple(0.05);
      g.stroke(shape);
      g.restore();
    }
    const base = g.createLinearGradient(-65, -57, 95, 68);
    base.addColorStop(0, top ? "#3b4174" : "#21263f");
    base.addColorStop(0.55, top ? "#282d52" : "#121523");
    base.addColorStop(1, "#101225");
    g.fillStyle = base;
    g.fill(shape);
    g.save();
    g.clip(shape);
    const wash = g.createRadialGradient(-30, -45, 1, -24, -45, 138);
    wash.addColorStop(0, purple(top ? 0.58 : 0.22));
    wash.addColorStop(0.6, purple(top ? 0.27 : 0.05));
    wash.addColorStop(1, purple(0));
    g.fillStyle = wash;
    g.fillRect(-110, -90, 220, 200);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = "500 5.35px Consolas,monospace";
    for (let i = -23; i < 24; i++)
      for (let j = -16; j < 21; j++) {
        const x = (i + 0.5 * (j % 2)) * 4.62,
          y = j * 5.32;
        const edge = clamp((Math.hypot(x / (top ? 81 : 94), y / (top ? 54 : 70)) - 0.54) * 2.2);
        g.fillStyle = ice((0.09 + 0.66 * edge) * (0.28 + 0.69 * random()));
        g.fillText(char(), x, y);
      }
    for (let n = 0; n < 4; n++) {
      g.save();
      g.scale(1 - n * 0.025, 1 - n * 0.034);
      g.setLineDash([1, 3.25]);
      g.lineWidth = 1.2;
      g.strokeStyle = ice(0.63 - 0.135 * n);
      g.stroke(shape);
      g.restore();
    }
    g.restore();
    const rim = g.createLinearGradient(-80, -70, 80, 75);
    rim.addColorStop(0, ice(0.97));
    rim.addColorStop(0.46, purple(0.85));
    rim.addColorStop(0.9, ice(0.6));
    g.lineWidth = 1.24;
    g.strokeStyle = rim;
    g.stroke(shape);
    if (!top) {
      g.save();
      g.translate(-6, -5);
      const hook = new Path2D("M-22 -17C-22 -41 21 -40 21 -19C21 -1 -1 -4 -1 13");
      g.shadowColor = purple(0.92);
      g.shadowBlur = 32;
      g.lineWidth = 12.3;
      g.strokeStyle = ice(0.96);
      g.stroke(hook);
      g.beginPath();
      g.arc(-1, 32, 6.6, 0, 2 * PI);
      g.fillStyle = "#e2e6ff";
      g.fill();
      g.shadowBlur = 0;
      g.lineWidth = 2;
      g.setLineDash([0.5, 3]);
      g.strokeStyle = "#fff";
      g.stroke(hook);
      g.restore();
    }
    return off;
  }
  function render() {
    if (!sw || !sh) return;
    const c = ctx,
      t = phase;
    c.clearRect(0, 0, sw, sh);
    c.save();
    c.translate(sw * 0.512, sh * 0.475);
    c.scale(s, s);
    const halo = c.createRadialGradient(-6, -8, 8, -6, -8, 167);
    halo.addColorStop(0, purple((0.235 * cfg.glow) / 100));
    halo.addColorStop(0.64, purple((0.075 * cfg.glow) / 100));
    halo.addColorStop(1, purple(0));
    c.fillStyle = halo;
    c.fillRect(-185, -175, 355, 345);
    c.font = "500 6.6px Consolas,monospace";
    c.textAlign = "center";
    c.textBaseline = "middle";
    for (const [x, y, size, v, letter] of dust) {
      const alpha = clamp((207 - abs(x)) / 65) * clamp((126 - abs(y)) / 55);
      c.fillStyle = purple(alpha * (0.12 + 0.45 * size) * (0.55 + 0.45 * sin(t * 1.13 + v)));
      const a = x + 5 * cos(v + t * 0.9),
        b = y + 7 * sin(t + v);
      if (size > 0.59) c.fillText(letter, a, b);
      else c.fillRect(a, b, 1.8, 1.8);
    }
    c.fillStyle = cfg.accent;
    for (let j = 0; j < streams.length; j++) {
      const z = (j - 5.5) / 5.5;
      for (let i = 0; i < 76; i++) {
        const u = ((i + t * 2.48) % 76) / 76;
        const x = u * 464 - 232,
          y = 18 - 48 * sin(u * 5.9 - 2.9 + 0.38 * sin(t)) + z * (27 + 12 * cos(u * 9 - t));
        c.globalAlpha =
          clamp((225 - abs(x)) / 85) *
          (0.16 + 0.53 * pow(0.5 + 0.5 * cos(t * 3 - 15 * u + z), 3)) *
          (1 - 0.76 * abs(z));
        c.fillText(streams[j][i], x, y);
      }
    }
    c.globalAlpha = 1;
    c.save();
    c.translate(-52 - dx * 3, -33 + sin(t * 1.8) * 3.8 - dy * 3);
    c.rotate(-0.131 + 0.017 * sin(t * 1.29));
    c.drawImage(back, -140, -113, 280, 250);
    c.restore();
    const bounce = elapsed < 1 ? sin(elapsed * PI * 2.2) * Math.exp(-elapsed * 3.6) : 0;
    c.save();
    c.translate(57 + dx * 6, 33 + sin(t * 1.9 + 2) * 4.4 + dy * 5 - 14 * bounce);
    c.rotate(0.103 + 0.017 * cos(t * 1.63));
    c.drawImage(front, -140, -113, 280, 250);
    const done = clamp((elapsed - 0.14) * 4.2) * clamp((1.52 - elapsed) * 3.5);
    c.shadowBlur = 10 * s;
    c.shadowColor = ice(0.61);
    c.fillStyle = "#eef0ff";
    for (let i = -1; i <= 1; i++) {
      const h = pow(0.5 + 0.5 * sin(t * 7.7 - i * 1.56), 2);
      c.beginPath();
      c.globalAlpha = (1 - done) * (0.58 + 0.42 * h);
      c.arc(i * 24, 2 - 7 * h, 5.7 + h * 1.55, 0, 2 * PI);
      c.fill();
    }
    if (done > 0) {
      c.globalAlpha = done;
      c.scale(0.76 + 0.24 * done, 0.76 + 0.24 * done);
      c.strokeStyle = "#f5f6ff";
      c.lineWidth = 6;
      c.lineCap = "round";
      c.lineJoin = "round";
      c.setLineDash([53 * clamp((elapsed - 0.14) * 3.3), 80]);
      c.beginPath();
      c.moveTo(-18, -1);
      c.lineTo(-5, 12);
      c.lineTo(19, -13);
      c.stroke();
    }
    c.restore();
    c.restore();
  }
  function texture() {
    root.style.setProperty("--fq-accent", cfg.accent);
    tint = cfg.accent
      .slice(1)
      .match(/../g)
      .map((p) => parseInt(p, 16))
      .join(",");
    seed = 7031;
    back = makeBubble(false);
    front = makeBubble(true);
    render();
  }
  function resize() {
    const box = canvas.getBoundingClientRect(),
      ratio = min(2.4, max(1.65, devicePixelRatio || 1));
    sw = box.width;
    sh = box.height;
    s = min(sw / 400, sh / 275);
    const w = Math.ceil(sw * ratio),
      h = Math.ceil(sh * ratio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    render();
  }
  function animate(now) {
    if (last && now - last < 32) {
      frame = life.request(animate);
      return;
    }
    const dt = last ? min(0.08, (now - last) / 1000) : 0;
    last = now;
    phase += dt * cfg.speed * 0.01;
    elapsed += dt;
    dx += (mouseX - dx) * 0.15;
    dy += (mouseY - dy) * 0.15;
    render();
    frame = life.request(animate);
  }
  function schedule() {
    life.cancel(frame);
    last = 0;
    if (!reduced.matches && visible && !document.hidden) frame = life.request(animate);
  }
  one(".fq-art").onpointermove = (e) => {
    if (reduced.matches || e.pointerType !== "mouse") return;
    const r = canvas.getBoundingClientRect();
    mouseX = (2 * (e.clientX - r.left)) / sw - 1;
    mouseY = 2 * clamp((e.clientY - r.top) / sh) - 1;
  };
  one(".fq-art").onpointerleave = () => {
    mouseX = mouseY = 0;
  };
  life.on(reduced, "change", schedule);
  life.on(document, "visibilitychange", schedule);
  life.resize(resize).observe(canvas);
  life
    .intersection(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    })
    .observe(canvas);
  select(0);
  texture();
  resize();
  schedule();
}
