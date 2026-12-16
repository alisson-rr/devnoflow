import { projects } from "../content";
export default function initProjetos(root, life) {
  const one = (s) => root.querySelector(s),
    all = (s) => Array.from(root.querySelectorAll(s));

  const number = (i) => String(i + 1).padStart(2, "0"),
    build = (tag, cls, value) => {
      const item = document.createElement(tag);
      item.className = cls;
      if (value !== undefined) item.textContent = value;
      return item;
    };
  const icon = (id) => {
    const ns = "http://www.w3.org/2000/svg",
      svg = document.createElementNS(ns, "svg"),
      use = document.createElementNS(ns, "use");
    use.setAttribute("href", "#p-" + id);
    svg.setAttribute("aria-hidden", "true");
    svg.append(use);
    return svg;
  };
  const scene = one(".pj-scene"),
    frames = all(".pj-frame"),
    caption = one(".pj-caption"),
    dialog = one(".pj-dialog");
  const reduced = life.motion,
    cfg = { accent: "#818aff", speed: 45, depth: 100 };
  let index = 0,
    shown = true,
    raf = 0,
    time = 0.38,
    last = 0,
    mouseX = 0,
    mouseY = 0,
    x = 0,
    y = 0;
  const tabs = all(".pj-tab");
  tabs.forEach((el, i) => {
    life.on(el, "click", () => choose(i));
    life.on(el, "keydown", (e) => {
      const cols = getComputedStyle(one(".pj-list")).display === "grid" ? 2 : 1;
      const dest = {
        ArrowUp: i - cols,
        ArrowDown: i + cols,
        ArrowLeft: i - 1,
        ArrowRight: i + 1,
        Home: 0,
        End: 5,
      }[e.key];
      if (dest === undefined) return;
      e.preventDefault();
      const next = (dest + 6) % 6;
      tabs[next].focus({ preventScroll: true });
      choose(next);
    });
  });
  function choose(i) {
    const changed = index !== i;
    index = i;
    const p = projects[i];
    tabs.forEach((t, j) => {
      t.setAttribute("aria-pressed", String(i === j));
      frames[j].hidden = i !== j;
    });
    scene.setAttribute("aria-label", p.art);
    one(".pj-caption h3").textContent = p.question;
    one(".pj-caption p").textContent = p.copy;
    one(".pj-more").setAttribute("aria-label", "Conhecer o projeto " + p.name);
    resize();
    if (changed && !reduced.matches) {
      [
        frames[i].firstElementChild,
        frames[i].lastElementChild,
        caption.querySelector("h3"),
        caption.querySelector("p"),
      ].forEach((el, k) => {
        el.getAnimations().forEach((a) => a.cancel());
        el.animate(
          [
            { opacity: 0, translate: k === 1 ? "6% 10%" : k === 0 ? "-5% 3%" : "0 7px" },
            { opacity: 1, translate: "0 0" },
          ],
          {
            duration: k >= 2 ? 280 : 510,
            delay: k === 1 ? 60 : 0,
            fill: "backwards",
            easing: "cubic-bezier(.17,.78,.21,1)",
          },
        );
      });
    }
  }
  function openPanel(list) {
    const p = projects[index],
      target = one(".pj-content");
    target.replaceChildren();
    one(".pj-dialog .pj-kicker").textContent = list ? "Projetos" : p.wish;
    one("#pj-dialog-title").textContent = list ? "Todos os projetos" : p.name;
    if (list) {
      projects.forEach((item, i) => {
        const entry = build("button", "pj-entry"),
          text = build("span", "");
        entry.type = "button";
        text.append(build("strong", "", item.name), build("p", "", item.copy));
        entry.append(text, icon("arr"));
        entry.onclick = () => {
          choose(i);
          openPanel(false);
        };
        target.append(entry);
      });
    } else {
      const ol = build("ol", "");
      p.steps.forEach(([name, copy], i) => {
        const row = build("li", ""),
          txt = build("div", "");
        txt.append(build("strong", "", name), build("p", "", copy));
        row.append(build("span", "pj-num", number(i)), txt);
        ol.append(row);
      });
      target.append(ol);
    }
    if (!dialog.open) dialog.showModal();
    one(".pj-close").focus({ preventScroll: true });
    schedule();
  }
  one(".pj-close").onclick = () => dialog.close();
  life.on(dialog, "click", (e) => {
    const r = dialog.getBoundingClientRect();
    if (
      e.target === dialog &&
      (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    )
      dialog.close();
  });
  life.on(dialog, "close", schedule);
  one(".pj-more").onclick = () => openPanel(false);
  one(".pj-all").onclick = () => openPanel(true);
  const { sin, cos, PI, abs, min, max, pow } = Math,
    flow = one(".pj-flow"),
    voice = one(".pj-voice"),
    wave = one(".pj-wave");
  function prepare(c) {
    if (!c.offsetWidth) return;
    const ratio = min(devicePixelRatio || 1, 2),
      w = Math.round(c.offsetWidth * ratio),
      h = Math.round(c.offsetHeight * ratio);
    if (w !== c.width || h !== c.height) {
      c.width = w;
      c.height = h;
    }
  }
  function resize() {
    prepare(flow);
    prepare(voice);
    prepare(wave);
    draw();
  }
  function currents(t) {
    const c = flow.getContext("2d"),
      w = flow.width,
      h = flow.height;
    c.clearRect(0, 0, w, h);
    c.fillStyle = cfg.accent;
    const unit = w / 570;
    c.font = 7.1 * unit + "px Consolas,monospace";
    for (let j = 0; j < 15; j++) {
      const k = (j - 7) / 7;
      for (let i = 0; i < 86; i++) {
        const u = ((i + t * 2.3) % 86) / 86;
        if (u > 0.38 && u < 0.66) continue;
        const v =
          0.5 +
          0.288 * cos(u * PI) +
          0.062 * sin(9 * u - t * 0.75) +
          k * (0.128 + 0.056 * sin(12 * u + 1.4 * t));
        const pulse = pow(0.5 + 0.5 * cos(20 * u - 3.4 * t + k), 3);
        c.globalAlpha = min(1, u * 8, (1 - u) * 8) * (0.28 + 0.63 * pulse) * (1 - 0.79 * abs(k));
        c.fillText("0·1+:-"[(i * 7 + j * 13 + i * j) % 6], u * w, v * h);
      }
    }
    c.globalAlpha = 1;
  }
  function calling(t) {
    const a = voice.getContext("2d"),
      r = voice.width / 2;
    a.clearRect(0, 0, r * 2, r * 2);
    a.save();
    a.translate(r, r);
    a.rotate(-0.46 + 0.2 * sin(0.65 * t));
    for (let j = 0; j < 32; j++) {
      const k = (j / 31) * 2 - 1;
      a.beginPath();
      for (let b = 0; b <= 54; b++) {
        const q = b / 27 - 1,
          edge = Math.sqrt(max(0, 1 - q * q)),
          h =
            k * 0.86 +
            (0.24 * sin(q * 3.4 + t * 2.7 + k * 2) + 0.11 * cos(q * 6 - t * 2.5)) * (1 - k * k);
        a.lineTo(q * r, h * r * edge);
      }
      a.strokeStyle = j % 3 === 0 ? "#fbfcff" : j % 3 === 1 ? "#c2d6ff" : cfg.accent;
      a.globalAlpha = 0.72 + 0.26 * sin(k * 4 + t);
      a.lineWidth = max(0.62, r * 0.024);
      a.stroke();
    }
    a.restore();
    const c = wave.getContext("2d"),
      w = wave.width,
      h = wave.height,
      n = 62;
    c.clearRect(0, 0, w, h);
    c.lineCap = "round";
    c.lineWidth = (0.52 * w) / n;
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n,
        env = pow(sin(PI * u), 0.6),
        beat = 0.16 + 0.8 * pow(0.5 + 0.5 * sin(u * 21 - 4 * t), 1.6);
      const size = (0.018 + env * beat * (0.12 + 0.32 * pow(sin(i * 2.6 + t * 6.3), 2))) * h;
      c.beginPath();
      c.strokeStyle = cos(7 * u - t) > 0 ? "#bec7ff" : cfg.accent;
      c.moveTo(w * u, h * 0.5 - size);
      c.lineTo(w * u, h * 0.5 + size);
      c.stroke();
    }
  }
  const layers = frames.map((f) => Array.from(f.children)),
    checks = all(".pj-sync .pj-done"),
    petals = all(".pj-flower ellipse");
  function draw() {
    currents(time);
    layers[index].forEach((layer, k) => {
      const dx = x * (k ? 7 : -4),
        dy = sin(time * 1.9 + (k ? 1.8 : 0.25)) * (k ? 3 : 2) + y * (k ? 4 : -3);
      layer.style.setProperty("--dy", dy * cfg.depth * 0.01 + "px");
      layer.style.setProperty("--dx", dx * cfg.depth * 0.01 + "px");
    });
    switch (index) {
      case 0:
        calling(time);
        break;
      case 1:
        checks.forEach(
          (el, i) =>
            (el.style.transform = "scale(" + (1 + 0.2 * pow(max(0, sin(time * 4 - i * 1.18)), 5)) + ")"),
        );
        break;
      case 2:
        one(".pj-mark").style.boxShadow = "0 0 0 " + (0.55 + 0.5 * sin(time * 4)) + "cqw var(--haze)";
        break;
      case 3:
        one(".pj-remind svg").style.transform =
          "rotate(" + sin(time * 12) * 10 * pow(max(0, cos(time * 2.6)), 2) + "deg)";
        break;
      case 4:
        one(".pj-hem").style.strokeDashoffset = -time * 6;
        break;
      case 5:
        petals.forEach(
          (e, i) => (e.style.fillOpacity = 0.26 + 0.23 * (1 + cos(time * 3.3 - (i * PI) / 3))),
        );
        break;
    }
  }
  function loop(now) {
    raf = 0;
    if (last && now - last < 32) {
      raf = life.request(loop);
      return;
    }
    const dt = last ? min(0.08, (now - last) * 0.001) : 0;
    last = now;
    time += dt * cfg.speed * 0.01;
    x += (mouseX - x) * 0.14;
    y += (mouseY - y) * 0.14;
    draw();
    raf = life.request(loop);
  }
  function schedule() {
    life.cancel(raf);
    raf = 0;
    last = 0;
    if (!reduced.matches && shown && !document.hidden && !dialog.open) raf = life.request(loop);
  }
  one(".pj-view").onpointermove = (e) => {
    if (reduced.matches || e.pointerType !== "mouse") return;
    const r = scene.getBoundingClientRect();
    mouseX = (2 * (e.clientX - r.left)) / r.width - 1;
    mouseY = min(1, (2 * (e.clientY - r.top)) / r.height - 1);
  };
  one(".pj-view").onpointerleave = () => {
    mouseX = 0;
    mouseY = 0;
  };
  life.on(reduced, "change", schedule);
  life.on(document, "visibilitychange", schedule);
  life
    .intersection(([entry]) => {
      shown = entry.isIntersecting;
      schedule();
    })
    .observe(scene);
  life.resize(resize).observe(root);
  choose(0);
  schedule();
}
