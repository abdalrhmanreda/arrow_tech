"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Icon from "@/components/ui/Icon";

export interface DataColumn<T> {
  id: string;
  header: string;
  cell: (row: T) => ReactNode;
  /** Makes the column sortable. Return undefined for rows with no value; they sort last. */
  sortValue?: (row: T) => string | number | undefined;
}

type SortState = { id: string; dir: "asc" | "desc" } | null;

interface DataTableProps<T extends { id: string }> {
  columns: DataColumn<T>[];
  /** Rows after search and filtering. Sorting and paging happen here. */
  rows: T[];
  loading: boolean;
  selectedIds: string[];
  onSelectedChange: (ids: string[]) => void;
  rowLabel: (row: T) => string;
  /** Plural noun used in accessible labels, for example "messages". */
  noun: string;
  rowActions: (row: T) => ReactNode;
  empty: ReactNode;
  /** Changing this value returns the table to page one. */
  resetKey?: string;
  pageSize?: number;
}

/** Sortable, selectable, paginated table. When its container is narrower than 900px each row becomes a labelled card. */
export default function DataTable<T extends { id: string }>({
  columns,
  rows,
  loading,
  selectedIds,
  onSelectedChange,
  rowLabel,
  noun,
  rowActions,
  empty,
  resetKey,
  pageSize = 10,
}: DataTableProps<T>) {
  const [sort, setSort] = useState<SortState>(null);
  const [page, setPage] = useState(1);

  useEffect(() => setPage(1), [resetKey]);

  const sorted = useMemo(() => {
    const column = sort ? columns.find((c) => c.id === sort.id) : undefined;
    if (!sort || !column?.sortValue) return rows;
    const getValue = column.sortValue;
    const direction = sort.dir === "asc" ? 1 : -1;

    return [...rows].sort((a, b) => {
      const va = getValue(a);
      const vb = getValue(b);
      if (va === undefined && vb === undefined) return 0;
      if (va === undefined) return 1;
      if (vb === undefined) return -1;
      const result =
        typeof va === "number" && typeof vb === "number"
          ? va - vb
          : String(va).localeCompare(String(vb), undefined, { sensitivity: "base" });
      return result * direction;
    });
  }, [rows, sort, columns]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageRows = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const rangeStart = sorted.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const rangeEnd = Math.min(currentPage * pageSize, sorted.length);

  const selectedCount = rows.filter((row) => selectedIds.includes(row.id)).length;
  const allSelected = rows.length > 0 && selectedCount === rows.length;
  const someSelected = selectedCount > 0 && !allSelected;

  const sortableColumns = columns.filter((c) => c.sortValue);

  // Header buttons cycle ascending, descending, then back to the default order.
  const cycleSort = (id: string) => {
    setPage(1);
    setSort((prev) => {
      if (!prev || prev.id !== id) return { id, dir: "asc" };
      if (prev.dir === "asc") return { id, dir: "desc" };
      return null;
    });
  };

  const toggleOne = (id: string) =>
    onSelectedChange(selectedIds.includes(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id]);

  const sortSelectValue = sort ? `${sort.id}:${sort.dir}` : "";

  return (
    <>
      {sortableColumns.length > 0 ? (
        <div className="data-sort-mobile">
          <label className="sr-only" htmlFor="data-sort-select">
            Sort {noun}
          </label>
          <select
            id="data-sort-select"
            className="input"
            value={sortSelectValue}
            onChange={(e) => {
              const [id, dir] = e.target.value.split(":");
              setPage(1);
              setSort(id ? { id, dir: dir as "asc" | "desc" } : null);
            }}
          >
            <option value="">Sort: default order</option>
            {sortableColumns.flatMap((c) => [
              <option key={`${c.id}:asc`} value={`${c.id}:asc`}>
                Sort: {c.header} (ascending)
              </option>,
              <option key={`${c.id}:desc`} value={`${c.id}:desc`}>
                Sort: {c.header} (descending)
              </option>,
            ])}
          </select>
        </div>
      ) : null}

      <div className="table-scroll">
        <table className="data-table" aria-busy={loading}>
          <thead>
            <tr>
              <th className="col-check">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={allSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = someSelected;
                  }}
                  onChange={() => onSelectedChange(allSelected ? [] : rows.map((row) => row.id))}
                  disabled={rows.length === 0}
                  aria-label={`Select all ${noun}`}
                />
              </th>
              {columns.map((col) => {
                const active = sort?.id === col.id ? sort : null;
                return (
                  <th
                    key={col.id}
                    scope="col"
                    aria-sort={
                      col.sortValue ? (active ? (active.dir === "asc" ? "ascending" : "descending") : "none") : undefined
                    }
                  >
                    {col.sortValue ? (
                      <button type="button" className="th-sort" onClick={() => cycleSort(col.id)}>
                        {col.header}
                        <Icon
                          name={active ? (active.dir === "asc" ? "chevronUp" : "chevronDown") : "chevronsUpDown"}
                          size={14}
                        />
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
              <th className="col-actions" scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }, (_, rowIdx) => (
                <tr key={rowIdx}>
                  <td className="col-check" />
                  {columns.map((col, colIdx) => (
                    <td key={col.id} data-label={col.header}>
                      <span className="skeleton" style={{ width: `${50 + ((rowIdx + colIdx) % 3) * 20}%` }} />
                    </td>
                  ))}
                  <td />
                </tr>
              ))
            ) : pageRows.length === 0 ? (
              <tr>
                <td className="data-empty" colSpan={columns.length + 2}>
                  {empty}
                </td>
              </tr>
            ) : (
              pageRows.map((row) => {
                const isSelected = selectedIds.includes(row.id);
                return (
                  <tr key={row.id} data-selected={isSelected}>
                    <td className="col-check">
                      <input
                        type="checkbox"
                        className="checkbox"
                        checked={isSelected}
                        onChange={() => toggleOne(row.id)}
                        aria-label={`Select ${rowLabel(row)}`}
                      />
                    </td>
                    {columns.map((col) => (
                      <td key={col.id} data-label={col.header}>
                        <div className="cell-value">{col.cell(row)}</div>
                      </td>
                    ))}
                    <td className="col-actions">{rowActions(row)}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {sorted.length > 0 && !loading ? (
        <div className="data-footer">
          <span aria-live="polite">
            Showing {rangeStart}–{rangeEnd} of {sorted.length}
          </span>
          <div className="pagination">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage <= 1}
            >
              <Icon name="chevronLeft" size={14} />
              Previous
            </button>
            <span>
              Page {currentPage} of {pageCount}
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setPage(currentPage + 1)}
              disabled={currentPage >= pageCount}
            >
              Next
              <Icon name="chevronRight" size={14} />
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
