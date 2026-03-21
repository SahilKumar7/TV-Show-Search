<script setup>
import { useSearchStore } from '@/stores/searchStore'

const store = useSearchStore()

function onInput(val) {
  store.onInput(val ?? '')
}

function onSubmit() {
  store.search()
}

function onClear() {
  store.clearSearch()
}
</script>

<template>
  <div class="search-bar-wrapper">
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
      @click:clear="onClear"
    />
  </div>
</template>

<style scoped>
.search-bar-wrapper {
  position: relative;
}
</style>
