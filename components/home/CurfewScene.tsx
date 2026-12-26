import type { Picture } from '@/lib/home/ventures';

interface CurfewSceneProps {
  picture: Picture & { alt: string };
  loading: 'eager' | 'lazy';
}

/**
 * Curfew's tile picture: the evening landscape from Curfew's own site filling
 * the tile, with the app's real window rising out of the hills.
 */
export function CurfewScene({ picture, loading }: CurfewSceneProps) {
  return (
    <div className="curfew-scene">
      <div className="landscape" aria-hidden="true">
        <span className="sun" />
        <svg viewBox="0 0 1200 400" preserveAspectRatio="none">
          <path
            className="far"
            d="M-60 254C140 222 260 238 400 226S640 196 780 214 1040 236 1260 204V400H-60Z"
          />
          <path
            className="near"
            d="M-60 316C180 282 330 300 500 290S800 262 960 280 1120 300 1260 288V400H-60Z"
          />
        </svg>
      </div>
      <div className="curfew-window tinted-shadow" data-media="">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={picture.src}
          width={picture.width}
          height={picture.height}
          alt={picture.alt}
          loading={loading}
          decoding="async"
        />
      </div>
    </div>
  );
}
