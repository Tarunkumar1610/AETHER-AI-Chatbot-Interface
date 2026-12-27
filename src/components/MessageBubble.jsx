import React, { useState } from 'react'
import { Copy, Check, RotateCcw, User } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { MarkdownRenderer } from './MarkdownRenderer'
import { formatTime } from '../utils/formatters'

export function MessageBubble({ message, isStreaming, isLastAssistant, onCopy, onRegenerate }) {
  const [copied, setCopied] = useState(false)
  const isUser = message.role === 'user'

  const handleCopy = async () => {
    const ok = await onCopy(message.content)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  if (isUser) {
    return (
      <div className="flex justify-end gap-3 animate-fadeIn">
        <div className="flex max-w-[85%] flex-col items-end sm:max-w-[75%]">
          <div className="rounded-2xl rounded-tr-sm bg-gradient-to-br from-indigo-600 to-indigo-500 px-4 py-3 text-[14.5px] leading-relaxed text-white shadow-md shadow-indigo-500/15">
            <p className="whitespace-pre-wrap break-words">{message.content}</p>
          </div>
          <div className="mt-1.5 flex items-center gap-2 px-1 text-[11px] text-slate-400">
            <span>{formatTime(message.timestamp)}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="rounded p-0.5 transition hover:text-slate-600 dark:hover:text-slate-200"
              title="Copy message"
              aria-label="Copy message"
            >
              {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
            </button>
          </div>
        </div>
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          <User className="h-4 w-4" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-start gap-3 animate-fadeIn">
      <div className="mt-0.5 shrink-0">
        <BrandLogo size={32} className="shadow-sm shadow-indigo-500/20" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="rounded-2xl rounded-tl-sm border border-slate-200/80 bg-white px-4 py-3.5 shadow-sm dark:border-slate-800/80 dark:bg-[#121622]">
          {message.content ? (
            <div className="break-words">
              <MarkdownRenderer content={message.content} />
              {isStreaming && <span className="cursor-blink" aria-hidden="true" />}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 py-1" aria-label="AETHER AI is thinking">
              <span className="typing-dot h-2 w-2 rounded-full bg-indigo-500 animate-pulseDot" />
              <span className="typing-dot h-2 w-2 rounded-full bg-indigo-500 animate-pulseDot" />
              <span className="typing-dot h-2 w-2 rounded-full bg-indigo-500 animate-pulseDot" />
              <span className="ml-2 text-xs text-slate-400">Thinking…</span>
            </div>
          )}
        </div>

        {!isStreaming && message.content && (
          <div className="mt-1.5 flex items-center gap-1.5 px-1 text-[11px] text-slate-400">
            <span>{formatTime(message.timestamp)}</span>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 transition hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              aria-label="Copy response"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
            {isLastAssistant && (
              <button
                type="button"
                onClick={onRegenerate}
                className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 transition hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                aria-label="Regenerate response"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Regenerate</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
