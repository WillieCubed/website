import type { ReactNode } from 'react';

import CopyValue from '@/components/brand/CopyValue';

interface ReferenceTableProps {
  /** Names the table for assistive technology and labels it on the page. */
  caption: string;
  columns: string[];
  /** Each row's first cell is its header. */
  rows: ReactNode[][];
}

/**
 * A table of exact values for looking things up. It scrolls inside its own
 * card when a window is too narrow for its columns.
 */
export default function ReferenceTable({
  caption,
  columns,
  rows,
}: ReferenceTableProps) {
  return (
    <div
      className="brand-table scroller"
      tabIndex={0}
      role="region"
      aria-label={caption}
    >
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, row) => (
            <tr key={row}>
              {cells.map((cell, index) =>
                index === 0 ? (
                  <th key={index} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={index}>{cell}</td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface HexCellProps {
  value: string;
}

/** A hex value beside a chip of its color. */
export function HexCell({ value }: HexCellProps) {
  return (
    <span className="brand-table-hex">
      <span style={{ backgroundColor: value }} aria-hidden="true" />
      <CopyValue value={value} />
    </span>
  );
}
