import SectionHeading from '@/components/brand/SectionHeading';
import { buttonClass } from '@/components/site/button-class';

import { system } from '@/lib/brand/system';

export default function ExamplesSection() {
  return (
    <section className="brand-chapter" aria-labelledby="examples">
      <SectionHeading id="examples" level="page">
        Examples
      </SectionHeading>
      <p className="brand-text">
        The colors, type, and spacing, put together twice. Both pages are single
        files that use only the tokens, so they’re safe to copy from.
      </p>
      <div className="brand-grid brand-grid-wide">
        {system.modes.map((mode) => (
          <figure key={mode.key} className="brand-asset brand-example">
            <div className="brand-example-frame">
              <iframe
                src={mode.href}
                title={`${mode.name} example, preview`}
                loading="lazy"
                tabIndex={-1}
                aria-hidden="true"
              />
            </div>
            <figcaption>
              <h3>{mode.name}</h3>
              <p>{mode.summary}</p>
              <p className="brand-downloads">
                <a
                  className={buttonClass({ variant: 'outlined' })}
                  data-control-size="small"
                  href={mode.href}
                >
                  <span className="site-control__surface">
                    Open the {mode.name.toLowerCase()} example
                  </span>
                </a>
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
