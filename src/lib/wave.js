/*
 * Builds an SVG path for a soft, slightly irregular wave. Two sine waves
 * of different frequency are layered so the line feels hand drawn rather
 * than mechanical. Used by the hero waves, dividers and footer.
 */
export function wavePath({
  width = 1440,
  height = 120,
  amp = 14,
  freq = 2.2,
  phase = 0,
  wobble = 0.45,
  points = 90,
} = {}) {
  const mid = height / 2;
  let d = "";

  for (let i = 0; i <= points; i += 1) {
    const t = i / points;
    const x = t * width;
    const y =
      mid +
      Math.sin(t * Math.PI * 2 * freq + phase) * amp +
      Math.sin(t * Math.PI * 2 * freq * 2.3 + phase * 1.7 + 1.3) * amp * wobble * 0.5;

    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(2)}`;
  }

  return d;
}
