import localFont from 'next/font/local';

export const spaceGroteskFont = localFont({
  src: '../../public/fonts/SpaceGrotesk-Latin-Variable.woff2',
  weight: '400 700',
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const dmSansFont = localFont({
  src: '../../public/fonts/DMSans-Latin-Variable.woff2',
  weight: '400 700',
  variable: '--font-dm-sans',
  display: 'swap',
});
