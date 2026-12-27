import React from 'react'
import { Menu, PanelLeftOpen, Sun, Moon, SquarePen, Sparkles } from 'lucide-react'

export function Header({
  activeTitle,
  sidebarCollapsed,
  theme,
  onToggleTheme,
  onToggleSidebar,
  onOpenMobileMenu,
  onNewChat,
}) {
  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-slate-200/70 bg-white/80 px-4 backdrop-blur-md dark:border-slate-800/70 dark:bg-[#0B0D14]/80 sm:px-6">
      <div className="flex min-w-0 items-center gap-2.5">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="inline-flex rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Desktop expand sidebar button when collapsed */}
        {sidebarCollapsed && (
          <button
            type="button"
            onClick={onToggleSidebar}
            className="hidden rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:inline-flex"
            title="Expand sidebar (Ctrl+B)"
            aria-label="Expand sidebar"
          >
            <PanelLeftOpen className="h-5 w-5" />
          </button>
        )}

        <div className="min-w-0">
          <h1 className="truncate text-sm font-semibold text-slate-900 dark:text-white sm:text-[15px]">
            {activeTitle || 'New Conversation'}
          </h1>
          <div className="hidden items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>AETHER Engine · Local Mode</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <span className="hidden items-center gap-1.5 rounded-full border border-indigo-200/70 bg-indigo-50 px-2.5 py-1 text-[11px] font-medium text-indigo-700 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-300 md:inline-flex">
          <Sparkles className="h-3 w-3" />
          Simulated AI
        </span>

        <button
          type="button"
          onClick={onNewChat}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          title="New chat (Ctrl+K)"
          aria-label="New chat"
        >
          <SquarePen className="h-4 w-4" />
          <span className="hidden sm:inline">New</span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-indigo-600" />
          )}
        </button>
      </div>
    </header>
  )
}
