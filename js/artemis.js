// ASCII Artemis (SLS Block 1 with Orion) launching behind the experience list.
// Sizes are in metres, measured upwards from the engine nozzles.
(() => {
  const section = document.getElementById("experience");
  section.insertAdjacentHTML("afterbegin", `<div class="launch" aria-hidden="true"><canvas></canvas></div>`);
  const canvas = section.querySelector(".launch canvas");
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CW = 4.6, CH = 7.6; // character cell in pixels
  const RAMP = ".:-=+*#%@";
  let w, h, visible = false, last = 0;

  const hash = (n) => { const s = Math.sin(n * 91.7) * 43758.5; return s - Math.floor(s); };
  const clamp = (n) => Math.max(0, Math.min(1, n));
  // Light from the upper left on a round body; u runs from -1 to 1 across it
  const round = (u) => clamp(0.25 + 0.75 * (-0.5 * u + 0.85 * Math.sqrt(1 - u * u)));

  // Core stage, upper stage and Orion: [from, to, radius at bottom, radius at top, colour]
  const STACK = [
    [0, 4, 4.4, 4.2, "216,219,228"],   // engine section
    [4, 65, 4.2, 4.2, "226,128,52"],   // orange core stage
    [65, 74, 4.2, 2.6, "226,128,52"],  // stage adapter
    [74, 78, 2.6, 2.6, "232,235,242"], // upper stage
    [78, 81, 2.6, 2.8, "200,204,214"],
    [81, 87, 2.8, 2.6, "232,235,242"], // Orion service module fairing
    [87, 90, 2.6, 0.9, "170,176,190"], // crew capsule
    [90, 96, 0.8, 0.8, "232,235,242"], // launch abort motor
    [96, 98, 0.8, 0.2, "232,235,242"],
  ];

  function corePixel(x, y) {
    for (const [a, b, r0, r1, c] of STACK) {
      if (y < a || y >= b) continue;
      const r = r0 + ((r1 - r0) * (y - a)) / (b - a);
      if (Math.abs(x) <= r) return [c, round(x / r)];
    }
    // RS-25 engine bells below the core
    if (y < 0 && y > -4) for (const e of [-2.6, 0, 2.6])
      if (Math.abs(x - e) < 0.7 - y * 0.18) return ["150,156,170", 0.6];
    return null;
  }

  // One solid rocket booster, x measured from its own centre line
  function boosterPixel(x, y) {
    const r = y < -1 ? 0 : y < 3 ? 2.6 - y * 0.25 : y < 47 ? 1.9 : y < 54 ? (1.9 * (54 - y)) / 7 : 0;
    if (Math.abs(x) > r) return null;
    const band = (y > 12 && y < 13.5) || (y > 29 && y < 30.5) || (y > 45.5 && y < 47);
    return [band ? "120,126,140" : "236,238,244", round(x / r)];
  }

  function put(col, row, color, light, alpha = 1) {
    ctx.fillStyle = `rgba(${color},${alpha})`;
    ctx.fillText(RAMP[Math.min(RAMP.length - 1, Math.floor(light * RAMP.length))], col * CW, row * CH);
  }

  // Draws a shape given in metres, placed with its origin at screen point (ox, oy)
  function shape(fn, ox, oy, scale, halfWidth, low, high) {
    for (let row = Math.floor((oy - high * scale) / CH); row <= (oy - low * scale) / CH; row++) {
      if (row < 0 || row * CH > h) continue;
      for (let col = Math.floor((ox - halfWidth * scale) / CW); col <= (ox + halfWidth * scale) / CW; col++) {
        const hit = fn(((col + 0.5) * CW - ox) / scale, (oy - (row + 0.5) * CH) / scale);
        if (hit) put(col, row, hit[0], hit[1]);
      }
    }
  }

  function flame(x, y, length, width, time) {
    for (let row = 0; row * CH < length; row++) {
      const t = (row * CH) / length;
      const half = width * (0.6 + t * 1.6) * (1 - t * 0.5);
      for (let c = -Math.ceil(half / CW); c <= half / CW; c++) {
        const noise = hash(row * 13 + c * 7 + Math.floor(time / 70));
        if (noise < t * 0.7) continue;
        const hot = 1 - t - Math.abs((c * CW) / (half + 1)) * 0.4;
        const color = hot > 0.55 ? "255,246,214" : hot > 0.25 ? "255,176,66" : "214,86,40";
        put(Math.round(x / CW) + c, Math.round(y / CH) + row, color, clamp(hot + noise * 0.3), 1 - t * 0.6);
      }
    }
  }

  function smoke(x, ground, amount, scale, time) {
    for (let i = 0; i < 70; i++) {
      const side = i % 2 ? 1 : -1;
      const spread = hash(i) * 75 * amount * scale;
      const px = x + side * spread + Math.sin(time / 900 + i) * 3;
      const py = ground - hash(i + 5) * 16 * scale * (1 - spread / (90 * scale));
      const size = (2 + hash(i + 9) * 5) * scale * amount;
      for (let dy = -size; dy <= size; dy += CH)
        for (let dx = -size; dx <= size; dx += CW) {
          const d = Math.hypot(dx, dy) / (size + 1);
          if (d < 1) put(Math.round((px + dx) / CW), Math.round((py + dy) / CH), "150,162,192", (1 - d) * 0.55, 0.6);
        }
    }
  }

  function draw(time) {
    const rect = section.getBoundingClientRect();
    // 0 = on the pad, 1 = end of the experience section
    const p = clamp(-rect.top / (rect.height - innerHeight));
    const climb = clamp((p - 0.12) / 0.88);
    const rocketHeight = Math.min(h * 0.62, 600);
    const scale = rocketHeight / 102;
    const x = w > 900 ? w * 0.82 : w * 0.78;
    const base = h * 0.86 - climb * h * 0.12; // engines, on screen
    const ground = h * 0.86 + 5 * scale + climb * h * 1.3; // falls away
    ctx.clearRect(0, 0, w, h);
    const t = still ? 0 : time;

    // stars streaming past as the rocket climbs
    for (let i = 0; i < 70; i++)
      put(Math.floor((hash(i) * w) / CW), Math.floor(((hash(i + 40) * h + p * h * (0.5 + hash(i + 80))) % h) / CH), "150,170,220", 0.05, 0.7);

    // launch tower and pad
    if (ground - rocketHeight < h) {
      const tower = (tx, y) => {
        if (y < -6 || y > 108) return null;
        const inTower = tx > -22 && tx < -14;
        const arm = tx >= -14 && tx < -7 && (Math.abs(y - 40) < 0.8 || Math.abs(y - 76) < 0.8) && p < 0.1;
        const pad = y < -3 && Math.abs(tx) < 30;
        if (pad) return ["100,112,145", 0.5];
        if (arm) return ["130,142,175", 0.45];
        if (inTower) return ["110,122,155", tx < -20.5 || tx > -15.5 || y % 8 < 1.2 ? 0.6 : 0.05];
        return null;
      };
      shape(tower, x, ground - 5 * scale, scale, 30, -6, 108);
    }

    const thrust = clamp(p / 0.12);
    if (thrust > 0) smoke(x, ground, clamp(p * 5), scale, t);

    // boosters drop away near the end of the climb
    const sep = clamp((p - 0.68) / 0.32);
    for (const side of [-1, 1]) {
      const bx = x + side * (6.2 + sep * 16) * scale;
      const by = base + sep * sep * h * 0.55;
      if (thrust > 0 && sep === 0) flame(bx, by + 2 * scale, rocketHeight * 0.55 * thrust, 2.4 * scale, t + side * 100);
      ctx.save();
      ctx.translate(bx, by - 27 * scale);
      ctx.rotate(side * sep * 0.35);
      ctx.translate(-bx, -(by - 27 * scale));
      shape(boosterPixel, bx, by, scale, 2.8, -1, 54);
      ctx.restore();
    }
    if (thrust > 0) flame(x, base + 4 * scale, rocketHeight * 0.35 * thrust, 3.2 * scale, t);
    shape(corePixel, x, base, scale, 4.8, -4, 98);
  }

  function resize() {
    const ratio = Math.min(devicePixelRatio, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.font = `700 ${CH}px "Space Mono", monospace`;
    ctx.textBaseline = "top";
  }

  function frame(time) {
    if (!visible) return;
    if (time - last > 33) { draw(time); last = time; }
    requestAnimationFrame(frame);
  }

  new IntersectionObserver(([entry]) => {
    const was = visible;
    visible = entry.isIntersecting;
    if (visible && !was) { resize(); requestAnimationFrame(frame); }
  }).observe(section);
  addEventListener("resize", resize);
})();
