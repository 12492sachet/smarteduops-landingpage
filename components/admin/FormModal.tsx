'use client'

import { ReactNode, FormEvent } from 'react'
import { X } from 'lucide-react'

interface FormModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (e: FormEvent<HTMLFormElement>) => void
  title: string
  children: ReactNode
  submitLabel?: string
  loading?: boolean
}

export default function FormModal({
  isOpen,
  onClose,
  onSubmit,
  title,
  children,
  submitLabel = 'Save',
  loading = false
}: FormModalProps) {
  if (!isOpen) return null

  return (
    <div 
      className="modal show d-block"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
      onClick={onClose}
    >
      <div 
        className="modal-dialog modal-dialog-centered modal-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div 
          className="modal-content"
          style={{ backgroundColor: 'var(--surface-color)' }}
        >
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title" style={{ color: 'var(--heading-color)' }}>
              {title}
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Close"
            ></button>
          </div>
          <form onSubmit={onSubmit}>
            <div className="modal-body">
              {children}
            </div>
            <div className="modal-footer border-0 pt-0">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Saving...
                  </>
                ) : (
                  submitLabel
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
