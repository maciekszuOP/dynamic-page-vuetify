<template>
  <v-card :elevation="2" rounded="xl" class="h-100">
    <v-card-title class="text-subtitle-1">Inwentarz zasobów</v-card-title>
    <v-divider />
    <v-card-text>
      <div class="chart-wrap">
        <Doughnut :data="chartData" :options="chartOptions" />
      </div>
      <div class="d-flex flex-wrap mt-4 ga-2">
        <v-chip
          v-for="(label, idx) in chartData.labels"
          :key="idx"
          :text="`${label}: ${chartData.datasets[0].data[idx]}`"
          size="small"
          variant="flat"
          :color="chipColors[idx % chipColors.length]"
        />
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from 'vuetify'
import { Doughnut } from 'vue-chartjs'
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

const props = defineProps<{
  labels?: string[]
  data?: number[]
}>()

const theme = useTheme()
const isDark = computed(() => theme.current.value.dark)
const textColor = computed(() => (isDark.value ? '#FFFFFF' : '#1F1F1F'))
const colors = computed(() => theme.current.value.colors)

const slicePalette = computed(() => [
  colors.value.primary   || '#1976d2',
  colors.value.info      || '#2196f3',
  colors.value.warning   || '#fb8c00',
  colors.value.success   || '#4caf50',
  colors.value.error     || '#f44336',
  colors.value.secondary || '#424242',
])

const chipColors = slicePalette.value

const chartData = computed(() => {
  const labels = props.labels ?? ['Serwery', 'Laptopy', 'Stacje robocze', 'Urządzenia mobilne']
  const values = props.data   ?? [120, 300, 180, 150]
  return {
    labels,
    datasets: [{
      data: values,
      backgroundColor: slicePalette.value.map(c => c + (isDark.value ? 'CC' : 'B3')),
      borderColor: slicePalette.value,
      borderWidth: 1,
      hoverOffset: 6,
    }],
  }
})

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'bottom',
      labels: { color: textColor.value },
    },
    tooltip: { enabled: true },
  },
}))
</script>

<style scoped>
.chart-wrap { position: relative; height: 280px; width: 100%; }
</style>
