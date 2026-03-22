<script setup>
import { computed, ref } from 'vue'
import { useSearchStore } from '@/stores/searchStore'
import AppNavbar from '@/components/AppNavbar.vue'
import SearchBar from '@/components/SearchBar.vue'
import ShowCard from '@/components/ShowCard.vue'
import NoResults from '@/components/NoResults.vue'
import SkeletonGrid from '@/components/SkeletonGrid.vue'

const store = useSearchStore()
const searchBarRef = ref(null)

const currentView = computed(() => {
  if (store.isLoading) return 'loading'
  if (store.results.length) return 'results'
  if (store.hasSearched && !store.isLoading) return 'empty'
  return 'idle'
})
</script>

<template>
  <v-app>
    <AppNavbar />

    <v-main>
      <!-- Hero search section -->
      <section class="hero-section py-12 py-md-16">
        <v-container class="text-center" style="max-width: 640px">
          <v-icon size="56" color="primary" class="mb-4 hero-icon">mdi-television-classic</v-icon>
          <h1 class="text-h4 text-md-h3 font-weight-bold mb-2">
            Discover TV Shows
          </h1>
          <p class="text-body-1 mb-8" style="opacity: 0.65">
            Search thousands of shows &mdash; get ratings, genres, and details instantly.
          </p>
          <SearchBar ref="searchBarRef" />
        </v-container>
      </section>

      <!-- Error alert -->
      <transition name="fade" mode="out-in">
        <v-container v-if="store.error" style="max-width: 640px">
          <v-alert
            type="error"
            variant="tonal"
            closable
            class="mb-6"
            @click:close="store.error = null"
          >
            {{ store.error }}
          </v-alert>
        </v-container>
      </transition>

      <!-- Results area (hidden while suggestions dropdown is open) -->
      <v-container v-show="!searchBarRef?.isDropdownOpen" class="pb-12">
        <transition name="fade" mode="out-in">
          <!-- Loading skeletons -->
          <SkeletonGrid v-if="currentView === 'loading'" key="loading" />

          <!-- Results grid -->
          <v-row v-else-if="currentView === 'results'" key="results">
            <v-col
              v-for="(show, i) in store.results"
              :key="show.id"
              cols="12"
              sm="6"
              md="4"
              lg="3"
            >
              <ShowCard :show="show" :index="i" />
            </v-col>
          </v-row>

          <!-- No results -->
          <NoResults v-else-if="currentView === 'empty'" key="empty" :query="store.query" />
        </transition>
      </v-container>

      <!-- Footer -->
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
  position: relative;
  z-index: 10;
  background: linear-gradient(
    180deg,
    rgba(var(--v-theme-primary), 0.08) 0%,
    transparent 100%
  );
}

.hero-icon {
  animation: hero-pulse 2.5s ease-in-out infinite;
}

@keyframes hero-pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.08); opacity: 0.85; }
}

/* State transition: fade between loading / results / empty */
.fade-enter-active {
  transition: opacity 0.3s ease;
}
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
