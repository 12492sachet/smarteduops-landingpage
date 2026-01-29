'use client'

import { ReactNode } from 'react'
import { Edit, Trash2, Eye, Plus } from 'lucide-react'
import Link from 'next/link'

interface Column<T> {
  key: string
  label: string
  render?: (item: T) => ReactNode
  sortable?: boolean
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  onEdit?: (item: T) => void
  onDelete?: (item: T) => void
  onView?: (item: T) => void
  createHref?: string
  createLabel?: string
  loading?: boolean
  keyField?: string
}

export default function DataTable<T extends Record<string, any>>({
  data,
  columns,
  onEdit,
  onDelete,
  onView,
  createHref,
  createLabel = 'Add New',
  loading = false,
  keyField = 'id'
}: DataTableProps<T>) {
  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="data-table-wrapper">
      {createHref && (
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0" style={{ color: 'var(--heading-color)' }}>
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
        style={{ backgroundColor: 'var(--surface-color)' }}
      >
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead style={{ backgroundColor: 'var(--background-color)' }}>
              <tr>
                {columns.map((col) => (
                  <th 
                    key={col.key}
                    scope="col"
                    style={{ 
                      color: 'var(--heading-color)',
                      fontWeight: 600,
                      fontSize: '0.875rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}
                  >
                    {col.label}
                  </th>
                ))}
                {(onEdit || onDelete || onView) && (
                  <th 
                    scope="col"
                    style={{ 
                      color: 'var(--heading-color)',
                      fontWeight: 600,
                      fontSize: '0.875rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      width: '120px'
                    }}
                  >
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td 
                    colSpan={columns.length + (onEdit || onDelete || onView ? 1 : 0)}
                    className="text-center py-5 text-muted"
                  >
                    No records found
                  </td>
                </tr>
              ) : (
                data.map((item, index) => (
                  <tr 
                    key={item[keyField] || index}
                    style={{ 
                      transition: 'background-color 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(4, 65, 95, 0.05)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                    }}
                  >
                    {columns.map((col) => (
                      <td key={col.key} style={{ color: 'var(--default-color)' }}>
                        {col.render 
                          ? col.render(item)
                          : item[col.key] !== null && item[col.key] !== undefined
                          ? String(item[col.key])
                          : '-'
                        }
                      </td>
                    ))}
                    {(onEdit || onDelete || onView) && (
                      <td>
                        <div className="d-flex gap-2">
                          {onView && (
                            <button
                              className="btn btn-sm btn-link p-1"
                              onClick={() => onView(item)}
                              style={{ color: 'var(--accent-color)' }}
                              title="View"
                            >
                              <Eye size={16} />
                            </button>
                          )}
                          {onEdit && (
                            <button
                              className="btn btn-sm btn-link p-1"
                              onClick={() => onEdit(item)}
                              style={{ color: 'var(--accent-color)' }}
                              title="Edit"
                            >
                              <Edit size={16} />
                            </button>
                          )}
                          {onDelete && (
                            <button
                              className="btn btn-sm btn-link p-1"
                              onClick={() => onDelete(item)}
                              style={{ color: '#dc3545' }}
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
