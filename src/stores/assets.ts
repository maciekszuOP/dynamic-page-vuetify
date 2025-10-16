// src/stores/assets.ts
import { defineStore } from 'pinia';

export const useAssetsStore = defineStore('assets', {
  state: () => ({
    filters: {
      period: 'last30d',
    },
    deviceCounts: {
      Laptopy: 14,
      Desktopy: 9,
      Telefony: 27,
      Tablety: 6,
    } as Record<string, number>,
  }),
});
