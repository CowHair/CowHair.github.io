const $ = (q) => document.querySelector(q),
  cv = $("canvas"),
  g = cv.getContext("2d"),
  track = $("#track"),
  info = $("#info");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches,
  CH = ".,*/(#%&@",
  COL = ["#C9E6F8", "#FFA24A", "#4F93F5", "#FFD27A", "#63C98A", "#D9B77A"];
const atlas = document.createElement("canvas"),
  a2 = atlas.getContext("2d");
let W,
  H,
  X,
  Y,
  cw,
  ch,
  cols,
  rows,
  Z,
  B,
  T,
  p = 0,
  shown = -2,
  last = performance.now();
function size() {
  const d = Math.min(devicePixelRatio || 1, 1.6);
  W = cv.clientWidth;
  H = cv.clientHeight;
  X = cv.width = (W * d) | 0;
  Y = cv.height = (H * d) | 0;
  const fs = W < 700 ? 5 : 6.5;
  cw = Math.round(fs * 0.62 * d);
  ch = Math.round(fs * d);
  cols = Math.ceil(X / cw);
  rows = Math.ceil(Y / ch);
  Z = new Float32Array(cols * rows);
  B = new Uint8Array(cols * rows);
  T = new Uint8Array(cols * rows);
  atlas.width = cw * 9;
  atlas.height = ch * 6;
  a2.font = "700 " + ch * 1.15 + 'px "IBM Plex Mono",monospace';
  a2.textBaseline = "top";
  COL.forEach((c, r) => {
    a2.fillStyle = c;
    for (let i = 0; i < 9; i++) a2.fillText(CH[i], i * cw, r * ch);
  });
}
const clamp = (x) => Math.min(1, Math.max(0, x)),
  ease = (x) => {
    x = clamp(x);
    return x * x * (3 - 2 * x);
  },
  mix = (a, b, u) => a + (b - a) * u;
function put(k, v, c) {
  if (v > 0.06) {
    B[k] = 1 + Math.min(8, (v * 9) | 0);
    T[k] = c;
  }
}
function area(x, y, r, fn) {
  const c1 = Math.min(cols, ((x + r) / cw + 1) | 0),
    r1 = Math.min(rows, ((y + r) / ch + 1) | 0);
  for (let j = Math.max(0, ((y - r) / ch) | 0); j < r1; j++)
    for (let i = Math.max(0, ((x - r) / cw) | 0); i < c1; i++)
      fn(j * cols + i, i * cw - x, j * ch - y);
}
function model(list, x, y, s, x_, yaw, pitch) {
  const cy = Math.cos(yaw),
    sy = Math.sin(yaw),
    ct = Math.cos(pitch),
    st = Math.sin(pitch);
  const n = (cw / (0.022 * s)) ** 2 * 0.5,
    step = n < 2 ? 1 : n < 5 ? 3 : n < 11 ? 7 : n < 23 ? 13 : 29,
    big = s * 0.022 > cw ? 2 : 1;
  Z.fill(-1e9);
  for (let m = 0; m < list.length; m += step) {
    const q = list[m],
      px = q[0] + q[6] * x_,
      py = q[1] + q[7] * x_,
      pz = q[2] + q[8] * x_;
    const rx = px * cy + pz * sy,
      rz = pz * cy - px * sy,
      ry = py * ct - rz * st,
      dep = py * st + rz * ct,
      per = 16 / (16 - dep);
    const i = ((x + rx * s * per) / cw) | 0,
      j = ((y - ry * s * per) / ch) | 0;
    if (i < 0 || j < 0 || i >= cols - 1 || j >= rows - 1) continue;
    const nx = q[3] * cy + q[5] * sy,
      nz = q[5] * cy - q[3] * sy,
      l =
        Math.abs(
          -0.55 * nx +
            0.55 * (q[4] * ct - nz * st) +
            0.62 * (q[4] * st + nz * ct),
        ) / q.d;
    for (let a = 0; a < big; a++)
      for (let b = 0; b < big; b++) {
        const k = (j + b) * cols + i + a;
        if (Z[k] < dep) {
          Z[k] = dep;
          put(k, 0.15 + l * 0.85, q[9]);
        }
      }
  }
}
