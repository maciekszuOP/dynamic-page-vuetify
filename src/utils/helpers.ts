// src/utils/helpers.ts

/**
 * Funkcja pomocnicza do tworzenia opóźnienia opartego na Promise.
 * Używana głównie do symulacji operacji asynchronicznych (np. wywołań API).
 * @param ms - Czas opóźnienia w milisekundach.
 */
export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));