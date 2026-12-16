export default function initPossibilidades(root, life) {
  const q = (s) => root.querySelector(s),
    all = (s) => Array.from(root.querySelectorAll(s));
  const canvas = q("canvas"),
    ctx = canvas.getContext("2d");
  const cloud = q(".dp-cloud"),
    choices = all(".dp-choice"),
    live = q(".dp-live");
  const paths = all(".dp-wire path"),
    stars = all(".dp-wire circle");
  const buttons = new Map(choices.map((el) => [el.dataset.key, el]));
  const reduced = life.motion;
  const config = { accent: "#818aff", intensity: 84, speed: 45, connections: true, interval: 4 };
  const { PI, sin, cos, abs, max, min } = Math;
  const clamp = (f) => min(1, max(0, f));
  const fract = (f) => f - Math.floor(f);
  let width = 0,
    height = 0,
    clock = 0,
    previous = 0,
    frame = 0,
    visible = false;
  let hover = "",
    focus = "",
    fixed = "",
    active = "",
    elapsed = 0;
  let demo = "",
    idle = 0,
    remaining = [];
  const groups = new Map(
    choices.map((el) => {
      const key = el.dataset.key;
      return [key, [key, ...el.dataset.pair.split(",")].sort().join(",")];
    }),
  );
  let lengths = [0, 0],
    state = [];
  const mouse = { x: 0.5, y: 0.45, strength: 0, target: 0 };
  let seed = 75836;
  function rand() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const chars = "1+0:0.><×/1012";
  const grains = Array.from({ length: 48 * 82 }, (_, i) => ({
    s: ((i % 82) + rand()) / 82,
    v: (Math.floor(i / 82) + rand()) / 24 - 1,
    p: rand(),
    q: rand(),
    a: rand() * 2 * PI,
    symbol: rand() < 0.58 ? chars[Math.floor(rand() * chars.length)] : "",
  }));
  const haze = Array.from({ length: 340 }, () => [rand(), rand(), rand(), rand(), rand()]);
  function paint() {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    const narrow = width <= 523,
      sz = max(0.7, width / 1024),
      t = (clock * config.speed) / 100;
    const gain = config.intensity / 100;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "500 " + max(6.3, 8.6 * sz) + "px Consolas,monospace";
    for (const [u, v, r, b, p] of haze) {
      const x = u * width,
        y = height * fract(v - t * (b * 0.005 + 0.004));
      const fade =
        clamp((abs(u - 0.5) - 0.11) * 4) *
        clamp(y / (height * 0.15)) *
        clamp((height - y) / (height * 0.17));
      ctx.globalAlpha = clamp((0.05 + 0.28 * p + 0.06 * sin(t + 30 * r)) * gain * fade);
      ctx.fillStyle = b > 0.81 ? "#d5d8ff" : config.accent;
      const d = sz * (0.85 + r * 1.43);
      ctx.fillRect(x, y, d, d);
    }
    for (let side = 0; side < 2; side++) {
      const sign = side ? 1 : -1;
      for (const pt of grains) {
        const u = fract(pt.s + sign * t * (0.018 + 0.004 * pt.v)),
          v = pt.v;
        const theta = u * PI * 2;
        const drift = t * 0.46 + side * 0.88;
        const roll = sin(8.1 * u + drift * 0.65 + side * 2);
        const ribbon = 0.095 * v * roll + 0.032 * sin(3.7 * v + u * 12 + drift) + 0.031 * v;
        let left =
          -0.122 +
          0.322 * u +
          0.083 * sin(theta * 1.36 + drift * 0.22) +
          0.056 * cos(theta * 1.95 - drift * 0.35);
        left += 0.023 * sin(t * 0.37 + side * 2.2);
        const scatter = pt.p > 0.84 ? (pt.q - 0.5) * 0.17 : 0;
        const edge = left + ribbon + scatter;
        let x = side ? 1 - edge : edge;
        let y =
          0.029 +
          u * 0.936 +
          v * 0.028 * sin(theta * 1.4 + drift) +
          0.037 * sin(theta + v * 0.79 + drift) +
          scatter;
        if (side) y = 1 - y;
        if (narrow) {
          x = side ? 1 - edge * 0.65 : edge * 0.65;
          y = y * 0.85 + 0.05;
        }
        if (x < -0.015 || x > 1.015 || y < 0 || y > 1) continue;
        const margin = min(x, 1 - x);
        const fade =
          clamp(1 - margin * (narrow ? 6 : 3.5)) *
          clamp(6 * u) *
          clamp(6 * (1 - u)) *
          clamp(y * 9) *
          clamp((1 - y) * 10);
        const energy = 0.4 + 0.28 * cos(12 * u + v * 2.7 + drift) + 0.13 * sin(t + pt.a);
        const dim = pt.p > 0.84 ? 0.38 : 1;
        const a = clamp(
          fade * (0.22 + energy) * dim * gain * (0.44 + 0.56 * pt.q) * (narrow ? 0.65 : 1),
        );
        if (a < 0.02) continue;
        const dx = x - mouse.x,
          dy = ((y - mouse.y) * height) / width;
        const influence = mouse.strength * Math.exp(-35 * (dx * dx + dy * dy));
        const px = width * (x + dx * influence * 0.24),
          py = height * y + width * dy * influence * 0.24;
        ctx.globalAlpha = clamp(a * (1 + 0.7 * influence));
        ctx.fillStyle = pt.p > 0.91 ? "#e0e3ff" : pt.q > 0.72 ? "#b0b8ff" : config.accent;
        if (pt.symbol) ctx.fillText(pt.symbol, px, py);
        else {
          const d = sz * (0.88 + pt.p * 1.48);
          ctx.fillRect(px, py, d, d);
        }
      }
    }
    ctx.globalAlpha = 1;
  }
  function geometry() {
    state = [];
    choices.forEach((el) => {
      const x = el.offsetLeft,
        y = el.offsetTop,
        w = el.offsetWidth,
        h = el.offsetHeight;
      let row = state.find((r) => abs(r.top - y) < 2);
      if (!row) {
        row = { top: y, bottom: y + h, nodes: [], gaps: [] };
        state.push(row);
      }
      row.nodes.push({ key: el.dataset.key, x: x + w / 2, y: y + h / 2, left: x, right: x + w });
      row.bottom = max(row.bottom, y + h);
    });
    state.sort((a, b) => a.top - b.top);
    for (let index = 0; index < state.length; index++) {
      const row = state[index];
      row.nodes.sort((a, b) => a.left - b.left);
      row.nodes.forEach((n, i) => {
        n.row = index;
        if (i > 0) row.gaps.push((row.nodes[i - 1].right + n.left) / 2);
      });
    }
  }
  function route(from, to, branch) {
    const nodes = state.flatMap((r) => r.nodes);
    const a = nodes.find((n) => n.key === from),
      b = nodes.find((n) => n.key === to);
    const points = [[a.x, a.y]];
    const gap = (i) =>
      i < 0
        ? state[0].top - 10
        : i >= state.length - 1
          ? state[i].bottom + 10
          : (state[i].bottom + state[i + 1].top) / 2;
    if (a.row === b.row) {
      const row = state[a.row];
      if (abs(row.nodes.indexOf(a) - row.nodes.indexOf(b)) > 1) {
        const y = gap(a.row - (branch ? 0 : 1));
        points.push([a.x, y], [b.x, y]);
      }
    } else {
      const dir = Math.sign(b.row - a.row);
      let x = a.x;
      for (let index = a.row; index !== b.row; index += dir) {
        const y = gap(dir === 1 ? index : index - 1);
        const next = state[index + dir];
        const f = (index + dir - a.row) / (b.row - a.row);
        const want = a.x + (b.x - a.x) * f;
        const target =
          index + dir === b.row
            ? b.x
            : next.gaps.reduce(
                (best, g) => (abs(want - g) < abs(want - best) ? g : best),
                next.gaps[0] ?? want,
              );
        points.push([x, y], [target, y]);
        x = target;
      }
    }
    points.push([b.x, b.y]);
    let d = "M" + a.x + " " + a.y;
    for (let i = 1; i < points.length - 1; i++) {
      const [x, y] = points[i],
        [xp, yp] = points[i - 1],
        [xn, yn] = points[i + 1];
      const length1 = Math.hypot(x - xp, y - yp),
        length2 = Math.hypot(x - xn, y - yn);
      if (length1 < 0.1 || length2 < 0.1) {
        d += " L" + x + " " + y;
        continue;
      }
      const radius = min(width * 0.009, 9, length1 * 0.4, length2 * 0.4);
      d += " L" + (x + ((xp - x) * radius) / length1) + " " + (y + ((yp - y) * radius) / length1);
      d +=
        " Q" +
        x +
        " " +
        y +
        " " +
        (x + ((xn - x) * radius) / length2) +
        " " +
        (y + ((yn - y) * radius) / length2);
    }
    return d + " L" + b.x + " " + b.y;
  }
  function wires() {
    const source = buttons.get(active);
    const links = source ? source.dataset.pair.split(",") : [];
    paths.forEach((p, i) => {
      if (!source || !config.connections) {
        lengths[i] = 0;
        p.setAttribute("opacity", "0");
        stars[i].setAttribute("opacity", "0");
        return;
      }
      p.setAttribute("d", route(active, links[i], i));
      lengths[i] = p.getTotalLength();
      p.style.strokeDasharray = lengths[i] + " " + lengths[i];
    });
    drawWires();
  }
  function drawWires() {
    if (!active || !config.connections) return;
    paths.forEach((line, i) => {
      const len = lengths[i];
      if (!len) return;
      const f = reduced.matches ? 1 : clamp((elapsed - 0.06 * i) * 2.6);
      line.setAttribute("opacity", String(0.72 * clamp(f * 4)));
      line.style.strokeDashoffset = String((1 - f) * len);
      const u = fract(elapsed * 0.71 - i * 0.16);
      const dot = line.getPointAtLength(u * len);
      stars[i].setAttribute("opacity", String(reduced.matches || u > f ? 0 : 0.94 * clamp(f * 3)));
      stars[i].setAttribute("cx", dot.x);
      stars[i].setAttribute("cy", dot.y);
    });
  }
  function rotate() {
    const before = groups.get(active);
    let candidates = remaining.filter((key) => groups.get(key) !== before);
    if (!candidates.length) {
      remaining = Array.from(buttons.keys());
      candidates = remaining.filter((key) => groups.get(key) !== before);
    }
    const fresh = candidates.filter((key) => !before?.split(",").includes(key));
    const pool = fresh.length ? fresh : candidates;
    demo = pool[Math.floor(Math.random() * pool.length)];
    remaining.splice(remaining.indexOf(demo), 1);
    if (fixed) {
      fixed = "";
      live.textContent = "";
    }
    idle = 0;
    highlight();
  }
  function highlight() {
    const key = hover || focus || fixed || demo;
    const item = buttons.get(key);
    const peers = item ? item.dataset.pair.split(",") : [];
    choices.forEach((el) => {
      const id = el.dataset.key;
      el.classList.toggle("dp-current", key === id);
      el.classList.toggle("dp-peer", peers.includes(id));
      el.setAttribute("aria-pressed", String(id === fixed));
    });
    if (key !== active) {
      active = key;
      elapsed = 0;
      wires();
    }
  }
  function announce(key) {
    const current = buttons.get(key);
    if (!current) {
      live.textContent = "Seleção desfeita.";
      return;
    }
    const pair = current.dataset.pair
      .split(",")
      .map((id) => buttons.get(id).textContent.trim().toLocaleLowerCase("pt-BR"));
    live.textContent = current.textContent.trim() + " combina com " + pair.join(" e ") + ".";
  }
  function tick(timestamp) {
    frame = 0;
    if (!visible || reduced.matches) return;
    if (timestamp - previous >= 33) {
      const dt = (timestamp - previous) / 1000,
        delta = min(0.065, dt);
      clock += delta;
      elapsed += delta;
      previous = timestamp;
      if (!hover && !focus) {
        idle += dt;
        if (idle >= (fixed ? config.interval * 2 : config.interval)) rotate();
      }
      mouse.strength += (mouse.target - mouse.strength) * 0.14;
      paint();
      drawWires();
    }
    frame = life.request(tick);
  }
  function render() {
    paint();
    drawWires();
    if (visible && !reduced.matches && !frame) {
      previous = performance.now();
      frame = life.request(tick);
    }
  }
  let lastWidth = 0;
  function fit() {
    cloud.style.removeProperty("--dp-fit");
    if (root.clientWidth < 707) return;
    const wanted = max(
      ...all(".dp-row").map((row) => {
        const items = Array.from(row.children);
        return items.at(-1).offsetLeft + items.at(-1).offsetWidth - items[0].offsetLeft;
      }),
    );
    if (wanted > cloud.clientWidth)
      cloud.style.setProperty("--dp-fit", String((cloud.clientWidth - 5) / wanted));
  }
  function resize() {
    if (root.clientWidth !== lastWidth) {
      lastWidth = root.clientWidth;
      fit();
    }
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    geometry();
    wires();
    render();
  }
  function clear() {
    fixed = focus = hover = demo = "";
    idle = 0;
    highlight();
    announce("");
  }
  choices.forEach((el) => {
    const key = el.dataset.key;
    life.on(el, "pointerenter", (e) => {
      if (e.pointerType === "mouse") {
        hover = key;
        idle = 0;
        highlight();
      }
    });
    life.on(el, "pointerleave", () => {
      if (hover !== key) return;
      if (!fixed && !reduced.matches) demo = key;
      hover = "";
      idle = 0;
      highlight();
    });
    life.on(el, "pointermove", (e) => {
      if (reduced.matches || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    });
    life.on(el, "focus", () => {
      if (el.matches(":focus-visible")) {
        focus = key;
        idle = 0;
        highlight();
        announce(key);
      }
    });
    life.on(el, "blur", () => {
      if (focus === key) {
        focus = "";
        idle = 0;
        highlight();
      }
    });
    life.on(el, "click", () => {
      if (fixed === key) {
        clear();
        return;
      }
      fixed = key;
      idle = 0;
      highlight();
      announce(key);
    });
  });
  life.on(root, "pointermove", (e) => {
    if (reduced.matches || e.pointerType !== "mouse") return;
    const rect = canvas.getBoundingClientRect();
    mouse.x = (e.clientX - rect.left) / width;
    mouse.y = (e.clientY - rect.top) / height;
    mouse.target = 1;
  });
  life.on(root, "pointerleave", () => {
    mouse.target = 0;
  });
  life.on(root, "keydown", (e) => {
    if (e.key === "Escape") clear();
  });
  life.on(root, "click", (e) => {
    if (!e.target.closest("button") && fixed) clear();
  });
  life.on(reduced, "change", () => {
    idle = 0;
    render();
  });
  resize();
  rotate();
  document.fonts.ready.then(() => {
    if (!life.signal.aborted) {
      fit();
      resize();
    }
  });
  const observer = life.resize(resize);
  observer.observe(canvas);
  observer.observe(cloud);
  let inView = false;
  function visibility() {
    visible = inView && !document.hidden;
    previous = performance.now();
    render();
  }
  life
    .intersection((items) => {
      inView = items[0].isIntersecting;
      visibility();
    })
    .observe(cloud);
  life.on(document, "visibilitychange", visibility);
}
