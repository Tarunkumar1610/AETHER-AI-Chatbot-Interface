import React from 'react'
import { Code2, Rocket, PenLine, Sparkles, ArrowUpRight } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { SUGGESTED_PROMPTS } from '../data/prompts'

const ICON_MAP = {
  Code2,
  Rocket,
  PenLine,
  Sparkles,
}

export function WelcomeScreen({ onSelectPrompt, theme }) {
  return (
    <div
      className={`flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6 ${
        theme === 'dark' ? 'bg-grid-dark' : 'bg-grid-light'
      }`}
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center animate-fadeIn">
        <div className="relative mb-5 animate-float">
          <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-indigo-500/30 to-cyan-500/30 blur-xl" />
          <BrandLogo size={56} className="relative shadow-xl shadow-indigo-500/25" />
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          How can I help you{' '}
          <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">
            build today?
          </span>
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-[15px]">
          Welcome to <strong className="font-semibold text-slate-800 dark:text-slate-200">AETHER AI</strong> — your
          fast, distraction-free workspace for coding, strategy, writing, and learning. Powered locally with
          instant responses and persistent chat history.
        </p>

        {/* Suggested prompt cards */}
        <div className="mt-9 grid w-full grid-cols-1 gap-3 text-left sm:grid-cols-2">
          {SUGGESTED_PROMPTS.map((item) => {
            const Icon = ICON_MAP[item.icon] || Sparkles
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPrompt(item.prompt)}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/60 hover:shadow-md dark:border-slate-800/90 dark:bg-[#121622]/90 dark:hover:border-indigo-500/50"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} text-white shadow-sm`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-500 group-hover:opacity-100" />
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {item.category}
                  </p>
                  <h3 className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.prompt}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
