// src/core/functionModule.ts

// 1. Synchroniczna funkcja
export function getReportTimestamp() {
    return new Date().toLocaleTimeString('pl-PL');
}

// 2. Asynchroniczna funkcja (Symulacja API)
// src/core/functionModule.ts
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));
// TO SPRÓBOWAĆ KIEDYŚ NA ASYNC 
export function getComplianceDonut(period: string, year: number) {
  console.log(`[MOCK] getComplianceDonut(period=${period}, year=${year})`);
  try {
    //await delay(400); 

    const labels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const base = 72; 
    const data = labels.map((_, i) => {
      const v = base + Math.sin(i / 2) * 6; 
      return Math.round(Math.min(100, Math.max(50, v)));
    });

    return {
      labels,
      datasets: [{
        label: `Compliance (${period ?? 'n/a'} ${year ?? ''})`,
        data,
        fill: false,
        borderColor: '#22c55e',
        tension: 0.3,
      }]
    };
  } catch (e) {
    console.warn('[getComplianceDonut] failed:', e);
    return {
      labels: ['—'],
      datasets: [{ label: 'Error', data: [0], borderColor: '#ef4444' }]
    };
  }
}
