// real coastlines (Natural Earth), tilted to show Canada
function globe(x, y, R, spin) {
  const cp = Math.cos(0.66),
    sp = Math.sin(0.66);
  area(x, y, R, (k, dx, dy) => {
    const u = dx / R,
      v = -dy / R,
      q = u * u + v * v;
    if (q > 1) return;
    const n = Math.sqrt(1 - q),
      Yv = v * cp + n * sp,
      z = n * cp - v * sp,
      lat = Math.asin(Yv),
      lon = Math.atan2(u, z) + spin,
      la = lat * 57.3,
      lo = ((((lon * 57.3 + 180) % 360) + 360) % 360) - 180;
    const b =
        Math.min(239, ((90 - la) / 0.75) | 0) * 480 + (((lo + 180) / 0.75) | 0),
      land = (LAND.charCodeAt(b >> 3) >> (b & 7)) & 1;
    const light = clamp(-0.45 * u + 0.4 * v + 0.8 * n),
      grain = Math.sin(lon * 41 + lat * 17) * Math.sin(lat * 53 - lon * 13);
    const ice = la < -63 || la > 74 || (la > 60 && lo > -55 && lo < -20);
    const dry =
      (la > 12 && la < 33 && lo > -17 && lo < 60) ||
      (la > 36 && la < 48 && lo > 55 && lo < 110) ||
      (la < -18 && la > -32 && lo > 115 && lo < 145) ||
      (la > 23 && la < 40 && lo > -118 && lo < -102);
    let c = land ? (ice ? 0 : dry ? 5 : 4) : 2,
      l = (land ? 0.55 + grain * 0.2 : 0.3 + grain * 0.07) * (0.25 + light);
    if (
      Math.sin(lon * 4 + Math.sin(lat * 9 + spin) * 2) +
        Math.sin(lat * 11 + lon * 2) +
        grain * 0.6 >
      1.55
    ) {
      c = 0;
      l = 0.3 + light * 0.5;
    }
    put(k, Math.max(0.12, l), c);
  });
}
