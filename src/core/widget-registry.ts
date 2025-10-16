// src/core/widget-registry.ts
//
// Ten plik to  opis skąd mają pochodzić propsy
// dla poszczególnych komponentów (widgetów).
// Nie importujemy tutaj store'ów ani funkcji - tylko nazwy
// Rozwiązywanie nazw dzieje się w dataSystem/useWidgetProps.


export type FunctionCfg = { 
    source: 'function'; 
    name: string; 
    // Argument może być wartością stałą LUB referencją do innego propa
    args?: Array<any | string> 
};
export type SourceCfg =
  | { source: 'literal'; value: any }                                  // stała wartość
  | FunctionCfg                              // nazwa funkcji z dataSystem.functions
  | { source: 'pinia'; store: string; path: string }                   // nazwa store'a z dataSystem.stores + ścieżka

// Klucze: NAZWY komponentów (np. plików z ./widgets/)
// Wartości: mapy "nazwaPropa -> źródło"
export const widgetRegistry: Record<string, Record<string, SourceCfg>> = {
  // 1) Prosty widget ze stałymi wartościami
  StaticInfoWidget: {
    title:   { source: 'literal', value: 'Ogólny Stan Systemu' },
    content: { source: 'literal', value: 'System działa poprawnie i wszystkie moduły są aktywne.' }
  },

  // 2) Prop pobierany z Pinia
  AssetInventoryChart: {
    deviceCounts: { source: 'pinia', store: 'assets', path: 'deviceCounts' }
  },

  // 3) Prop z funkcji (np. znacznik czasu)
  ReportTimestamp: {
    timestamp: { source: 'function', name: 'getReportTimestamp' }
  },

  // 3) Prop z funkcji ze zmienną
  // TODO: async funkcja
    DeviceComplianceChart: {
        // 1. Definiujemy prop 'period' (pobierany z Pinia)
        period:    { source: 'literal', value: 'last30d' },
        // 2. Prop 'chartData' używa wartości z $period jako argumentu
        chartData: { source: 'function', name: 'getComplianceDonut', args: ['$period', 2025] }
    }

};
