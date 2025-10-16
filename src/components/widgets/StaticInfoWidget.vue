<script setup lang="ts">
const props = withDefaults(defineProps<{
  title?: string
  content?: string
}>(), {
  title: 'Informacja',
  content: 'Brak danych do wyświetlenia.'
})
</script>

<template>
  <v-card :elevation="2" rounded="xl" class="h-100">
    <v-card-title class="text-subtitle-1 font-weight-medium">
      {{ props.title }}
    </v-card-title>
    <v-divider />
    <v-card-text class="text-body-2">
      {{ props.content }}
    </v-card-text>
  </v-card>
</template>
