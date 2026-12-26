import type { ReactNode } from 'react';

import Icon from '@/components/icons/Icon';

interface VerdictProps {
  /** Whether the drawing is the right way or the wrong way. */
  kind: 'do' | 'dont';
  /**
   * The guideline, worded so it applies to any interface. The drawing is one
   * case of it, so never name the drawing’s own contents (“the card”, “the day”).
   */
  text: string;
  children: ReactNode;
}

/** One side of a comparison: a drawing, then Do or Don't and the reason. */
export function Verdict({ kind, text, children }: VerdictProps) {
  return (
    <figure className="brand-asset brand-verdict" data-verdict={kind}>
      {children}
      <figcaption>
        <p className="brand-verdict-label">
          <Icon name={kind === 'do' ? 'check' : 'x'} size={18} />
          {kind === 'do' ? 'Do' : 'Don’t'}
        </p>
        <p>{text}</p>
      </figcaption>
    </figure>
  );
}

interface VerdictPairProps {
  children: ReactNode;
}

/** A right way and a wrong way, side by side where both fit. */
export function VerdictPair({ children }: VerdictPairProps) {
  return <div className="brand-verdicts">{children}</div>;
}
