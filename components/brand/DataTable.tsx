'use client';

import { useId, useMemo, useState } from 'react';

import CopyValue from '@/components/brand/CopyValue';
import Icon from '@/components/icons/Icon';

export interface DataTableColumn {
  key: string;
  label: string;
  /**
   * How a cell is drawn: plain text, a value that copies, a hex chip, a bar
   * as wide as a length, or a corner with a radius.
   */
  kind?: 'text' | 'copy' | 'hex' | 'bar' | 'corner';
  /** Right-aligns the column and sorts it by number. */
  numeric?: boolean;
  /** A long description: it wraps and is left out of sorting. */
  prose?: boolean;
}

export interface DataTableRow {
  /** The group this row belongs to, when the table can be filtered. */
  group?: string;
  values: Record<string, string | number>;
}

interface DataTableProps {
  /** Names the table, on the page and for assistive technology. */
  caption: string;
  /** What one row is, in the plural, for the search field: "roles". */
  noun: string;
  columns: DataTableColumn[];
  rows: DataTableRow[];
  /** Offer the search field. Short tables do without it. */
  searchable?: boolean;
}

interface SortState {
  key: string;
  descending: boolean;
}

interface TableToolsProps {
  caption: string;
  noun: string;
  searchable: boolean;
  query: string;
  onQuery: (query: string) => void;
  groups: string[];
  group: string;
  onGroup: (group: string) => void;
}

function TableTools({
  caption,
  noun,
  searchable,
  query,
  onQuery,
  groups,
  group,
  onGroup,
}: TableToolsProps) {
  return (
    <>
      {searchable && (
        <label className="brand-table-search">
          <Icon name="search" size={16} />
          <span className="sr-only">Search {caption.toLowerCase()}</span>
          <input
            type="search"
            value={query}
            placeholder={`Search ${noun}`}
            onChange={(event) => onQuery(event.target.value)}
          />
        </label>
      )}
      {groups.length > 0 && (
        <div
          className="brand-table-groups"
          role="group"
          aria-label="Filter by group"
        >
          {['', ...groups].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={group === name}
              onClick={() => onGroup(name)}
            >
              {group === name && <Icon name="check" size={14} />}
              {name === '' ? 'All' : name}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

interface HeaderCellProps {
  column: DataTableColumn;
  direction: 'ascending' | 'descending' | undefined;
  onSort: () => void;
}

function HeaderCell({ column, direction, onSort }: HeaderCellProps) {
  return (
    <th
      scope="col"
      data-numeric={column.numeric || undefined}
      aria-sort={direction}
    >
      {column.prose ? (
        column.label
      ) : (
        <button type="button" onClick={onSort}>
          {column.label}
          <span
            className="brand-table-sort"
            data-direction={direction}
            aria-hidden="true"
          >
            <Icon name="chevron-down" size={12} />
          </span>
        </button>
      )}
    </th>
  );
}

interface BodyCellProps {
  column: DataTableColumn;
  value: string | number;
  /** The first cell of a row names the row. */
  heading: boolean;
}

function BodyCell({ column, value, heading }: BodyCellProps) {
  const cell =
    column.kind === 'hex' ? (
      <span className="brand-table-hex">
        <span style={{ backgroundColor: String(value) }} aria-hidden="true" />
        <CopyValue value={String(value)} />
      </span>
    ) : column.kind === 'bar' ? (
      <span className="brand-table-sample">
        <span
          className="brand-table-bar"
          style={{ inlineSize: String(value) }}
          aria-hidden="true"
        />
        {value}
      </span>
    ) : column.kind === 'corner' ? (
      <span className="brand-table-sample">
        <span
          className="brand-table-corner"
          style={{ borderRadius: String(value) }}
          aria-hidden="true"
        />
        {parseFloat(String(value)) > 999 ? 'Fully round' : value}
      </span>
    ) : column.kind === 'copy' ? (
      <CopyValue value={String(value)} />
    ) : (
      value
    );
  return heading ? (
    <th scope="row">{cell}</th>
  ) : (
    <td
      data-numeric={column.numeric || undefined}
      data-prose={column.prose || undefined}
    >
      {cell}
    </td>
  );
}

/**
 * The brand's table. Its name, a search field, and a filter by group share
 * one row above it, the column headers sort, and values that get pasted elsewhere copy on press.
 * A long table is split by its groups, never by length.
 */
export default function DataTable({
  caption,
  noun,
  columns,
  rows,
  searchable = true,
}: DataTableProps) {
  const id = useId();
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('');
  const [sort, setSort] = useState<SortState | undefined>(undefined);
  const groups = useMemo(
    () => [...new Set(rows.flatMap((row) => (row.group ? [row.group] : [])))],
    [rows]
  );

  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matches = rows.filter(
      (row) =>
        (group === '' || row.group === group) &&
        (needle === '' ||
          Object.values(row.values).some((value) =>
            String(value).toLowerCase().includes(needle)
          ))
    );
    if (!sort) return matches;
    const column = columns.find((item) => item.key === sort.key);
    const sorted = [...matches].sort((a, b) => {
      const left = a.values[sort.key];
      const right = b.values[sort.key];
      return column?.numeric
        ? parseFloat(String(left)) - parseFloat(String(right))
        : String(left).localeCompare(String(right), undefined, {
            numeric: true,
          });
    });
    return sort.descending ? sorted.reverse() : sorted;
  }, [rows, columns, query, group, sort]);

  function toggleSort(key: string) {
    setSort((current) =>
      current?.key !== key
        ? { key, descending: false }
        : current.descending
          ? undefined
          : { key, descending: true }
    );
  }

  return (
    <div className="brand-table">
      <div className="brand-table-head">
        <p id={`${id}-caption`} className="brand-table-caption">
          {caption}
        </p>
        {(searchable || groups.length > 0) && (
          <TableTools
            caption={caption}
            noun={noun}
            searchable={searchable}
            query={query}
            onQuery={setQuery}
            groups={groups}
            group={group}
            onGroup={setGroup}
          />
        )}
      </div>
      <div
        className="brand-table-scroll scroller"
        tabIndex={0}
        role="region"
        aria-labelledby={`${id}-caption`}
      >
        <table aria-labelledby={`${id}-caption`}>
          <thead>
            <tr>
              {columns.map((column) => (
                <HeaderCell
                  key={column.key}
                  column={column}
                  direction={
                    sort?.key !== column.key
                      ? undefined
                      : sort.descending
                        ? 'descending'
                        : 'ascending'
                  }
                  onSort={() => toggleSort(column.key)}
                />
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((row) => (
              <tr key={String(row.values[columns[0].key])}>
                {columns.map((column, index) => (
                  <BodyCell
                    key={column.key}
                    column={column}
                    value={row.values[column.key]}
                    heading={index === 0}
                  />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 && (
          <p className="brand-table-empty">
            No {noun} match. Clear the search or pick another group.
          </p>
        )}
      </div>
    </div>
  );
}
