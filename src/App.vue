<template>
  <v-app :class="themeClass">
    <v-main>
      <v-container fluid>
        <div v-if="error" class="d-flex align-center justify-center" style="min-height: 100vh;">
          <span class="text-h6 text-error">Błąd ładowania planu: {{ error }}</span>
        </div>

        <LayoutRenderer v-else-if="finalPlan" :plan="finalPlan" />

        <div v-else class="d-flex align-center justify-center" style="min-height: 100vh;">
          <span class="text-h6 text-grey">Ładowanie i konfigurowanie dashboardu...</span>
        </div>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import LayoutRenderer from './components/LayoutRenderer.vue';

// Reaktywne zmienne
const finalPlan = ref<RawPlan | null>(null);
const error = ref<string | null>(null);

interface RawPlan {
  layout?: { gridColumns?: number };
  components?: Array<{
    id: string;
    componentName: string;
    layout: { colSpan: number };
    props?: Record<string, any>;
  }>;
}

// Pobranie planu JSON
const PLAN_URL = import.meta.env.BASE_URL + 'llm-plan.json';

async function loadPlan() {
  const res = await fetch(PLAN_URL, { cache: 'no-store' });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  const raw: RawPlan = await res.json();
  const { layout = {}, components = [] } = raw;
  const { gridColumns = 1 } = layout;

  finalPlan.value = { layout: { gridColumns }, components };
}

onMounted(async () => {
  try {
    await loadPlan();
  } catch (e: any) {
    error.value = e?.message ?? String(e);
  }
});

// dynamiczna klasa dla dark/light theme
import { computed } from 'vue';
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const themeClass = computed(() => (prefersDark ? 'theme--dark' : 'theme--light'));
</script>

<style scoped>
/* dodatkowe style globalne dla Vuetify */
</style>
