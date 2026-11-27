import type { ReactNode } from "react";

/*
 * Portal tables (Figma "Subscriptions table" 266:18179 and "Payment history
 * table" 266:18670, "Table cell" component).
 *   desktop (lg and up)  a real <table>: tinted header row, 1px row dividers
 *   mobile               one card per row (Figma "… (cards)"): label at the
 *                        start, value at the end; a "footer" column (the row
 *                        action) spans the card's width at the bottom
 *   tablet               the mobile cards, two per row (derived)
 * With no rows, `emptyMessage` shows in place of the rows (e.g. a filter
 * that matches nothing).
 */

export type DataColumn<Row> = {
  key: string;
  label: string;
  /** Desktop column width, e.g. "25%". */
  width: string;
  render: (row: Row) => ReactNode;
  /** The header text is for screen readers only (empty header in Figma). */
  hideLabel?: boolean;
  /** On the mobile cards, render full width under the other rows. */
  footer?: boolean;
};

export function DataTable<Row>({
  caption,
  columns,
  rows,
  rowKey,
  emptyMessage,
}: {
  /** Accessible name of the table (the section title it sits under). */
  caption: string;
  columns: DataColumn<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  /** Shown when `rows` is empty. Not in Figma; the caller passes approved copy. */
  emptyMessage?: string;
}) {
  const empty = rows.length === 0 && emptyMessage;
  const fields = columns.filter((column) => !column.footer);
  const footers = columns.filter((column) => column.footer);

  return (
    <>
      <div className="hidden overflow-hidden rounded-2xl border border-border-default bg-surface-primary lg:block">
        <table className="w-full table-fixed border-collapse text-start">
          <caption className="sr-only">{caption}</caption>
          <colgroup>
            {columns.map((column) => (
              <col key={column.key} style={{ width: column.width }} />
            ))}
          </colgroup>
          <thead className="bg-surface-subtle">
            <tr className="border-b border-border-subtle">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className="px-md py-1.5 text-start type-body-xs-semibold text-text-tertiary"
                >
                  <span className={column.hideLabel ? "sr-only" : undefined}>{column.label}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {empty && (
              <tr>
                <td colSpan={columns.length} className="px-md py-xl text-center type-body-md-regular text-text-secondary">
                  {emptyMessage}
                </td>
              </tr>
            )}
            {rows.map((row) => (
              <tr key={rowKey(row)} className="border-b border-border-subtle last:border-b-0">
                {columns.map((column) => (
                  <td key={column.key} className="h-[52px] px-md py-sm align-middle">
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {empty && (
        <p className="rounded-2xl border border-border-default bg-surface-primary p-lg text-center type-body-md-regular text-text-secondary lg:hidden">
          {emptyMessage}
        </p>
      )}
      <ul aria-label={caption} hidden={Boolean(empty)} className="grid gap-sm md:grid-cols-2 md:items-start lg:hidden">
        {rows.map((row) => (
          <li key={rowKey(row)} className="rounded-2xl border border-border-default bg-surface-primary p-lg">
            <dl>
              {fields.map((column) => (
                <div key={column.key} className="flex min-h-11 items-center justify-between gap-md py-xs">
                  <dt className="shrink-0 type-body-xs-semibold text-text-tertiary">{column.label}</dt>
                  <dd className="min-w-0 text-end">{column.render(row)}</dd>
                </div>
              ))}
            </dl>
            {footers.map((column) => (
              <div key={column.key} className="pt-sm [&>*]:w-full">
                {column.render(row)}
              </div>
            ))}
          </li>
        ))}
      </ul>
    </>
  );
}
