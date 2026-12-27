import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'
import { WelcomeScreen } from './components/WelcomeScreen'
import { MessageBubble } from './components/MessageBubble'
import { ChatInput } from './components/ChatInput'
import { ConfirmModal } from './components/ConfirmModal'
import { ProfileModal } from './components/ProfileModal'
import { Toast } from './components/Toast'
import { generateAIResponse } from './utils/aiEngine'
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from './utils/storage'
import { generateId, deriveTitle } from './utils/formatters'

const DEFAULT_PROFILE = {
  name: 'Alex Rivera',
  role: 'Pro Workspace',
}

function createEmptyConversation() {
  const now = new Date().toISOString()
  return {
    id: generateId(),
    title: 'New Conversation',
    createdAt: now,
    updatedAt: now,
    messages: [],
  }
}

export default function App() {
  const [conversations, setConversations] = useState(() =>
    loadFromStorage(STORAGE_KEYS.CONVERSATIONS, [])
  )
  const [activeChatId, setActiveChatId] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ACTIVE_CHAT_ID, null)
  )
  const [theme, setTheme] = useState(() =>
    loadFromStorage(STORAGE_KEYS.THEME, 'dark')
  )
  const [profile, setProfile] = useState(() =>
    loadFromStorage(STORAGE_KEYS.USER_PROFILE, DEFAULT_PROFILE)
  )
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SIDEBAR_COLLAPSED, false)
  )
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [streamingMessageId, setStreamingMessageId] = useState(null)
  const [confirmState, setConfirmState] = useState({ open: false, type: null, chat: null })
  const [profileModalOpen, setProfileModalOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const streamTimerRef = useRef(null)
  const toastTimerRef = useRef(null)
  const messagesEndRef = useRef(null)
  const regenerateSeedRef = useRef(0)

  const activeChat = useMemo(
    () => conversations.find((c) => c.id === activeChatId) || null,
    [conversations, activeChatId]
  )

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type })
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), 2600)
  }, [])

  // Persist theme class and localStorage
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    saveToStorage(STORAGE_KEYS.THEME, theme)
  }, [theme])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CONVERSATIONS, conversations)
  }, [conversations])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ACTIVE_CHAT_ID, activeChatId)
  }, [activeChatId])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.USER_PROFILE, profile)
  }, [profile])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SIDEBAR_COLLAPSED, sidebarCollapsed)
  }, [sidebarCollapsed])

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: isGenerating ? 'auto' : 'smooth' })
  }, [activeChat?.messages?.length, isGenerating, streamingMessageId])

  const stopStreaming = useCallback(() => {
    if (streamTimerRef.current) {
      clearInterval(streamTimerRef.current)
      streamTimerRef.current = null
    }
    setIsGenerating(false)
    setStreamingMessageId(null)
  }, [])

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (streamTimerRef.current) clearInterval(streamTimerRef.current)
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const handleNewChat = useCallback(() => {
    stopStreaming()
    setActiveChatId(null)
    setInputValue('')
  }, [stopStreaming])

  // Keyboard shortcuts: Ctrl/Cmd+K (new chat), Ctrl/Cmd+B (toggle sidebar)
  useEffect(() => {
    const onKeyDown = (e) => {
      const mod = e.ctrlKey || e.metaKey
      if (mod && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        handleNewChat()
      } else if (mod && e.key.toLowerCase() === 'b') {
        e.preventDefault()
        setSidebarCollapsed((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleNewChat])

  const streamAssistantReply = useCallback(
    (chatId, promptText, targetAssistantId, seed = 0) => {
      const fullText = generateAIResponse(promptText, { regenerateSeed: seed })
      setIsGenerating(true)
      setStreamingMessageId(targetAssistantId)

      let cursor = 0
      const chunkSize = Math.max(2, Math.floor(fullText.length / 75))

      // Small thinking delay before streaming starts
      const startTimeout = setTimeout(() => {
        streamTimerRef.current = setInterval(() => {
          cursor += chunkSize
          const nextContent = fullText.slice(0, cursor)

          setConversations((prev) =>
            prev.map((chat) => {
              if (chat.id !== chatId) return chat
              return {
                ...chat,
                updatedAt: new Date().toISOString(),
                messages: chat.messages.map((m) =>
                  m.id === targetAssistantId ? { ...m, content: nextContent } : m
                ),
              }
            })
          )

          if (cursor >= fullText.length) {
            clearInterval(streamTimerRef.current)
            streamTimerRef.current = null
            setIsGenerating(false)
            setStreamingMessageId(null)
          }
        }, 18)
      }, 420)

      // Allow stopStreaming to cancel cleanly
      const originalInterval = streamTimerRef.current
      if (originalInterval) clearInterval(originalInterval)
      return () => clearTimeout(startTimeout)
    },
    []
  )

  const handleSendMessage = useCallback(
    (rawText) => {
      const text = rawText.trim()
      if (!text || isGenerating) return

      const now = new Date().toISOString()
      const userMsg = {
        id: generateId(),
        role: 'user',
        content: text,
        timestamp: now,
      }
      const assistantMsg = {
        id: generateId(),
        role: 'assistant',
        content: '',
        timestamp: now,
      }

      let targetChatId = activeChatId

      if (!targetChatId || !conversations.some((c) => c.id === targetChatId)) {
        const newChat = createEmptyConversation()
        newChat.title = deriveTitle(text)
        newChat.messages = [userMsg, assistantMsg]
        targetChatId = newChat.id
        setConversations((prev) => [newChat, ...prev])
        setActiveChatId(targetChatId)
      } else {
        setConversations((prev) =>
          prev
            .map((chat) => {
              if (chat.id !== targetChatId) return chat
              return {
                ...chat,
                title: chat.messages.length === 0 ? deriveTitle(text) : chat.title,
                updatedAt: now,
                messages: [...chat.messages, userMsg, assistantMsg],
              }
            })
            .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
        )
      }

      setInputValue('')
      streamAssistantReply(targetChatId, text, assistantMsg.id, 0)
    },
    [activeChatId, conversations, isGenerating, streamAssistantReply]
  )

  const handleRegenerate = useCallback(() => {
    if (!activeChat || isGenerating) return
    const messages = activeChat.messages
    const lastUser = [...messages].reverse().find((m) => m.role === 'user')
    const lastAssistant = [...messages].reverse().find((m) => m.role === 'assistant')
    if (!lastUser || !lastAssistant) return

    regenerateSeedRef.current += 1
    setConversations((prev) =>
      prev.map((chat) => {
        if (chat.id !== activeChat.id) return chat
        return {
          ...chat,
          updatedAt: new Date().toISOString(),
          messages: chat.messages.map((m) =>
            m.id === lastAssistant.id ? { ...m, content: '' } : m
          ),
        }
      })
    )

    streamAssistantReply(activeChat.id, lastUser.content, lastAssistant.id, regenerateSeedRef.current)
  }, [activeChat, isGenerating, streamAssistantReply])

  const handleCopy = useCallback(
    async (text) => {
      try {
        await navigator.clipboard.writeText(text)
        showToast('Copied to clipboard', 'success')
        return true
      } catch {
        showToast('Could not copy text', 'error')
        return false
      }
    },
    [showToast]
  )

  const handleRenameChat = useCallback(
    (chatId, newTitle) => {
      setConversations((prev) =>
        prev.map((c) => (c.id === chatId ? { ...c, title: newTitle } : c))
      )
      showToast('Conversation renamed', 'info')
    },
    [showToast]
  )

  const handleConfirmDelete = useCallback(() => {
    if (confirmState.type === 'single' && confirmState.chat) {
      const idToDelete = confirmState.chat.id
      if (idToDelete === activeChatId) {
        stopStreaming()
        setActiveChatId(null)
      }
      setConversations((prev) => prev.filter((c) => c.id !== idToDelete))
      showToast('Conversation deleted', 'info')
    } else if (confirmState.type === 'all') {
      stopStreaming()
      setConversations([])
      setActiveChatId(null)
      showToast('All chat history cleared', 'info')
    }
    setConfirmState({ open: false, type: null, chat: null })
  }, [confirmState, activeChatId, stopStreaming, showToast])

  const lastAssistantId = useMemo(() => {
    if (!activeChat?.messages?.length) return null
    const found = [...activeChat.messages].reverse().find((m) => m.role === 'assistant')
    return found?.id || null
  }, [activeChat])

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 text-slate-900 dark:bg-[#0B0D14] dark:text-slate-100">
      <Sidebar
        conversations={conversations}
        activeChatId={activeChatId}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        profile={profile}
        onSelectChat={(id) => {
          stopStreaming()
          setActiveChatId(id)
        }}
        onNewChat={handleNewChat}
        onRenameChat={handleRenameChat}
        onDeleteChat={(chat) => setConfirmState({ open: true, type: 'single', chat })}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onOpenProfile={() => setProfileModalOpen(true)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          activeTitle={activeChat?.title}
          sidebarCollapsed={sidebarCollapsed}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onToggleSidebar={() => setSidebarCollapsed((prev) => !prev)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onNewChat={handleNewChat}
        />

        <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          {!activeChat || activeChat.messages.length === 0 ? (
            <WelcomeScreen onSelectPrompt={handleSendMessage} theme={theme} />
          ) : (
            <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-4 py-6 sm:px-6">
              {activeChat.messages.map((msg) => (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  isStreaming={isGenerating && streamingMessageId === msg.id}
                  isLastAssistant={msg.id === lastAssistantId}
                  onCopy={handleCopy}
                  onRegenerate={handleRegenerate}
                />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </main>

        <ChatInput
          value={inputValue}
          onChange={setInputValue}
          onSend={handleSendMessage}
          onStop={stopStreaming}
          isGenerating={isGenerating}
          hasMessages={Boolean(activeChat?.messages?.length)}
        />
      </div>

      <ConfirmModal
        open={confirmState.open}
        title={confirmState.type === 'all' ? 'Clear all conversations?' : 'Delete conversation?'}
        message={
          confirmState.type === 'all'
            ? 'This will permanently remove all saved chat history from your browser storage.'
            : `“${confirmState.chat?.title || 'This chat'}” will be permanently deleted.`
        }
        confirmLabel={confirmState.type === 'all' ? 'Clear All' : 'Delete'}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmState({ open: false, type: null, chat: null })}
      />

      <ProfileModal
        open={profileModalOpen}
        profile={profile}
        onSave={(nextProfile) => {
          setProfile(nextProfile)
          showToast('Profile updated', 'success')
        }}
        onClearAll={() => setConfirmState({ open: true, type: 'all', chat: null })}
        onClose={() => setProfileModalOpen(false)}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}
