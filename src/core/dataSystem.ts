// src/core/dataSystem.ts (Poprawione typowanie)

import { useSecurityStore } from '@/stores/security';
import { useAssetsStore } from '@/stores/assets';
import { useSystemStore } from '@/stores/system'; 
import { widgetRegistry } from './widget-registry';
import * as functionModule from './functionModule'; 


export const dataSystem = {
  functions: functionModule as Record<string, (...args: any[]) => any>,

  // Fabryki store’ów (Pinia).
  stores: {
    security: useSecurityStore,
    assets: useAssetsStore,
    system: useSystemStore, 
  } as Record<string, any>,  

  // Rejestr widgetów
  widgets: widgetRegistry,
};