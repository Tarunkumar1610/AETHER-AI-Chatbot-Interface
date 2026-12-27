import React, { useRef, useEffect } from 'react'
import { ArrowUp, Square } from 'lucide-react'
import { QUICK_ACTIONS } from '../data/prompts'

export function ChatInput({ value, onChange, onSend, onStop, isGenerating, hasMessages }) {
  const textareaRef = useRef(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`
  }, [value])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (!isGenerating && value.trim()) {
        onSend(value)
      }
    }
  }

  return (
    <div className="shrink-0 border-t border-slate-200/60 bg-slate-50/80 px-4 py-3 backdrop-blur-md dark:border-slate-800/60 dark:bg-[#0B0D14]/80 sm:px-6 sm:py-4">
      <div className="mx-auto w-full max-w-3xl">
        {hasMessages && !isGenerating && (
          <div className="mb-2.5 flex items-center gap-1.5 overflow-x-auto pb-1">
            {QUICK_ACTIONS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => onSend(chip)}
                className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11.5px] font-medium text-slate-600 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-[#121622] dark:text-slate-300 dark:hover:border-indigo-500/60 dark:hover:text-indigo-300"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-900/5 transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/15 dark:border-slate-800 dark:bg-[#121622] dark:shadow-black/30">
          <textarea
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message AETHER AI…"
            className="max-h-44 flex-1 resize-none bg-transparent px-2.5 py-2 text-[14.5px] leading-relaxed text-slate-900 placeholder-slate-400 outline-none dark:text-white dark:placeholder-slate-500"
            aria-label="Message input"
          />

          {isGenerating ? (
            <button
              type="button"
              onClick={onStop}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white transition hover:bg-slate-800 active:scale-95 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
              title="Stop generating"
              aria-label="Stop generating"
            >
              <Square className="h-4 w-4 fill-current" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => value.trim() && onSend(value)}
              disabled={!value.trim()}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-sm transition hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
              title="Send message (Enter)"
              aria-label="Send message"
            >
              <ArrowUp className="h-4.5 w-4.5" />
            </button>
          )}
        </div>

        <p className="mt-2 text-center text-[11px] text-slate-400 dark:text-slate-500">
          AETHER AI runs locally with simulated responses. Press{' '}
          <kbd className="rounded bg-slate-200/70 px-1 py-0.5 font-mono text-[10px] dark:bg-slate-800">
            Enter
          </kbd>{' '}
          to send,{' '}
          <kbd className="rounded bg-slate-200/70 px-1 py-0.5 font-mono text-[10px] dark:bg-slate-800">
            Shift+Enter
          </kbd>{' '}
          for a new line.
        </p>
      </div>
    </div>
  )
}
