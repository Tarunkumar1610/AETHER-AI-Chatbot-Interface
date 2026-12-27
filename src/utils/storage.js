export const STORAGE_KEYS = {
  CONVERSATIONS: 'aether_ai_conversations_v1',
  ACTIVE_CHAT_ID: 'aether_ai_active_chat_v1',
  THEME: 'aether_ai_theme_v1',
  USER_PROFILE: 'aether_ai_profile_v1',
  SIDEBAR_COLLAPSED: 'aether_ai_sidebar_collapsed_v1',
}

export function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch (err) {
    console.warn(`[AETHER AI] Failed to load "${key}" from localStorage:`, err)
    return fallback
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch (err) {
    console.warn(`[AETHER AI] Failed to save "${key}" to localStorage:`, err)
  }
}
