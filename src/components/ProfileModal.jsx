import React, { useState, useEffect } from 'react'
import { X, Keyboard, Trash2, Save } from 'lucide-react'

export function ProfileModal({ open, profile, onSave, onClearAll, onClose }) {
  const [name, setName] = useState(profile.name)
  const [role, setRole] = useState(profile.role)

  useEffect(() => {
    if (open) {
      setName(profile.name)
      setRole(profile.role)
    }
  }, [open, profile])

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({
      name: name.trim() || 'Alex Rivera',
      role: role.trim() || 'Pro Workspace',
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm animate-fadeIn">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#121622]"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Workspace & Profile</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            aria-label="Close settings"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">
              Display Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">
              Workspace Label
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              maxLength={40}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              placeholder="e.g. Pro Workspace"
            />
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <Keyboard className="h-3.5 w-3.5 text-indigo-500" />
              Keyboard Shortcuts
            </div>
            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
              <li className="flex justify-between">
                <span>Send message</span>
                <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] shadow-sm dark:bg-slate-800">
                  Enter
                </kbd>
              </li>
              <li className="flex justify-between">
                <span>New line</span>
                <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] shadow-sm dark:bg-slate-800">
                  Shift + Enter
                </kbd>
              </li>
              <li className="flex justify-between">
                <span>New chat</span>
                <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] shadow-sm dark:bg-slate-800">
                  Ctrl/Cmd + K
                </kbd>
              </li>
              <li className="flex justify-between">
                <span>Toggle sidebar</span>
                <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] shadow-sm dark:bg-slate-800">
                  Ctrl/Cmd + B
                </kbd>
              </li>
            </ul>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => {
                onClose()
                onClearAll()
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear all history
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:opacity-95 active:scale-[0.98]"
            >
              <Save className="h-4 w-4" />
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
