// Faint ASCII Milky Way behind the resume page. Drawn once, and again on resize.
(() => {
  const canvas = document.querySelector(".milkyway");
  const ctx = canvas.getContext("2d");
  const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, y) => {
    const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j;
    const mix = (a, b, t) => a + (b - a) * t * t * (3 - 2 * t);
    return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v);
  };

  function draw() {
    const w = canvas.clientWidth, h = canvas.clientHeight, ratio = Math.min(devicePixelRatio, 2);
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.font = "9px monospace";
    // the band runs from the lower left to the upper right
    const length = Math.hypot(w, h), dx = w / length, dy = -h / length;
    const width = Math.min(w, h) * 0.22 + 60;
    for (let y = 0; y < h; y += 9) {
      for (let x = 0; x < w; x += 7) {
        const along = x * dx + (y - h) * dy;
        const across = x * -dy + (y - h) * dx + (noise(along / 160, 3) - 0.5) * width;
        const band = Math.exp(-((across / width) ** 2));
        const cloud = noise(x / 55, y / 55) * 0.65 + noise(x / 17, y / 17) * 0.35;
        // dark dust lane down the middle
        const dust = Math.exp(-((across / (width * 0.18)) ** 2)) * noise(x / 40 + 9, y / 40);
        const glow = band * cloud * (1 - dust);
        if (hash(x, y) < glow * 0.9) {
          ctx.fillStyle = `rgba(${cloud > 0.6 ? "196,184,230" : "120,150,215"},${0.12 + glow * 0.4})`;
          ctx.fillText(glow > 0.5 ? "+" : glow > 0.3 ? ":" : ".", x, y);
        }
        if (hash(y, x + 7) > 0.994) {
          ctx.fillStyle = `rgba(234,240,255,${0.15 + hash(x + 3, y) * 0.4})`;
          ctx.fillText(hash(x, y + 3) > 0.92 ? "*" : "·", x, y);
        }
      }
    }
  }
  draw();
  addEventListener("resize", draw);
})();
