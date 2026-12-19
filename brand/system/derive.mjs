// Derived colors: status roles and chart series from Material tonal palettes,
// so they follow the same tone structure as the hand-tuned roles.
import {
  Hct,
  TonalPalette,
  argbFromHex,
  hexFromArgb,
} from '@material/material-color-utilities';

import { chartSeeds, cube, roles, statusSeeds } from './source.mjs';

const palette = (hex, minChroma = 0) => {
  const hct = Hct.fromInt(argbFromHex(hex));
  return TonalPalette.fromHueAndChroma(
    hct.hue,
    Math.max(hct.chroma, minChroma)
  );
};
const tone = (p, t) => hexFromArgb(p.tone(t));

/** success, warning, info as the four Material roles each, [light, dark]. */
export function statusRoles() {
  const out = {};
  for (const [name, { use }] of Object.entries(statusSeeds)) {
    // Keep enough chroma for a status to read as its hue in both schemes.
    const p = palette(statusSeeds[name].seed, 36);
    out[name] = [tone(p, 40), tone(p, 80), use];
    // Tone 99, not 100: no role is pure white.
    out[`on-${name}`] = [tone(p, 99), tone(p, 20), `Text on ${name}.`];
    out[`${name}-container`] = [
      tone(p, 90),
      tone(p, 30),
      `${name[0].toUpperCase()}${name.slice(1)} messages and badges.`,
    ];
    out[`on-${name}-container`] = [
      tone(p, 10),
      tone(p, 90),
      `Text on ${name}-container.`,
    ];
  }
  return out;
}

/** Categorical chart colors, [light, dark], readable on surface in each. */
export function chartColors() {
  // Alternate tones so neighbors differ in lightness, not only hue.
  const light = [38, 54, 38, 54, 38, 54];
  const dark = [82, 66, 82, 66, 82, 66];
  return chartSeeds.map(([name, hex], i) => {
    const p = palette(hex);
    return [`chart-${i + 1}`, name, tone(p, light.at(i)), tone(p, dark.at(i))];
  });
}

/** Every color role the system exposes, as name -> [light, dark, use]. */
export function allRoles() {
  const chart = Object.fromEntries(
    chartColors().map(([key, name, light, dark]) => [
      key,
      [light, dark, `Chart series ${key.slice(6)} (${name}).`],
    ])
  );
  const cubeRoles = Object.fromEntries(
    Object.entries(cube).map(([k, [l, d]]) => [
      k,
      [l, d, 'A face of the cube mark.'],
    ])
  );
  return { ...roles, ...statusRoles(), ...chart, ...cubeRoles };
}

/** WCAG relative-luminance contrast ratio between two hex colors. */
export function contrast(a, b) {
  const lum = (hex) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}
