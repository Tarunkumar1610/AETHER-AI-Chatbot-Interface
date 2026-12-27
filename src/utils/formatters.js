export function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

export function formatTime(isoString) {
  if (!isoString) return ''
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(isoString))
  } catch {
    return ''
  }
}

export function formatRelativeGroup(isoString) {
  const date = new Date(isoString)
  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const startOfDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const diffDays = Math.round((startOfToday - startOfDate) / (1000 * 60 * 60 * 24))

  if (diffDays <= 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays <= 7) return 'Previous 7 Days'
  return 'Older'
}

export function deriveTitle(text) {
  const cleaned = text.trim().replace(/\s+/g, ' ')
  if (!cleaned) return 'New Conversation'
  return cleaned.length > 38 ? `${cleaned.slice(0, 38).trim()}…` : cleaned
}
