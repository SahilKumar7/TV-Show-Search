import { ref } from 'vue'

const STORAGE_KEY = 'tv-search-history'
const MAX_ENTRIES = 8

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

function persist(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

const history = ref(load())

export function useSearchHistory() {
  function addTerm(term) {
    const trimmed = term.trim()
    if (!trimmed) return

    const filtered = history.value.filter((t) => t.toLowerCase() !== trimmed.toLowerCase())
    history.value = [trimmed, ...filtered].slice(0, MAX_ENTRIES)
    persist(history.value)
  }

  function removeTerm(term) {
    history.value = history.value.filter((t) => t !== term)
    persist(history.value)
  }

  function clearHistory() {
    history.value = []
    persist(history.value)
  }

  return { history, addTerm, removeTerm, clearHistory }
}
