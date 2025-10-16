<template>
  <div class="d-flex align-center justify-center pa-4">
    <v-progress-circular indeterminate :size="24" class="mr-3" />
    <span><slot>Ładowanie…</slot></span>
  </div>
</template>

<script setup lang="ts">
// Vuetify 3 loader with slot text
</script>
