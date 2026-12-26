import type { ReactNode } from 'react';

import Icon from '@/components/icons/Icon';

interface VerdictProps {
  /** Whether the drawing is the right way or the wrong way. */
  kind: 'do' | 'dont';
  /** One sentence on what the drawing gets right or wrong. */
  text: string;
  children: ReactNode;
  /** A control that runs the drawing. */
  action?: ReactNode;
}

/** One side of a comparison: a drawing, then Do or Don't and the reason. */
export function Verdict({ kind, text, children, action }: VerdictProps) {
  return (
    <figure className="brand-asset brand-verdict" data-verdict={kind}>
      {children}
      <figcaption>
        <p className="brand-verdict-label">
          <Icon name={kind === 'do' ? 'check' : 'x'} size={18} />
          {kind === 'do' ? 'Do' : 'Don’t'}
        </p>
        <p>{text}</p>
        {action}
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
