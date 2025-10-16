// src/utils/useWidgetProps.ts
//
// Składa propsy z: literal / function / pinia.
// Brak gałęzi 'api' – asynchroniczne pobranie rób wewnątrz funkcji (source: 'function') lub w store.

import { reactive, toRefs, watch } from 'vue';
import { dataSystem } from '@/core/dataSystem';
import type { SourceCfg, FunctionCfg } from '@/core/widget-registry'; // UŻYWAMY TYCH SAMYCH TYPÓW

// proste pobieranie po ścieżce "a.b.c"
function getByPath(obj: any, path: string) {
  return path.split('.').reduce((acc, k) => (acc == null ? undefined : acc[k]), obj);
}

// rozwiązywanie argumentów: "$nazwa" → state[nazwa]
function resolveArgs(rawArgs: any[] | undefined, state: Record<string, any>) {
  if (!rawArgs) return [];
  return rawArgs.map((a) => (typeof a === 'string' && a.startsWith('$') ? state[a.slice(1)] : a));
}

// pomocnik: odpal funkcję (sync/async) i wpisz wynik do state[propName]
function runFunctionProp(
  componentName: string,
  propName: string,
  cfg: FunctionCfg,
  state: Record<string, any>
) {
  const fn = dataSystem.functions[cfg.name];
  if (!fn) {
    console.warn(`[useWidgetProps] Missing function "${cfg.name}" for ${componentName}.${propName}`);
    state[propName] = undefined;
    return;
  }
  try {
    const args = resolveArgs(cfg.args, state);
    const result = fn(...args);
    if (result && typeof (result as any).then === 'function') {
      state[propName] = undefined;
      (result as Promise<any>)
        .then((val) => { state[propName] = val; })
        .catch((e) => {
          console.warn(`[useWidgetProps] Function "${cfg.name}" failed for ${componentName}.${propName}`, e);
          state[propName] = undefined;
        });
    } else {
      state[propName] = result;
    }
  } catch (e) {
    console.warn(`[useWidgetProps] Function "${cfg.name}" threw for ${componentName}.${propName}`, e);
    state[propName] = undefined;
  }
}

export function useWidgetProps(componentName: string, explicitProps?: Record<string, any>) {
  const def = (dataSystem.widgets as Record<string, Record<string, SourceCfg>>)[componentName] ?? {};
  const state: Record<string, any> = reactive({});
  const entries = Object.entries(def) as [string, SourceCfg][];

  // 1) Najpierw źródła synchroniczne, które są „danymi wejściowymi” dla funkcji:
  //    literal + pinia (z watch), żeby $-argumenty miały wartości.
  for (const [propName, cfg] of entries) {
    if (cfg.source === 'literal') {
      state[propName] = cfg.value;
    } else if (cfg.source === 'pinia') {
      const factory = dataSystem.stores[cfg.store];
      if (!factory) {
        console.warn(`[useWidgetProps] Missing store "${cfg.store}" for ${componentName}.${propName}`);
        state[propName] = undefined;
        continue;
      }
      const store = factory();
      const getter = () => getByPath(store, cfg.path);
      state[propName] = getter();                 // snapshot
      watch(getter, (val) => { state[propName] = val; }); // pełna reaktywność
    }
  }

  // 2) Teraz funkcje (po tym, jak literal/pinia zostały ustawione),
  //    oraz watch na $-zależności, żeby funkcja odpalała się ponownie gdy $prop się zmieni.
  for (const [propName, cfg] of entries) {
    if (cfg.source !== 'function') continue;

    // odpal raz (initial)
    runFunctionProp(componentName, propName, cfg as FunctionCfg, state);

    // jeżeli funkcja ma args z referencjami "$prop", re-watchuj te zależności
    const rawArgs = (cfg as FunctionCfg).args ?? [];
    const depKeys = rawArgs
      .filter((a) => typeof a === 'string' && a.startsWith('$'))
      .map((a) => (a as string).slice(1));

    if (depKeys.length) {
      watch(
        () => depKeys.map((k) => state[k]),
        () => runFunctionProp(componentName, propName, cfg as FunctionCfg, state),
        { deep: false } // zmiana wartości wystarczy
      );
    }
  }

  // 3) Nadpisania (props z planu/layoutu mają ostatnie słowo)
  if (explicitProps) Object.assign(state, explicitProps);

  return toRefs(state);
}
