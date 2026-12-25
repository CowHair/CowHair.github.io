// The top of the Earth at the bottom of the page, turning slowly
(() => {
  const canvas = document.querySelector(".horizon");
  const context = canvas.getContext("2d");
  const chars = ".,:-=+*#%@";
  const colours = { sea: "47,124,235", land: "88,196,116", ice: "220,236,255", dry: "214,180,118" };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width, height, visible = false, timer = null, spin = -1.75;

  function draw() {
    const radius = Math.max(width * 0.55, height * 1.6);
    const cx = width / 2;
    const cy = height * 0.16 + radius;
    const cell = width < 700 ? 5 : 7;
    context.clearRect(0, 0, width, height);

    const glow = context.createRadialGradient(cx, cy, radius * 0.96, cx, cy, radius * 1.07);
    glow.addColorStop(0, "rgba(20,60,130,0.35)");
    glow.addColorStop(0.35, "rgba(70,160,255,0.45)");
    glow.addColorStop(1, "rgba(70,160,255,0)");
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);
    context.fillStyle = "#030a18";
    context.beginPath();
    context.arc(cx, cy, radius, 0, 7);
    context.fill();

    context.font = `700 ${cell + 1}px monospace`;
    context.textBaseline = "top";
    const cos = Math.cos(0.66), sin = Math.sin(0.66);
    for (let y = 0; y < height; y += cell) {
      for (let x = 0; x < width; x += cell * 0.65) {
        const u = (x - cx) / radius, v = (cy - y) / radius;
        const q = u * u + v * v;
        if (q > 1) continue;
        const n = Math.sqrt(1 - q);
        const lat = Math.asin(v * cos + n * sin);
        const lon = Math.atan2(u, n * cos - v * sin) + spin;
        const la = lat * 57.3;
        const lo = ((((lon * 57.3 + 180) % 360) + 360) % 360) - 180;
        const bit = Math.min(239, ((90 - la) / 0.75) | 0) * 480 + (((lo + 180) / 0.75) | 0);
        const isLand = (LAND.charCodeAt(bit >> 3) >> (bit & 7)) & 1;
        const grain = Math.sin(lon * 41 + lat * 17) * Math.sin(lat * 53 - lon * 13);
        let colour = "sea";
        if (isLand) colour = la > 72 ? "ice" : la > 12 && la < 33 && lo > -17 && lo < 60 ? "dry" : "land";
        const light = Math.max(0.25, 1 - Math.abs(u) * 0.8);
        const level = Math.min(1, ((isLand ? 0.75 : 0.42) + grain * 0.18) * light);
        const fade = Math.min(1, (height - y) / (height * 0.3));
        context.fillStyle = `rgba(${colours[colour]},${(0.35 + level * 0.65) * fade})`;
        context.fillText(chars[Math.min(9, (level * 10) | 0)], x, y);
      }
    }
  }

  function resize() {
    const scale = Math.min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    draw();
  }

  // Only animate while it is on screen
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    clearInterval(timer);
    if (visible && !still) timer = setInterval(() => { spin += 0.006; draw(); }, 100);
  }).observe(canvas);
  addEventListener("resize", resize);
  resize();
})();
