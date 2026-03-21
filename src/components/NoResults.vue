<script setup>
defineProps({
  query: { type: String, default: '' },
})
</script>

<template>
  <v-container class="text-center py-16">
    <v-icon size="80" color="primary" class="mb-4" style="opacity: 0.4">
      mdi-television-off
    </v-icon>
    <h2 class="text-h5 font-weight-medium mb-2" style="opacity: 0.7">
      No shows found
    </h2>
    <p class="text-body-1" style="opacity: 0.5">
      We couldn't find anything for "<strong>{{ query }}</strong>". Try a different search term.
    </p>
  </v-container>
</template>
