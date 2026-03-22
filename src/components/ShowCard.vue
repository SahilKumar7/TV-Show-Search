<script setup>
import { computed } from 'vue'

const props = defineProps({
  show: { type: Object, required: true },
  index: { type: Number, default: 0 },
})

const staggerDelay = computed(() => `${Math.min(props.index * 50, 400)}ms`)

const FALLBACK_IMG = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="210" height="295" viewBox="0 0 210 295">'
  + '<rect width="210" height="295" fill="#2D1515"/>'
  + '<text x="105" y="155" text-anchor="middle" fill="#DC2626" font-size="48" font-family="sans-serif">TV</text>'
  + '</svg>'
)

function imgSrc(show) {
  return show.image || FALLBACK_IMG
}
</script>

<template>
  <v-card
    class="show-card d-flex flex-column"
    :href="show.url"
    target="_blank"
    rel="noopener"
    :style="{ animationDelay: staggerDelay }"
  >
    <v-img
      :src="imgSrc(show)"
      :alt="show.name"
      aspect-ratio="0.71"
      cover
      class="show-card__image"
    >
      <template #placeholder>
        <div class="d-flex align-center justify-center fill-height">
          <v-progress-circular indeterminate color="primary" size="32" />
        </div>
      </template>
    </v-img>

    <v-card-item class="flex-grow-1">
      <v-card-title class="text-subtitle-1 font-weight-bold text-wrap">
        {{ show.name }}
      </v-card-title>
      <v-card-subtitle v-if="show.network" class="text-caption">
        {{ show.network }}
        <span v-if="show.premiered"> &middot; {{ show.premiered.slice(0, 4) }}</span>
      </v-card-subtitle>
    </v-card-item>

    <v-card-text class="pt-0">
      <div v-if="show.rating" class="d-flex align-center ga-2 mb-2">
        <v-icon color="accent" size="18">mdi-star</v-icon>
        <span class="text-body-2 font-weight-medium" style="color: rgb(var(--v-theme-accent))">
          {{ show.rating.toFixed(1) }}
        </span>
      </div>

      <div v-if="show.genres.length" class="d-flex flex-wrap ga-1">
        <v-chip
          v-for="genre in show.genres"
          :key="genre"
          size="x-small"
          color="secondary"
          variant="tonal"
          class="genre-chip"
        >
          {{ genre }}
        </v-chip>
      </div>

      <p v-if="show.summary" class="text-body-2 mt-2 show-card__summary">
        {{ show.summary.slice(0, 120) }}{{ show.summary.length > 120 ? '...' : '' }}
      </p>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.show-card {
  text-decoration: none;
  height: 100%;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
              box-shadow 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  animation: card-enter 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: var(--stagger, 0ms);
}

.show-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2) !important;
}

.show-card__summary {
  opacity: 0.75;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.genre-chip {
  transition: transform 0.15s ease;
}

.genre-chip:hover {
  transform: scale(1.08);
}

@keyframes card-enter {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
