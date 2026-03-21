<script setup>
import AppNavbar from '@/components/AppNavbar.vue'
</script>

<template>
  <v-app>
    <AppNavbar />

    <v-main>
      <section class="hero-section py-12 py-md-16">
        <v-container class="text-center" style="max-width: 640px">
          <v-icon size="56" color="primary" class="mb-4">mdi-television-classic</v-icon>
          <h1 class="text-h4 text-md-h3 font-weight-bold mb-2">
            Discover TV Shows
          </h1>
          <p class="text-body-1 mb-8" style="opacity: 0.65">
            Search thousands of shows &mdash; get ratings, genres, and details instantly.
          </p>
        </v-container>
      </section>

      <v-footer class="text-center d-flex flex-column pa-4" color="transparent">
        <p class="text-body-2" style="opacity: 0.45">
          Built with Vue 3, Vuetify, and the TVmaze API &middot; by Sahil
        </p>
      </v-footer>
    </v-main>
  </v-app>
</template>

<style>
.hero-section {
  background: linear-gradient(
    180deg,
    rgba(var(--v-theme-primary), 0.08) 0%,
    transparent 100%
  );
}
</style>
