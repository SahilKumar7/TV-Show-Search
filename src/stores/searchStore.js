import { defineStore } from 'pinia'
import { ref } from 'vue'
import { searchShows, cancelSearch } from '@/services/tvmazeApi'

export const useSearchStore = defineStore('search', () => {
  const query = ref('')
  const results = ref([])
  const isLoading = ref(false)
  const error = ref(null)
  const hasSearched = ref(false)

  let debounceTimer = null

  async function search(term) {
    if (term !== undefined) query.value = term

    error.value = null
    clearTimeout(debounceTimer)

    if (!query.value.trim()) {
      results.value = []
      hasSearched.value = false
      return
    }

    isLoading.value = true
    hasSearched.value = true

    try {
      results.value = await searchShows(query.value)
    } catch (err) {
      if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return
      error.value = err.message
      results.value = []
    } finally {
      isLoading.value = false
    }
  }

  function onInput(term) {
    query.value = term
    if (!term.trim()) {
      results.value = []
      hasSearched.value = false
      clearTimeout(debounceTimer)
      return
    }
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => search(), 400)
  }

  function clearSearch() {
    clearTimeout(debounceTimer)
    cancelSearch()
    query.value = ''
    results.value = []
    error.value = null
    hasSearched.value = false
  }

  return {
    query,
    results,
    isLoading,
    error,
    hasSearched,
    search,
    onInput,
    clearSearch,
  }
})
