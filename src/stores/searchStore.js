import { defineStore } from 'pinia'
import { ref } from 'vue'
import { searchShows, cancelSearch } from '@/services/tvmazeApi'
import { useDebouncedFn } from '@/composables/useDebounce'

export const useSearchStore = defineStore('search', () => {
  const query = ref('')
  const results = ref([])
  const isLoading = ref(false)
  const error = ref(null)
  const hasSearched = ref(false)

  async function search(term) {
    if (term !== undefined) query.value = term

    error.value = null
    debouncedSearch.cancel()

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

  const debouncedSearch = useDebouncedFn(() => search(), 400)

  function onInput(term) {
    query.value = term
    if (!term.trim()) {
      results.value = []
      hasSearched.value = false
      debouncedSearch.cancel()
      return
    }
    debouncedSearch()
  }

  function clearSearch() {
    debouncedSearch.cancel()
    cancelSearch()
    query.value = ''
    results.value = []
    error.value = null
    hasSearched.value = false
  }

  function searchFromSuggestion(show) {
    debouncedSearch.cancel()
    query.value = show.name
    hasSearched.value = true
    error.value = null
    search()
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
    searchFromSuggestion,
  }
})
