import React, { useState, useMemo, useRef, useEffect } from 'react'
import {
  Plus,
  Search,
  MessageSquare,
  Pencil,
  Trash2,
  Check,
  X,
  PanelLeftClose,
  Settings,
} from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { formatRelativeGroup } from '../utils/formatters'

export function Sidebar({
  conversations,
  activeChatId,
  collapsed,
  mobileOpen,
  profile,
  onSelectChat,
  onNewChat,
  onRenameChat,
  onDeleteChat,
  onToggleCollapse,
  onCloseMobile,
  onOpenProfile,
}) {
  const [searchQuery, setSearchQuery] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState('')
  const editInputRef = useRef(null)

  useEffect(() => {
    if (editingId && editInputRef.current) {
      editInputRef.current.focus()
      editInputRef.current.select()
    }
  }, [editingId])

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const filtered = q
      ? conversations.filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.messages.some((m) => m.content.toLowerCase().includes(q))
        )
      : conversations

    const groups = {}
    const order = ['Today', 'Yesterday', 'Previous 7 Days', 'Older']
    for (const chat of filtered) {
      const label = formatRelativeGroup(chat.updatedAt || chat.createdAt)
      if (!groups[label]) groups[label] = []
      groups[label].push(chat)
    }
    return order
      .filter((label) => groups[label]?.length)
      .map((label) => ({ label, items: groups[label] }))
  }, [conversations, searchQuery])

  const startEditing = (chat, e) => {
    e.stopPropagation()
    setEditingId(chat.id)
    setEditValue(chat.title)
  }

  const commitRename = (chatId) => {
    const trimmed = editValue.trim()
    if (trimmed) {
      onRenameChat(chatId, trimmed)
    }
    setEditingId(null)
  }

  const cancelRename = () => {
    setEditingId(null)
  }

  const initials = (profile?.name || 'AR')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-200/80 bg-white transition-all duration-300 ease-out dark:border-slate-800/80 dark:bg-[#0F131D] lg:static lg:z-auto ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${collapsed ? 'lg:w-0 lg:overflow-hidden lg:border-r-0' : 'w-72 lg:w-72'}`}
        aria-label="Chat history sidebar"
      >
        <div className="flex h-full w-72 flex-col">
          {/* Brand header */}
          <div className="flex h-16 items-center justify-between px-4">
            <button
              type="button"
              onClick={onNewChat}
              className="flex items-center gap-2.5 text-left transition hover:opacity-90"
            >
              <BrandLogo size={30} className="shadow-md shadow-indigo-500/20" />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                    AETHER AI
                  </span>
                  <span className="rounded-md bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
                    Beta
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Intelligent Workspace</p>
              </div>
            </button>

            <button
              type="button"
              onClick={onToggleCollapse}
              className="hidden rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 lg:inline-flex"
              title="Collapse sidebar (Ctrl+B)"
              aria-label="Collapse sidebar"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onCloseMobile}
              className="inline-flex rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 lg:hidden"
              aria-label="Close navigation menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* New Chat button */}
          <div className="px-3 pb-3">
            <button
              type="button"
              onClick={() => {
                onNewChat()
                onCloseMobile()
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2.5 text-sm font-medium text-white shadow-md shadow-indigo-500/20 transition hover:brightness-110 active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" />
              <span>New Chat</span>
            </button>
          </div>

          {/* Search input */}
          <div className="px-3 pb-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conversations…"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-8 text-xs text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder-slate-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Conversation list */}
          <div className="flex-1 overflow-y-auto px-3 pb-3">
            {filteredGroups.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center dark:border-slate-800">
                <MessageSquare className="mb-2 h-6 w-6 text-slate-400" />
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {searchQuery ? 'No matching chats' : 'No conversations yet'}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  {searchQuery ? 'Try a different keyword.' : 'Start a new chat to begin.'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredGroups.map((group) => (
                  <div key={group.label}>
                    <p className="mb-1.5 px-2 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      {group.label}
                    </p>
                    <ul className="space-y-1">
                      {group.items.map((chat) => {
                        const isActive = chat.id === activeChatId
                        const isEditing = editingId === chat.id

                        return (
                          <li key={chat.id}>
                            <div
                              onClick={() => {
                                if (!isEditing) {
                                  onSelectChat(chat.id)
                                  onCloseMobile()
                                }
                              }}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && !isEditing) {
                                  onSelectChat(chat.id)
                                  onCloseMobile()
                                }
                              }}
                              className={`group flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs transition ${
                                isActive
                                  ? 'bg-indigo-50 font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200'
                                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                              }`}
                            >
                              <MessageSquare
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  isActive
                                    ? 'text-indigo-600 dark:text-indigo-400'
                                    : 'text-slate-400'
                                }`}
                              />

                              {isEditing ? (
                                <div
                                  className="flex flex-1 items-center gap-1"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <input
                                    ref={editInputRef}
                                    type="text"
                                    value={editValue}
                                    onChange={(e) => setEditValue(e.target.value)}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') commitRename(chat.id)
                                      if (e.key === 'Escape') cancelRename()
                                    }}
                                    maxLength={60}
                                    className="w-full rounded-md border border-indigo-500 bg-white px-1.5 py-0.5 text-xs text-slate-900 outline-none dark:bg-slate-900 dark:text-white"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => commitRename(chat.id)}
                                    className="rounded p-0.5 text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-500/15"
                                    aria-label="Save title"
                                  >
                                    <Check className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={cancelRename}
                                    className="rounded p-0.5 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                                    aria-label="Cancel rename"
                                  >
                                    <X className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              ) : (
                                <>
                                  <span className="flex-1 truncate">{chat.title}</span>
                                  <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100">
                                    <button
                                      type="button"
                                      onClick={(e) => startEditing(chat, e)}
                                      className="rounded-md p-1 text-slate-400 transition hover:bg-slate-200/80 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-100"
                                      title="Rename chat"
                                      aria-label={`Rename ${chat.title}`}
                                    >
                                      <Pencil className="h-3 w-3" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        onDeleteChat(chat)
                                      }}
                                      className="rounded-md p-1 text-slate-400 transition hover:bg-rose-100 hover:text-rose-600 dark:hover:bg-rose-500/20 dark:hover:text-rose-400"
                                      title="Delete chat"
                                      aria-label={`Delete ${chat.title}`}
                                    >
                                      <Trash2 className="h-3 w-3" />
                                    </button>
                                  </div>
                                </>
                              )}
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* User Profile section */}
          <div className="border-t border-slate-200/80 p-3 dark:border-slate-800/80">
            <button
              type="button"
              onClick={onOpenProfile}
              className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition hover:bg-slate-100 dark:hover:bg-slate-800/70"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-xs font-semibold text-white shadow-sm">
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                  {profile.name}
                </p>
                <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                  {profile.role}
                </p>
              </div>
              <Settings className="h-4 w-4 shrink-0 text-slate-400" />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
