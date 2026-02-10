"use client";

import { ReactNode, useState, useMemo, useEffect, useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Edit, Trash2, Eye, Plus } from "lucide-react";
import Link from "next/link";

interface Column<T> {
  key: string;
  label: string;
  render?: (item: T) => ReactNode;
  sortable?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
  onView?: (item: T) => void;
  createHref?: string;
  createLabel?: string;
  loading?: boolean;
  keyField?: string;
  /** Rows per page (10,25,50,100,500). Default 500 for large lists e.g. exam results. */
  pageSize?: number;
}

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100, 500];
const DEFAULT_PAGE_SIZE = 500;
const ROW_HEIGHT_PX = 49;
const VIRTUAL_THRESHOLD = 75;

export default function DataTable<T extends Record<string, any>>({
  data,
  columns,
  onEdit,
  onDelete,
  onView,
  createHref,
  createLabel = "Add New",
  loading = false,
  keyField = "id",
  pageSize: initialPageSize = DEFAULT_PAGE_SIZE,
}: DataTableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const scrollRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.max(1, Math.ceil(data.length / pageSize));
  const paginatedData = useMemo(() => {
    if (data.length <= pageSize) return data;
    const start = (currentPage - 1) * pageSize;
    return data.slice(start, start + pageSize);
  }, [data, currentPage, pageSize]);

  const startItem = data.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, data.length);
  const usePagination = data.length > pageSize;
  const useVirtual = paginatedData.length > VIRTUAL_THRESHOLD;

  const virtualizer = useVirtualizer({
    count: paginatedData.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => ROW_HEIGHT_PX,
    overscan: 10,
  });

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) setCurrentPage(totalPages);
  }, [totalPages, currentPage]);

  useEffect(() => {
    setPageSize(initialPageSize);
  }, [initialPageSize]);

  const renderCell = (item: T, col: Column<T>) => {
    if (col.render) return col.render(item);
    const val = item[col.key];
    return val !== null && val !== undefined ? String(val) : "-";
  };

  const renderRow = (item: T) => (
    <>
      {columns.map((col) => (
        <td key={col.key} style={{ color: "var(--default-color)" }}>
          {renderCell(item, col)}
        </td>
      ))}
      {(onEdit || onDelete || onView) && (
        <td>
          <div className="d-flex gap-2">
            {onView && (
              <button
                className="btn btn-sm btn-link p-1"
                onClick={() => onView(item)}
                style={{ color: "var(--accent-color)" }}
                title="View"
              >
                <Eye size={16} />
              </button>
            )}
            {onEdit && (
              <button
                className="btn btn-sm btn-link p-1"
                onClick={() => onEdit(item)}
                style={{ color: "var(--accent-color)" }}
                title="Edit"
              >
                <Edit size={16} />
              </button>
            )}
            {onDelete && (
              <button
                className="btn btn-sm btn-link p-1"
                onClick={() => onDelete(item)}
                style={{ color: "#dc3545" }}
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        </td>
      )}
    </>
  );

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="data-table-wrapper">
      {createHref && (
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0" style={{ color: "var(--heading-color)" }}>
            Records ({data.length})
          </h5>
          <Link
            href={createHref}
            className="btn btn-primary d-flex align-items-center"
          >
            <Plus size={18} className="me-2" />
            {createLabel}
          </Link>
        </div>
      )}

      <div
        className="card shadow-sm border-0"
        style={{ backgroundColor: "var(--surface-color)" }}
      >
        {usePagination && (
          <div
            className="d-flex flex-wrap align-items-center justify-content-between gap-2 px-3 py-2 border-bottom"
            style={{ backgroundColor: "var(--background-color)", fontSize: "0.875rem" }}
          >
            <span className="text-muted">
              Showing {startItem}–{endItem} of {data.length}
            </span>
            <div className="d-flex align-items-center gap-2">
              <label className="d-flex align-items-center gap-1 mb-0">
                <span className="text-muted">Rows per page:</span>
                <select
                  className="form-select form-select-sm"
                  style={{ width: "auto" }}
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                >
                  {PAGE_SIZE_OPTIONS.map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </button>
              <span className="px-2" style={{ color: "var(--default-color)" }}>
                Page {currentPage} of {totalPages}
              </span>
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </button>
            </div>
          </div>
        )}

        <div
          ref={scrollRef}
          className="table-responsive"
          style={useVirtual ? { maxHeight: "60vh", overflow: "auto" } : undefined}
        >
          <table className="table table-hover mb-0">
            <thead
              style={{
                backgroundColor: "var(--background-color)",
                ...(useVirtual && { position: "sticky" as const, top: 0, zIndex: 1 }),
              }}
            >
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    style={{
                      color: "var(--heading-color)",
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {col.label}
                  </th>
                ))}
                {(onEdit || onDelete || onView) && (
                  <th
                    scope="col"
                    style={{
                      color: "var(--heading-color)",
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                      width: "120px",
                    }}
                  >
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            {!useVirtual && (
              <tbody>
                {paginatedData.length === 0 ? (
                  <tr>
                    <td
                      colSpan={
                        columns.length + (onEdit || onDelete || onView ? 1 : 0)
                      }
                      className="text-center py-5 text-muted"
                    >
                      No records found
                    </td>
                  </tr>
                ) : (
                  paginatedData.map((item, index) => (
                    <tr
                      key={item[keyField] || index}
                      className="data-table-row"
                      style={{ transition: "background-color 0.2s ease" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "rgba(4, 65, 95, 0.05)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      {renderRow(item)}
                    </tr>
                  ))
                )}
              </tbody>
            )}
          </table>

          {useVirtual && (
            <div
              style={{
                height: `${virtualizer.getTotalSize()}px`,
                width: "100%",
                position: "relative",
              }}
            >
              {paginatedData.length === 0 ? (
                <div className="text-center py-5 text-muted">No records found</div>
              ) : (
                virtualizer.getVirtualItems().map((virtualRow) => {
                  const item = paginatedData[virtualRow.index];
                  return (
                    <div
                      key={item[keyField] ?? virtualRow.key}
                      className="table-row-virtual d-flex align-items-center border-bottom"
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: `${virtualRow.size}px`,
                        transform: `translateY(${virtualRow.start}px)`,
                        backgroundColor: "var(--surface-color)",
                      }}
                    >
                      {columns.map((col) => (
                        <div
                          key={col.key}
                          className="table-cell-virtual flex-grow-1 px-3 py-2"
                          style={{
                            color: "var(--default-color)",
                            fontSize: "0.875rem",
                            minWidth: 0,
                          }}
                        >
                          {renderCell(item, col)}
                        </div>
                      ))}
                      {(onEdit || onDelete || onView) && (
                        <div className="d-flex gap-2 px-3 py-2 flex-shrink-0" style={{ width: "120px" }}>
                          {onView && (
                            <button
                              type="button"
                              className="btn btn-sm btn-link p-1"
                              onClick={() => onView(item)}
                              style={{ color: "var(--accent-color)" }}
                              title="View"
                            >
                              <Eye size={16} />
                            </button>
                          )}
                          {onEdit && (
                            <button
                              type="button"
                              className="btn btn-sm btn-link p-1"
                              onClick={() => onEdit(item)}
                              style={{ color: "var(--accent-color)" }}
                              title="Edit"
                            >
                              <Edit size={16} />
                            </button>
                          )}
                          {onDelete && (
                            <button
                              type="button"
                              className="btn btn-sm btn-link p-1"
                              onClick={() => onDelete(item)}
                              style={{ color: "#dc3545" }}
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
