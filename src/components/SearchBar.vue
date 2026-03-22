<script setup>
import { ref, watch } from 'vue'
import { useSearchStore } from '@/stores/searchStore'
import { useDebouncedFn } from '@/composables/useDebounce'
import { useSearchHistory } from '@/composables/useSearchHistory'
import { suggestShows, cancelSuggestions } from '@/services/tvmazeApi'
import SearchSuggestions from './SearchSuggestions.vue'

const store = useSearchStore()
const { addTerm, removeTerm, clearHistory, history } = useSearchHistory()

const isFocused = ref(false)
const showDropdown = ref(false)
const suggestions = ref([])
const isSuggestLoading = ref(false)
const activeIndex = ref(-1)

const debouncedSuggest = useDebouncedFn(async (term) => {
  if (term.trim().length < 2) {
    suggestions.value = []
    isSuggestLoading.value = false
    return
  }
  isSuggestLoading.value = true
  try {
    suggestions.value = await suggestShows(term)
  } catch (err) {
    if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return
    suggestions.value = []
  } finally {
    isSuggestLoading.value = false
  }
}, 200)

function onInput(val) {
  const term = val ?? ''
  store.onInput(term)
  activeIndex.value = -1

  if (term.trim().length >= 2) {
    debouncedSuggest(term)
    showDropdown.value = true
  } else {
    debouncedSuggest.cancel()
    cancelSuggestions()
    suggestions.value = []
    showDropdown.value = term.trim().length === 0 && history.value.length > 0
  }
}

function onFocus() {
  isFocused.value = true
  if (!store.query.trim() && history.value.length > 0) {
    showDropdown.value = true
  } else if (store.query.trim().length >= 2) {
    showDropdown.value = true
  }
}

let blurTimer = null
function onBlur() {
  blurTimer = setTimeout(() => {
    isFocused.value = false
    showDropdown.value = false
    activeIndex.value = -1
  }, 150)
}

function onSubmit() {
  showDropdown.value = false
  activeIndex.value = -1

  if (store.query.trim()) {
    addTerm(store.query)
  }
  store.search()
}

function onClear() {
  debouncedSuggest.cancel()
  cancelSuggestions()
  suggestions.value = []
  showDropdown.value = false
  activeIndex.value = -1
  store.clearSearch()
}

function selectSuggestion(show) {
  clearTimeout(blurTimer)
  showDropdown.value = false
  activeIndex.value = -1
  addTerm(show.name)
  store.searchFromSuggestion(show)
}

function selectHistory(term) {
  clearTimeout(blurTimer)
  showDropdown.value = false
  activeIndex.value = -1
  store.onInput(term)
  addTerm(term)
  store.search()
}

function onRemoveHistory(term) {
  clearTimeout(blurTimer)
  removeTerm(term)
  if (history.value.length === 0) showDropdown.value = false
}

function onClearHistory() {
  clearTimeout(blurTimer)
  clearHistory()
  showDropdown.value = false
}

function totalItems() {
  if (!store.query.trim() && history.value.length > 0) return history.value.length
  return suggestions.value.length
}

function onKeydown(e) {
  if (!showDropdown.value) return

  const count = totalItems()
  if (count === 0) return

  if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % count
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    activeIndex.value = activeIndex.value <= 0 ? count - 1 : activeIndex.value - 1
  } else if (e.key === 'Enter' && activeIndex.value >= 0) {
    e.preventDefault()
    if (!store.query.trim() && history.value.length > 0) {
      selectHistory(history.value[activeIndex.value])
    } else if (suggestions.value[activeIndex.value]) {
      selectSuggestion(suggestions.value[activeIndex.value])
    }
  } else if (e.key === 'Escape') {
    showDropdown.value = false
    activeIndex.value = -1
  }
}

watch(() => store.query, (val) => {
  if (!val.trim()) {
    suggestions.value = []
  }
})

defineExpose({ isDropdownOpen: showDropdown })
</script>

<template>
  <div class="search-bar-wrapper" :class="{ 'search-bar-wrapper--focused': isFocused }">
    <v-text-field
      :model-value="store.query"
      placeholder="Search for a TV show..."
      prepend-inner-icon="mdi-magnify"
      :loading="store.isLoading"
      clearable
      hide-details
      density="comfortable"
      single-line
      class="search-input"
      @update:model-value="onInput"
      @keydown.enter.exact="onSubmit"
      @keydown="onKeydown"
      @focus="onFocus"
      @blur="onBlur"
      @click:clear="onClear"
    />
    <SearchSuggestions
      v-if="showDropdown"
      :suggestions="suggestions"
      :is-loading="isSuggestLoading"
      :query="store.query"
      :active-index="activeIndex"
      @select="selectSuggestion"
      @select-history="selectHistory"
      @remove-history="onRemoveHistory"
      @clear-history="onClearHistory"
    />
  </div>
</template>

<style scoped>
.search-bar-wrapper {
  position: relative;
  transition: transform 0.25s ease;
}

.search-bar-wrapper--focused {
  transform: scale(1.01);
}

.search-bar-wrapper--focused :deep(.v-field) {
  box-shadow: 0 0 0 3px rgba(var(--v-theme-primary), 0.18);
  border-color: rgb(var(--v-theme-primary));
}
</style>
