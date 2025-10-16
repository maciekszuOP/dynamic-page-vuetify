<template>
  <v-container fluid class="pa-0">
    <v-row
      v-for="(row, rIdx) in normalized.rows"
      :key="rIdx"
      :class="row.class"
      no-gutters
    >
      <v-col
        v-for="(col, cIdx) in row.cols"
        :key="cIdx"
        :cols="col.cols ?? 12"
        :md="col.md"
        :lg="col.lg"
        class="pa-2"
      >
        <component
          v-if="col.widget?.type"
          :is="resolve(col.widget?.type)"
          v-bind="col.widget?.props"
        />
        <UnknownWidget v-else :name="col.widget?.type ?? 'brak'" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, defineComponent } from 'vue'

// Jeśli trzymasz widgety w src/components/widgets/
import StaticInfoWidget from '@/components/widgets/StaticInfoWidget.vue'
import ReportTimestamp from '@/components/widgets/ReportTimestamp.vue'
import DeviceComplianceChart from '@/components/widgets/DeviceComplianceChart.vue'
import AssetInventoryChart from '@/components/widgets/AssetInventoryChart.vue'
import Loader from '@/components/widgets/Loader.vue'

type WidgetDef = { type: string; props?: Record<string, any> }
type ColDef = { cols?: number; md?: number; lg?: number; class?: string; widget?: WidgetDef }
type RowDef = { class?: string; cols: ColDef[] }
type LayoutDef = { rows: RowDef[] }

type RawPlan = {
  layout?: { gridColumns?: number }
  components?: Array<{
    id: string
    componentName: string
    layout: { colSpan: number }
    props?: Record<string, any>
  }>
}

const props = defineProps<{
  layout?: LayoutDef
  plan?: RawPlan
}>()

// Fallback „nieznany widget”
const UnknownWidget = defineComponent({
  name: 'UnknownWidget',
  props: { name: { type: String, default: 'Unknown' } },
  template: `
    <v-card variant="outlined" rounded="xl" class="pa-4 d-flex flex-column align-center justify-center text-center">
      <v-icon icon="mdi-help-circle-outline" size="28" class="mb-2" />
      <div class="text-subtitle-2">Nieznany widget</div>
      <div class="text-caption text-medium-emphasis mt-1">{{ name }}</div>
    </v-card>
  `,
})

// Rejestr znanych komponentów
const registry: Record<string, any> = {
  StaticInfoWidget,
  ReportTimestamp,
  DeviceComplianceChart,
  AssetInventoryChart,
  Loader,
}

// jeśli nazwy w planie nie pokrywają się 1:1
const widgetMap: Record<string, string> = {
  // np.: "StaticInfo": "StaticInfoWidget",
  // "ComplianceChart": "DeviceComplianceChart",
  // "InventoryChart": "AssetInventoryChart",
  // "ReportTime": "ReportTimestamp",
}

function adaptPlanToLayout(plan: RawPlan | undefined): LayoutDef {
  if (!plan) return { rows: [] }
  const gridCols = plan.layout?.gridColumns ?? 1
  const toVuetifyCols = (colSpan: number) =>
    Math.max(1, Math.min(12, Math.round((colSpan / gridCols) * 12)))

  const rows: RowDef[] = []
  let current: RowDef = { cols: [] }
  let acc = 0

  for (const c of plan.components ?? []) {
    const type = widgetMap[c.componentName] ?? c.componentName
    const cols = toVuetifyCols(c.layout?.colSpan ?? gridCols)
    if (acc + cols > 12 && current.cols.length) {
      rows.push(current); current = { cols: [] }; acc = 0
    }
    current.cols.push({ cols, widget: { type, props: c.props ?? {} } })
    acc += cols
  }
  if (current.cols.length) rows.push(current)
  return { rows }
}

const normalized = computed<LayoutDef>(() => {
  if (props.layout?.rows?.length) return props.layout
  return adaptPlanToLayout(props.plan)
})

function resolve(t?: string) {
  if (!t) return UnknownWidget
  return registry[t] ?? defineAsyncComponent(() => Promise.resolve(UnknownWidget))
}
</script>

<style scoped>
/* delikatne odstępy i czytelny układ */
</style>
