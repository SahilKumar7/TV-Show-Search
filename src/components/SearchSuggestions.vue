<script setup>
import { useSearchHistory } from '@/composables/useSearchHistory'

const props = defineProps({
  suggestions: { type: Array, default: () => [] },
  isLoading: { type: Boolean, default: false },
  query: { type: String, default: '' },
  activeIndex: { type: Number, default: -1 },
})

const emit = defineEmits(['select', 'select-history', 'remove-history', 'clear-history'])

const { history, clearHistory } = useSearchHistory()

const showHistory = computed(() => !props.query.trim() && history.value.length > 0)
const showSuggestions = computed(() => props.query.trim().length >= 2)
</script>

<script>
import { computed } from 'vue'
</script>

<template>
  <transition name="dropdown">
    <div v-if="showHistory || showSuggestions" class="suggestions-dropdown">
      <!-- Search history (empty query) -->
      <template v-if="showHistory">
        <div class="suggestions-header">
          <span class="text-caption font-weight-medium" style="opacity: 0.6">Recent searches</span>
          <v-btn
            variant="text"
            size="x-small"
            color="primary"
            @click.stop="emit('clear-history')"
          >
            Clear
          </v-btn>
        </div>
        <div
          v-for="(term, i) in history"
          :key="'h-' + term"
          class="suggestion-item history-item"
          :class="{ 'suggestion-item--active': i === activeIndex }"
          @mousedown.prevent="emit('select-history', term)"
        >
          <v-icon size="16" class="mr-3" style="opacity: 0.4">mdi-history</v-icon>
          <span class="text-body-2 flex-grow-1">{{ term }}</span>
          <v-btn
            icon
            variant="text"
            size="x-small"
            @click.stop="emit('remove-history', term)"
          >
            <v-icon size="14">mdi-close</v-icon>
          </v-btn>
        </div>
      </template>

      <!-- Suggestions (2+ chars) -->
      <template v-else-if="showSuggestions">
        <div v-if="isLoading && suggestions.length === 0" class="suggestions-loading">
          <v-progress-circular indeterminate size="20" width="2" color="primary" />
          <span class="text-caption ml-2" style="opacity: 0.5">Searching...</span>
        </div>
        <template v-else>
          <div
            v-for="(show, i) in suggestions"
            :key="show.id"
            class="suggestion-item"
            :class="{ 'suggestion-item--active': i === activeIndex }"
            @mousedown.prevent="emit('select', show)"
          >
            <v-avatar size="32" rounded="sm" class="mr-3">
              <v-img v-if="show.image" :src="show.image" :alt="show.name" cover />
              <v-icon v-else size="18" color="primary">mdi-television</v-icon>
            </v-avatar>
            <div class="flex-grow-1 overflow-hidden">
              <div class="text-body-2 font-weight-medium text-truncate">{{ show.name }}</div>
              <div class="text-caption" style="opacity: 0.5">
                <span v-if="show.network">{{ show.network }}</span>
                <span v-if="show.network && show.year"> &middot; </span>
                <span v-if="show.year">{{ show.year }}</span>
              </div>
            </div>
          </div>
          <div v-if="suggestions.length === 0 && !isLoading" class="suggestions-empty">
            <span class="text-caption" style="opacity: 0.4">No suggestions</span>
          </div>
        </template>
      </template>
    </div>
  </transition>
</template>

<style scoped>
.suggestions-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 100;
  margin-top: 4px;
  background: rgb(var(--v-theme-surface));
  border: 1px solid rgba(var(--v-theme-on-surface), 0.1);
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
  overflow: hidden;
  max-height: 360px;
  overflow-y: auto;
}

.suggestions-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px 4px;
}

.suggestion-item {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.suggestion-item:hover,
.suggestion-item--active {
  background: rgba(var(--v-theme-primary), 0.08);
}

.suggestions-loading,
.suggestions-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 16px;
}

.dropdown-enter-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.dropdown-leave-active {
  transition: opacity 0.12s ease, transform 0.12s ease;
}
.dropdown-enter-from {
  opacity: 0;
  transform: translateY(-6px);
}
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
