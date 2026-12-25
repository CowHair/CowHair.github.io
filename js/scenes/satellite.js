// bus panels: front (+z), ribbed gold sides, radiator on the back
rect("bus", [0, 0, 1], [0.9, 0, 0], [0, 0.9, 0], [0, 0, 1], [0, 0, 1.2], 0);
rect("rad", [0, 0, -1], [0.9, 0, 0], [0, 0.9, 0], [0, 0, -1], [0, 0, -1.6], 0);
for (const s of [-1, 1]) {
  rect(
    "bus",
    [s * 0.9, 0, 0],
    [0, 0.9, 0],
    [0, 0, 1],
    [s, 0, 0],
    [s * 1.2, 0, 0],
    3,
  );
  rect(
    "bus",
    [0, s * 0.9, 0],
    [0.9, 0, 0],
    [0, 0, 1],
    [0, s, 0],
    [0, s * 1.2, 0],
    3,
  );
  for (let y = -0.6; y <= 0.6; y += 0.3)
    rect(
      "bus",
      [s * 0.93, y, 0],
      [0, 0.025, 0],
      [0, 0, 0.9],
      [s, 0.6, 0],
      [s * 1.2, 0, 0],
      0,
    );
}
// four solar wings in an X, each 2 x 3 panels on a truss
for (let q = 0; q < 4; q++) {
  const a = 0.785 + q * 1.571,
    d = [Math.cos(a), Math.sin(a), 0],
    w = [-d[1], d[0], 0],
    off = d.map((x) => x * 1.3),
    col = q % 2 ? 1 : 2;
  const pt = (r, s) => at([0, 0, 0], d, r, w, s);
  for (let r = 1.15; r < 4.45; r += D) {
    add("sun", pt(r, 0.05), [0, 0, 1], off, 0);
    add("sun", pt(r, -0.05), [0, 0, 1], off, 0);
    add("sun", pt(r, 0.05 * Math.sin(r * 25)), [0, 0, 1], off, 3);
  }
  for (let i = 0; i < 3; i++)
    for (const s of [-0.39, 0.39])
      rect(
        "sun",
        pt(2.15 + i * 0.85, s),
        d.map((x) => x * 0.4),
        w.map((x) => x * 0.31),
        [0, 0, 1],
        off,
        col,
        3,
      );
}
// payload: front telescope with baffle rings and lens
for (const r of [0.62, 0.52])
  tube("tel", [0, 0, 1], 2, r, r, 0, r > 0.6 ? 0.15 : 0.45, [0, 0, 2.2], 0);
for (let r = 0; r < 0.5; r += D)
  for (let t = 0; t < 6.283; t += D / Math.max(r, 0.05))
    add(
      "tel",
      [r * Math.cos(t), r * Math.sin(t), 1.3 - 0.35 * r * r],
      [Math.cos(t) * r, Math.sin(t) * r + 0.3, 0.7],
      [0, 0, 2.2],
      r < 0.3 ? 2 : 0,
    );
// top deck, mast, small dish antenna, instruments and whip
tube("ant", [0, 0.9, 0], 1, 0.45, 0.45, 0, 0.42, [0, 1.6, 0], 0);
tube("ant", [0, 1.32, 0], 1, 0.14, 0.1, 0, 0.6, [0, 1.6, 0], 3);
box("ant", [-0.38, 1.9, 0], [0.24, 0.15, 0.2], [0, 1.6, 0], 0);
tube("ant", [0.3, 2.15, 0], 2, 0.14, 0.34, -0.2, 0.35, [0, 1.6, 0], 0);
for (let r = 0; r < 0.34; r += D)
  for (let t = 0; t < 6.283; t += D / Math.max(r, 0.05))
    add(
      "ant",
      [0.3 + r * Math.cos(t), 2.15 + r * Math.sin(t), 0.35],
      [0, 0, 1],
      [0, 1.6, 0],
      0,
    );
tube("ant", [0, 2.2, 0], 1, 0.025, 0.025, 0, 0.6, [0, 1.6, 0], 0);
for (const y of [2.55, 2.7])
  box("ant", [0, y, 0], [0.18, 0.012, 0.012], [0, 1.6, 0], 3);
// bottom: propulsion module and nozzles
tube("prop", [0, -0.9, 0], 1, 0.42, 0.42, -0.7, 0, [0, -1.5, 0], 0);
for (const x of [-0.22, 0.22])
  tube("prop", [x, -1.6, 0], 1, 0.13, 0.05, -0.2, 0, [0, -1.8, 0], 3);
// internals
box("cpu", [0.45, 0.4, 0.45], [0.3, 0.3, 0.15], [0.8, 0.7, 0.5], 2);
box("bat", [-0.45, -0.5, 0.45], [0.35, 0.25, 0.2], [-0.8, -0.7, 0.5], 1);
for (let a = 0; a < 3; a++) {
  const c = [-0.45, 0.45, -0.2];
  tube("rw", c, a, 0.26, 0.26, -0.05, 0.05, [-0.9, 0.8, 0], 0);
}
tube("star", [0.95, 0.45, -0.5], 0, 0.12, 0.22, 0, 0.5, [1.8, 0.6, -0.4], 0);
