<template>
  <v-row>
    <v-col
      v-for="n in 8"
      :key="n"
      cols="12"
      sm="6"
      md="4"
      lg="3"
    >
      <v-skeleton-loader
        type="image, article"
        class="rounded-lg"
      />
    </v-col>
  </v-row>
</template>
