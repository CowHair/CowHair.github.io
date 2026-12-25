// Random star positions, so they never line up into columns
const STARS = Array.from({ length: 260 }, () => ({
  x: Math.random(),
  y: Math.random(),
  depth: 1 + Math.floor(Math.random() * 3),
}));

const pts = Object.values(parts).flat();
for (const q of pts) q.d = Math.hypot(q[3], q[4], q[5]);
function frame(now) {
  requestAnimationFrame(frame);
  const bx = track.getBoundingClientRect();
  if (bx.bottom < 0) return;
  const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
  last = now;
  const target =
      clamp((track.offsetTop - bx.top) / (track.offsetHeight - H)) *
      (K.length - 1),
    max = 1.8 * dt;
  p += Math.max(-max, Math.min(max, (target - p) * (1 - Math.exp(-dt / 0.3))));
  const i = Math.min(K.length - 2, p | 0),
    u = ease((p - i - 0.15) / 0.7),
    A = K[i],
    C = K[i + 1];
  const wide = W > 800,
    t = still ? 0 : now / 1000,
    cam = mix(A.st, C.st, u);
  const val = (st) =>
    A.st == st && C.st == st
      ? mix(A.v, C.v, u)
      : A.st == st
        ? A.v
        : C.st == st
          ? C.v
          : 0;
  const cx = X * (wide ? 0.68 : 0.5),
    cy = Y * (wide ? 0.5 : 0.34),
    U = Math.min(X * (wide ? 0.29 : 0.45), Y * (wide ? 0.42 : 0.27));
  const at = (st) => cx + (st - cam) * X * 1.1,
    seen = (st) => Math.abs(st - cam) < 1;
  B.fill(0);
  if (seen(1)) {
    const F = lensFrame(at(1));
    model(
      euc,
      F.x + F.k * 0.9,
      F.y + F.k * (W > 800 ? 0.82 : 0.9),
      F.k * 0.075,
      0,
      0.6 + (p - 3) * 0.6 + Math.sin(t / 4) * 0.15,
      0.2,
    );
  }
  if (seen(2)) hole(at(2), cy, U * 0.27, t * 2 + p * 3, val(2) || 0.14);
  const m = val(3),
    er = U * 0.72;
  if (seen(3)) globe(at(3), cy, er, -1.75 + (p - 9) * 0.55 + t * 0.06);
  // the satellite: hero at the start, then travels alongside, then orbits Earth
  const go = ease(cam),
    ex = A.st == 0 ? mix(A.v, C.st == 0 ? C.v : 0, u) : 0;
  let x = mix(cx, X * (wide ? 0.88 : 0.83), go),
    y = mix(cy, Y * (wide ? 0.18 : 0.1), go) + Math.sin(cam * 6.28) * Y * 0.12;
  const orbit = ease(cam - 2),
    ang = t * 0.35 + p * 1.3;
  x = mix(x, cx + Math.cos(ang) * er * 1.35, orbit);
  y = mix(y, cy + Math.sin(ang) * er * 0.5 - er * 0.55, orbit);
  const full = U / mix(4.4, 5.8, ex),
    small = U * 0.045;
  model(
    pts,
    x,
    y,
    mix(full, small, go),
    ex,
    0.55 + Math.sin(t / 3.5) * 0.25 + p * 0.5,
    0.22 + Math.sin(t / 5) * 0.06,
  );
  g.clearRect(0, 0, X, Y);
  g.fillStyle = "#C9E6F8";
  for (const star of STARS) {
    g.globalAlpha = 0.15 + star.depth * 0.2;
    const x = (((star.x * X - cam * X * 0.12 * star.depth) % X) + X) % X;
    const y = (((star.y * Y - p * Y * 0.02 * star.depth) % Y) + Y) % Y;
    g.fillRect(x, y, star.depth, star.depth);
  }
  g.globalAlpha = 1;
  if (seen(3)) {
    const ex = at(3),
      o = g.createRadialGradient(
        ex - er * 0.3,
        cy - er * 0.3,
        0,
        ex,
        cy,
        er * 1.18,
      );
    o.addColorStop(0, "#123C7A");
    o.addColorStop(0.7, "#081B3D");
    o.addColorStop(0.84, "#04102A");
    o.addColorStop(0.86, "#3E9BFF88");
    o.addColorStop(1, "#3E9BFF00");
    g.fillStyle = o;
    g.beginPath();
    g.arc(ex, cy, er * 1.18, 0, 7);
    g.fill();
  }
  if (seen(1)) survey(at(1), val(1), t);
  for (let k = 0; k < B.length; k++)
    if (B[k])
      g.drawImage(
        atlas,
        (B[k] - 1) * cw,
        T[k] * ch,
        cw,
        ch,
        (k % cols) * cw,
        ((k / cols) | 0) * ch,
        cw,
        ch,
      );
  const near = Math.round(p),
    show = Math.abs(p - near) < 0.38 ? near : -1;
  if (show !== shown) {
    shown = show;
    info.style.opacity = show < 0 ? 0 : 1;
    info.style.pointerEvents = show < 0 ? "none" : "auto";
    if (show >= 0) {
      const k = K[show],
        a = info.querySelector("a");
      info.querySelector("h1").textContent = k.t;
      info.querySelector("p").textContent = k.x;
      a.hidden = !k.l;
      a.href = k.l || "#";
      a.textContent = k.n || "";
    }
  }
}
addEventListener("resize", size);
document.fonts.ready.then(size);
size();
requestAnimationFrame(frame);
