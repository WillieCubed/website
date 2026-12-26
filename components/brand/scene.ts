import type { CSSProperties } from 'react';

import { system } from '@/lib/brand/system';

type Scheme = keyof typeof system.schemes;

/**
 * Every color role and shadow of one scheme as --scene-<name> properties. The
 * site's tokens resolve once at the root, so an example that has to show a
 * particular scheme carries that scheme's values with it.
 */
export function sceneVars(scheme: Scheme): CSSProperties {
  return Object.fromEntries(
    [
      ...Object.entries(system.schemes[scheme]),
      ...system.shadows.map((step) => [`shadow-${step.name}`, step[scheme]]),
      ['shadow-none', 'none'],
      ['shadow-near', system.shadowNear[scheme]],
      ['scrim', system.scrim],
    ].map(([name, value]) => [`--scene-${name}`, value])
  );
}

/** The same values, with the scheme set so native controls match. */
export function sceneColors(scheme: Scheme): CSSProperties {
  return { colorScheme: scheme, ...sceneVars(scheme) };
}
