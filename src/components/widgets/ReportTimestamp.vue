<script setup lang="ts">
const props = withDefaults(defineProps<{
  timestamp?: string
}>(), {
  timestamp: new Date().toLocaleString()
})
</script>

<template>
  <v-card :elevation="2" rounded="xl" class="h-100">
    <v-card-title class="text-subtitle-2">
      Ostatnia aktualizacja
    </v-card-title>
    <v-card-text class="d-flex align-center ga-2">
      <v-icon icon="mdi-clock-outline" size="18" />
      <span class="text-caption">{{ props.timestamp }}</span>
    </v-card-text>
  </v-card>
</template>
