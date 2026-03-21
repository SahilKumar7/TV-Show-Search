<script setup>
import ThemeToggle from './ThemeToggle.vue'
</script>

<template>
  <v-app-bar flat class="px-4" color="surface">
    <v-app-bar-title>
      <div class="d-flex align-center ga-2">
        <v-icon color="primary" size="28">mdi-television-classic</v-icon>
        <span class="text-h6 font-weight-bold">TV Show Search</span>
      </div>
    </v-app-bar-title>

    <template #append>
      <ThemeToggle />
      <v-btn
        icon
        variant="text"
        href="https://github.com/SahilKumar7/TV-Show-Search"
        target="_blank"
        aria-label="GitHub"
      >
        <v-icon>mdi-github</v-icon>
      </v-btn>
    </template>
  </v-app-bar>
</template>
