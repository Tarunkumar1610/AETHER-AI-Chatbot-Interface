import React from 'react'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'

const ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
}

export function Toast({ toast, onDismiss }) {
  if (!toast) return null
  const Icon = ICONS[toast.type] || Info

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white/95 px-4 py-2.5 text-sm font-medium text-slate-800 shadow-lg backdrop-blur-md animate-fadeIn dark:border-slate-700/80 dark:bg-slate-900/95 dark:text-slate-100"
    >
      <Icon
        className={`h-4 w-4 shrink-0 ${
          toast.type === 'error'
            ? 'text-rose-500'
            : toast.type === 'success'
            ? 'text-emerald-500'
            : 'text-indigo-500'
        }`}
      />
      <span>{toast.message}</span>
      <button
        type="button"
        onClick={onDismiss}
        className="ml-1 rounded-md p-0.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        aria-label="Dismiss notification"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
