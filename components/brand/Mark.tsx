import './mark.css';

interface MarkProps {
  className?: string;
  /**
   * Assemble the faces on the first page of a visit. Give it to one mark
   * per page, the one a visitor sees first.
   */
  assemble?: boolean;
  /** Assemble the faces whenever an example around the mark is played. */
  replay?: boolean;
  /** Read out by screen readers. Without it the mark is decoration. */
  title?: string;
}

/**
 * The WillieCubed cube, drawn in the current text colour so it takes the ink
 * of wherever it sits. Its geometry matches the generated bare cube asset.
 */
export default function Mark({
  className,
  title,
  assemble,
  replay,
}: MarkProps) {
  return (
    // Cropped to the stroked shape (paths plus half the 48.5 stroke) so the
    // cube's drawn edge is its box edge and lines up with text beside it.
    <svg
      viewBox="54.24 26.78 403.52 435.92"
      className={
        [assemble && 'mark--assemble', replay && 'mark--replay', className]
          .filter(Boolean)
          .join(' ') || undefined
      }
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={48.5}
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title && <title>{title}</title>}
      <path d="M256 51.03L394.51 131L256 210.97L117.49 131Z" />
      <path d="M78.49 198.55L217 278.52L217 438.45L78.49 358.48Z" />
      <path d="M295 278.52L433.51 198.55L433.51 358.48L295 438.45Z" />
    </svg>
  );
}
