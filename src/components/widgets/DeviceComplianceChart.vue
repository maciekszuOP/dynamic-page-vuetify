<template>
  <v-card :elevation="2" rounded="xl" class="h-100">
    <v-card-title class="text-subtitle-1">Zgodność urządzeń</v-card-title>
    <v-divider />
    <v-card-text>
      <div class="chart-wrap">
        <Bar :data="chartData" :options="chartOptions" />
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from 'vuetify'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  BarElement, CategoryScale, LinearScale, Tooltip, Legend
} from 'chart.js'

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend)

type Series = { label: string; data: number[] }
const props = defineProps<{
  labels?: string[]
  series?: Series[]
}>()

const theme = useTheme()
const isDark = computed(() => theme.current.value.dark)
const textColor = computed(() => (isDark.value ? '#FFFFFF' : '#1F1F1F'))
const gridColor = computed(() => (isDark.value ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.12)'))
const colors = computed(() => theme.current.value.colors)

const chartData = computed(() => {
  const baseLabels = props.labels ?? ['Windows', 'macOS', 'Linux', 'iOS', 'Android']
  const baseSeries = props.series ?? [
    { label: 'Zgodne',      data: [65, 59, 80, 81, 56] },
    { label: 'Niekompletne', data: [12,  9,  5,  3, 10] },
  ]
  // przypisz kolory z motywu
  const palette = [
    colors.value.success || '#4caf50',
    colors.value.error   || '#f44336',
    colors.value.primary || '#1976d2',
    colors.value.info    || '#2196f3',
    colors.value.warning || '#fb8c00',
    colors.value.secondary || '#424242',
  ]
  return {
    labels: baseLabels,
    datasets: baseSeries.map((s, i) => ({
      label: s.label,
      data: s.data,
      backgroundColor: palette[i % palette.length] + (isDark.value ? 'CC' : 'B3'), // delikatna przezroczystość
      borderColor: palette[i % palette.length],
      borderWidth: 1,
      maxBarThickness: 28,
    })),
  }
})

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { labels: { color: textColor.value } },
    tooltip: { enabled: true },
  },
  scales: {
    x: {
      ticks: { color: textColor.value },
      grid: { color: gridColor.value },
    },
    y: {
      beginAtZero: true,
      ticks: { color: textColor.value },
      grid: { color: gridColor.value },
    },
  },
}))
</script>

<style scoped>
.chart-wrap { position: relative; height: 300px; width: 100%; }
</style>
