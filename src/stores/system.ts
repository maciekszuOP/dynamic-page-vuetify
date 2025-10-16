// src/stores/system.ts
import { defineStore } from 'pinia';

export const useSystemStore = defineStore('system', {
  state: () => ({
    status: 'Operational',
  }),
});