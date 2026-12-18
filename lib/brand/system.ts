import systemJson from './system.json';

/**
 * The design system as the brand page renders it. Run `pnpm brand:system` to
 * generate it from the brand system source, so the page never types a role,
 * a size, or a file by hand.
 */
export const system = systemJson;

export type SystemFile = (typeof systemJson.files.system)[number];
