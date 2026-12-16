export default function initAbertura(root, life) {
  const scene = root.querySelector(".df-scene");
  const canvas = root.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  let w = 0,
    h = 0,
    phone = false,
    t = 0,
    frame = 0,
    last = 0,
    onscreen = true;
  const motion = life.motion;
  const state = { accent: "#818aff", density: 1, glow: 78, speed: 45, paused: motion.matches };
  const ptr = { x: 0.82, y: 0.47, power: 0, aim: 0 };
  const clamp = (x) => Math.min(1, Math.max(0, x)),
    sin = Math.sin,
    cos = Math.cos;
  function fract(n) {
    return n - Math.floor(n);
  }
  function hash(k) {
    return fract(sin(k * 731.9 + 33.81) * 8674.812);
  }
  function resize() {
    w = scene.clientWidth;
    h = scene.clientHeight;
    phone = w <= 700;
    const d = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    paint();
  }
  function paint() {
    ctx.clearRect(0, 0, w, h);
    const base = phone ? h - 0.365 * w : 0,
      span = phone ? w * 0.347 : h;
    const surge =
      state.density === 2 ? 1 : Math.max(ptr.power, clamp(0.55 + 0.64 * cos(t * 0.72 - 0.35)));
    const intensity = state.glow / 78;
    const unit = Math.max(0.68, w / 1000);
    const letters = "01.+:/<>•=×01235";
    const n = phone ? 72 : 128;
    ctx.font = "500 " + Math.max(6.8, 0.009 * w) + "px Consolas,monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let row = 0; row < 60; row++) {
      const amount = row % 2 === 0 ? 1 : surge;
      if (amount < 0.025) continue;
      const u = (row / 59) * 2 - 1,
        offset = hash(row + 4) * 0.6,
        speed = 0.029 + 0.01 * cos(row * 0.13);
      const flow = hash(row * 114) * 0.38 + 0.62;
      for (let j = 0; j < n; j++) {
        let v = fract((j + offset) / n + t * speed);
        const key = row * 908 + j;
        const x = phone ? v * 1.15 - 0.08 : v * 0.89 + 0.145;
        const k = phone ? 0.52 + 0.51 * x : x;
        if (x > 1.009 || x < -0.01) continue;
        const phase = t * 0.53;
        const twist = sin(10.2 * k + 0.3 * sin(phase) - 0.73);
        const level =
          0.877 -
          0.5 / (1 + Math.exp(-(k - 0.687) * 21)) +
          0.089 * sin(14.6 * k - 5.3 + sin(phase) * 0.35) -
          0.051 * cos(k * 8 + phase * 0.68);
        const beat = sin(11 * k + u * 1.8 + 0.38 * sin(phase * 0.53));
        let line =
          level +
          u * (0.136 * twist + 0.031) +
          0.08 * beat +
          0.033 * sin(17.5 * k - 2.6 * u + phase * 0.59) +
          u * u * 0.024;
        if (row % 2 === 1) {
          const split = clamp((k - 0.48) * 2.5);
          line += surge * split * (0.18 + 0.113 * cos(k * 16 + phase * 0.6) + u * 0.11);
        }
        line += u * 0.076 * clamp(1 - Math.abs(k - 0.64) * 6);
        const cover = phone
          ? 1
          : clamp((k - 0.245) * 3.05) *
            (0.086 + 0.914 * clamp((k - 0.571) * 7.1 + clamp((line - 0.7) * 3.6)));
        if (cover < 0.01) continue;
        const scatter = hash(key * 18 + 5);
        const distant = scatter > 0.84;
        if (distant) line += (hash(key * 9 + 1) - 0.5) * 0.74;
        let px = x * w,
          py = base + line * span;
        if (ptr.power > 0.005) {
          const dx = px - w * ptr.x,
            dy = py - h * ptr.y;
          const len = Math.sqrt(dx * dx + dy * dy);
          const kick = ptr.power * Math.exp((-len * len) / (w * w * 0.015));
          py += dy * kick * 0.36 + sin(len / 16 - t * 3) * kick * 4;
          px += dx * kick * 0.16;
        }
        if (py > h || py < 0) continue;
        let light = 0.5 + 0.5 * cos(u * 4.4 + 11 * k + phase * 0.6);
        const crest = 0.5 + 0.5 * sin(26 * k - 3 * u - 1.1 * t);
        const value = hash(key + 1025);
        const edge = 0.49 + 0.51 * sin((Math.PI * row) / 59);
        const alpha =
          amount *
          intensity *
          cover *
          flow *
          edge *
          (distant ? 0.27 : 1) *
          (0.32 + 0.57 * light + 0.2 * crest) *
          (0.69 + value * 0.44);
        ctx.globalAlpha = Math.min(0.99, alpha);
        ctx.fillStyle = value > 0.947 ? "#e2e4ff" : value > 0.7 ? "#b2baff" : state.accent;
        if (value < 0.48 || distant) {
          const side = (value < 0.1 ? 2.2 : 1.35) * unit;
          ctx.fillRect(px, py, side, side);
        } else {
          ctx.fillText(letters.charAt(Math.floor(hash(key + 83) * letters.length)), px, py);
        }
      }
    }
    ctx.globalAlpha = 1;
  }
  function tick(now) {
    if (!onscreen || state.paused) {
      frame = 0;
      return;
    }
    if (now - last > 32) {
      t += (Math.min(0.06, (now - last) / 1000) * state.speed) / 100;
      last = now;
      ptr.power += (ptr.aim - ptr.power) * 0.115;
      paint();
    }
    frame = life.request(tick);
  }
  function render() {
    root.style.setProperty("--dn-brand", state.accent);
    paint();
    if (!frame && !state.paused && onscreen) frame = life.request(tick);
  }
  life.on(scene, "pointermove", (e) => {
    const b = scene.getBoundingClientRect();
    ptr.x = (e.clientX - b.left) / w;
    ptr.y = (e.clientY - b.top) / h;
    ptr.aim = clamp((ptr.x - 0.4) * 2.5);
  });
  life.on(scene, "pointerleave", () => {
    ptr.aim = 0;
  });
  life.resize(resize).observe(scene);
  life
    .intersection((entries) => {
      onscreen = entries[0].isIntersecting;
      if (onscreen) render();
    })
    .observe(scene);
  life.on(motion, "change", () => {
    state.paused = motion.matches;
    render();
  });
  resize();
  render();
}
