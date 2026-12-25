function hole(x, y, R, t, inc) {
  area(x, y, R * 3.8, (k, dx, dy) => {
    const u = dx / R,
      v = dy / R,
      r = Math.hypot(u, v),
      a = Math.atan2(v, u),
      flat = Math.hypot(u, v / inc);
    if (flat > 1.35 && flat < 3.7 && (v > 0 || r > 1)) {
      const l =
        (1 - (flat - 1.35) / 2.5) *
        (0.72 + 0.28 * Math.sin(flat * 11 + Math.atan2(v / inc, u) * 3 - t)) *
        (1.2 - 0.2 * u);
      put(k, l, l > 0.65 ? 3 : 1);
    } else if (r < 0.98) {
    } else if (r < 1.06) put(k, 1, 3);
    else if (r < (v < 0 ? 1.75 - inc * 0.6 : 1.3))
      put(
        k,
        (1 - (r - 1.06) / 0.65) *
          (0.8 + 0.2 * Math.sin(r * 24 + a * 2 - t)) *
          (1.1 - inc * 0.6),
        1,
      );
  });
}
