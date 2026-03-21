<script setup>
import { useTheme } from 'vuetify'

const theme = useTheme()

function toggle() {
  theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
}
</script>

<template>
    <v-btn icon variant="text" aria-label="Toggle theme" @click="toggle">
    <v-icon>{{ theme.global.current.value.dark ? 'mdi-white-balance-sunny' : 'mdi-moon-waning-crescent' }}</v-icon>
  </v-btn>
</template>
