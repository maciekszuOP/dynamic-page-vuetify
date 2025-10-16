import { ref, computed, onMounted } from 'vue';
import { fetchDevices, type DeviceRecord } from '@/api/devices';

export function useDeviceCompliance(autoLoad = true) {
  const devices = ref<DeviceRecord[] | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const total = computed(() => devices.value?.length ?? 0);
  const compliantCount = computed(() => devices.value?.filter(d => d.compliant).length ?? 0);
  const nonCompliantCount = computed(() => devices.value?.filter(d => !d.compliant).length ?? 0);
  const compliancePct = computed(() => total.value ? Math.round((compliantCount.value / total.value) * 100) : 0);

  async function load() {
    loading.value = true;
    error.value = null;
    try {
      devices.value = await fetchDevices();
    } catch (e: any) {
      error.value = e.message ?? 'Błąd podczas pobierania danych';
    } finally {
      loading.value = false;
    }
  }

  if (autoLoad) onMounted(load);

  return { devices, loading, error, total, compliantCount, nonCompliantCount, compliancePct, load };
}
