// Derived colors: status roles and chart series from Material tonal palettes,
// so they follow the same tone structure as the hand-tuned roles.
import {
  Hct,
  TonalPalette,
  argbFromHex,
  hexFromArgb,
} from '@material/material-color-utilities';

import { chartSeeds, cube, palette, roles, statusSeeds } from './source.mjs';

const tonal = (hex, minChroma = 0) => {
  const hct = Hct.fromInt(argbFromHex(hex));
  return TonalPalette.fromHueAndChroma(
    hct.hue,
    Math.max(hct.chroma, minChroma)
  );
};

/**
 * Status roles and chart series as palette tokens. Each call returns
 * `tokens` (name -> hex, named family-tone) and `roles` (name -> [light
 * token, dark token, use]).
 */
function derived() {
  const tokens = {};
  const ref = (family, p, t) => {
    const name = `${family}-${t}`;
    tokens[name] = hexFromArgb(p.tone(t));
    return name;
  };
  const out = {};
  for (const [name, { seed, use }] of Object.entries(statusSeeds)) {
    // Keep enough chroma for a status to read as its hue in both schemes.
    const p = tonal(seed, 36);
    out[name] = [ref(name, p, 40), ref(name, p, 80), use];
    // Tone 99, not 100: no role is pure white.
    out[`on-${name}`] = [
      ref(name, p, 99),
      ref(name, p, 20),
      `Text on ${name}.`,
    ];
    out[`${name}-container`] = [
      ref(name, p, 90),
      ref(name, p, 30),
      `${name[0].toUpperCase()}${name.slice(1)} messages and badges.`,
    ];
    out[`on-${name}-container`] = [
      ref(name, p, 10),
      ref(name, p, 90),
      `Text on ${name}-container.`,
    ];
  }
  // Alternate tones so neighboring series differ in lightness, not only hue.
  const light = [38, 54, 38, 54, 38, 54];
  const dark = [82, 66, 82, 66, 82, 66];
  const chart = chartSeeds.map(([name, hex], i) => {
    const p = tonal(hex);
    return [
      `chart-${i + 1}`,
      name,
      ref(name, p, light.at(i)),
      ref(name, p, dark.at(i)),
    ];
  });
  for (const [name, hex] of Object.entries(tokens))
    if (palette[name] !== undefined && palette[name] !== hex)
      throw new Error(`Palette token ${name} has two values`);
  return { tokens, roles: out, chart };
}

/** Every palette token, hand-tuned and derived, as name -> hex. */
export function paletteTokens() {
  return { ...palette, ...derived().tokens };
}

/** Every color role as name -> [light palette token, dark token, use]. */
export function roleRefs() {
  const { roles: status, chart } = derived();
  return {
    ...roles,
    ...status,
    ...Object.fromEntries(
      chart.map(([key, name, light, dark]) => [
        key,
        [light, dark, `Chart series ${key.slice(6)} (${name}).`],
      ])
    ),
    ...Object.fromEntries(
      Object.entries(cube).map(([k, [l, d]]) => [
        k,
        [l, d, 'A face of the WillieCubed brand mark.'],
      ])
    ),
  };
}

const resolve = (entries) => {
  const tokens = paletteTokens();
  return Object.fromEntries(
    Object.entries(entries).map(([name, [light, dark, use]]) => {
      for (const token of [light, dark])
        if (tokens[token] === undefined)
          throw new Error(
            `${name} points to an unknown palette token: ${token}`
          );
      return [name, [tokens[light], tokens[dark], use]];
    })
  );
};

/** success, warning, info as the four Material roles each, [light, dark]. */
export function statusRoles() {
  return resolve(derived().roles);
}

/** Categorical chart colors, [light, dark], readable on surface in each. */
export function chartColors() {
  const tokens = paletteTokens();
  return derived().chart.map(([key, name, light, dark]) => [
    key,
    name,
    tokens[light],
    tokens[dark],
  ]);
}

/** Every color role the system exposes, as name -> [light, dark, use]. */
export function allRoles() {
  return resolve(roleRefs());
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
