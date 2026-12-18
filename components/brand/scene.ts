import type { CSSProperties } from 'react';

import { system } from '@/lib/brand/system';

type Scheme = keyof typeof system.schemes;

/**
 * Every color role of one scheme as --scene-<role> custom properties. The
 * site's tokens resolve once at the root, so an example that has to show a
 * particular scheme carries that scheme's values with it.
 */
export function sceneVars(scheme: Scheme): CSSProperties {
  return Object.fromEntries(
    Object.entries(system.schemes[scheme]).map(([role, value]) => [
      `--scene-${role}`,
      value,
    ])
  );
}

/** The same values, with the scheme set so native controls match. */
export function sceneColors(scheme: Scheme): CSSProperties {
  return { colorScheme: scheme, ...sceneVars(scheme) };
}
