import { connection } from 'next/server';

import { daysUntil, sessionCountdown } from '@/lib/home/legislature';

import { CountUp } from './CountUp';

interface SessionCountProps {
  /** The venture whose number morphs between the tile and its detail. */
  id: string;
  animate?: boolean;
}

/**
 * The days left until the Nevada Legislature's next session opens, or until
 * the current one ends, with a caption saying which.
 */
export async function SessionCount({ id, animate = false }: SessionCountProps) {
  // Reading the clock makes this a per-request hole in the static shell,
  // so the number and its phase are right on every visit.
  await connection();
  const { deadline, caption } = sessionCountdown();
  return (
    <>
      <b data-morph={id}>
        <CountUp end={daysUntil(deadline)} animate={animate} />
      </b>
      <span>{caption}</span>
    </>
  );
}
