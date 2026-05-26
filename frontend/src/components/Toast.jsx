'use client'

import { useState, useEffect, useCallback, createContext, useContext } from 'react'

// ─── Toast Context ─────────────────────────────────────
const ToastContext = createContext(null)

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within a ToastProvider')
  return ctx
}

let toastIdCounter = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback(({ type = 'info', title, message, duration = 3000 }) => {
    const id = ++toastIdCounter
    setToasts((prev) => [...prev, { id, type, title, message, duration, exiting: false }])
    return id
  }, [])

  const removeToast = useCallback((id) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
    )
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 300)
  }, [])

  const toast = useCallback(
    {
      success: (title, message) => addToast({ type: 'success', title, message }),
      error: (title, message) => addToast({ type: 'error', title, message }),
      info: (title, message) => addToast({ type: 'info', title, message }),
    },
    [addToast]
  )

  // Make toast callable as toast.success(), toast.error(), toast.info()
  const value = { toast, addToast, removeToast }

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-container" role="region" aria-label="Notificações">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

// ─── Toast Icons ───────────────────────────────────────
const icons = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
}

const titles = {
  success: 'Sucesso',
  error: 'Erro',
  info: 'Informação',
}

// ─── Individual Toast ──────────────────────────────────
function ToastItem({ toast, onDismiss }) {
  useEffect(() => {
    if (toast.duration > 0) {
      const timer = setTimeout(() => onDismiss(toast.id), toast.duration)
      return () => clearTimeout(timer)
    }
  }, [toast.id, toast.duration, onDismiss])

  return (
    <div
      className={`toast ${toast.type}${toast.exiting ? ' exiting' : ''}`}
      role="alert"
      aria-live="assertive"
    >
      <div className="toast-icon">{icons[toast.type]}</div>
      <div className="toast-content">
        <div className="toast-title">{toast.title || titles[toast.type]}</div>
        {toast.message && <div className="toast-message">{toast.message}</div>}
      </div>
      <button
        className="toast-close"
        onClick={() => onDismiss(toast.id)}
        aria-label="Fechar notificação"
      >
        ✕
      </button>
      {toast.duration > 0 && (
        <div
          className="toast-progress"
          style={{ animationDuration: `${toast.duration}ms` }}
        />
      )}
    </div>
  )
}

export default ToastProvider
