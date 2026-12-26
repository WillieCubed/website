import { Rules } from '@/components/brand/Chapter';

const BASIS = [
  {
    title: 'Foundation',
    text: 'Material Design 3’s color roles.',
  },
  {
    title: 'Additions',
    text: 'Status colors, six chart colors, and the three faces of the WillieCubed brand mark.',
  },
  {
    title: 'Used for',
    text: 'Apps and pages Willie builds, apps that agents build for him, and print such as posters and publications.',
  },
];

/** What the color system is built on, what was added, and what it is for. */
export function ColorBasis() {
  return <Rules items={BASIS} surface="card" />;
}
