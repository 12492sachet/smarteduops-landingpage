'use client'

import { ReactNode } from 'react'
import { AlertTriangle, X } from 'lucide-react'

interface ConfirmDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string | ReactNode
  confirmText?: string
  cancelText?: string
  variant?: 'danger' | 'warning' | 'info'
  loading?: boolean
}

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger',
  loading = false
}: ConfirmDialogProps) {
  if (!isOpen) return null

  const variantStyles = {
    danger: {
      icon: 'text-danger',
      button: 'btn-danger'
    },
    warning: {
      icon: 'text-warning',
      button: 'btn-warning'
    },
    info: {
      icon: 'text-info',
      button: 'btn-info'
    }
  }

  const style = variantStyles[variant]

  return (
    <div 
      className="modal show d-block"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', zIndex: 1060 }}
      onClick={onClose}
    >
      <div 
        className="modal-dialog modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div 
          className="modal-content"
          style={{ backgroundColor: 'var(--surface-color)', border: 'none', borderRadius: '12px' }}
        >
          <div className="modal-header border-0 pb-0">
            <div className="d-flex align-items-center">
              <AlertTriangle className={`me-2 ${style.icon}`} size={24} />
              <h5 className="modal-title mb-0" style={{ color: 'var(--heading-color)' }}>
                {title}
              </h5>
            </div>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Close"
              disabled={loading}
            ></button>
          </div>
          <div className="modal-body">
            <div style={{ color: 'var(--default-color)' }}>
              {typeof message === 'string' ? <p className="mb-0">{message}</p> : message}
            </div>
          </div>
          <div className="modal-footer border-0 pt-0">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={loading}
            >
              {cancelText}
            </button>
            <button
              type="button"
              className={`btn ${style.button}`}
              onClick={onConfirm}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Processing...
                </>
              ) : (
                confirmText
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
