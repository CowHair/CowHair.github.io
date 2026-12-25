// Building blocks for the 3D models made of points
// x right, y up, z toward viewer. Colours: 0 metal, 1 copper cells, 2 blue cells, 3 gold foil
const parts = {},
  D = 0.022;
function add(id, p, n, off, c) {
  (parts[id] = parts[id] || []).push([...p, ...n, ...off, c]);
}
const at = (c, u, i, v, j) => c.map((x, k) => x + u[k] * i + v[k] * j);
function rect(id, c, u, v, n, off, col, edge = col) {
  const du = D / Math.hypot(...u),
    dv = D / Math.hypot(...v);
  for (let i = -1; i <= 1; i += du)
    for (let j = -1; j <= 1; j += dv) {
      const b = Math.abs(i) > 0.93 || Math.abs(j) > 0.93;
      add(id, at(c, u, i, v, j), n, off, b ? edge : col);
    }
}
function box(id, c, h, off, col) {
  for (let a = 0; a < 3; a++)
    for (const s of [-1, 1]) {
      const n = [0, 0, 0],
        u = [0, 0, 0],
        v = [0, 0, 0],
        d = c.slice();
      n[a] = s;
      d[a] += s * h[a];
      u[(a + 1) % 3] = h[(a + 1) % 3];
      v[(a + 2) % 3] = h[(a + 2) % 3];
      rect(id, d, u, v, n, off, col);
    }
}
// tube or cone along axis a, from s0 to s1
function tube(id, c, a, r0, r1, s0, s1, off, col) {
  for (let s = s0; s <= s1; s += D) {
    const f = (s - s0) / (s1 - s0),
      r = r0 + (r1 - r0) * f;
    for (let t = 0; t < 6.283; t += D / Math.max(r, 0.05)) {
      const n = [0, 0, 0],
        p = c.slice();
      n[(a + 1) % 3] = Math.cos(t);
      n[(a + 2) % 3] = Math.sin(t);
      p[a] += s;
      p[(a + 1) % 3] += r * n[(a + 1) % 3];
      p[(a + 2) % 3] += r * n[(a + 2) % 3];
      add(id, p, n, off, f < 0.04 || f > 0.96 ? 3 : col);
    }
  }
}
