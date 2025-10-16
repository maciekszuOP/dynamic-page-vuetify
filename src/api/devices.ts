export type DeviceRecord = {
  id: string;
  name: string;
  type: 'laptop' | 'desktop' | 'phone' | 'tablet';
  platform: 'Windows' | 'macOS' | 'Linux' | 'Android' | 'iOS';
  osVersion: string;
  lastSeen: string;
  compliant: boolean;
};

const SAMPLE: DeviceRecord[] = [
  { id: 'd-001', name: 'HR-WS-01', type: 'desktop', platform: 'Windows', osVersion: '11 23H2', lastSeen: '2025-10-11T19:20:00Z', compliant: true },
  { id: 'd-002', name: 'HR-WS-02', type: 'desktop', platform: 'Windows', osVersion: '10 22H2', lastSeen: '2025-10-11T06:10:00Z', compliant: false },
  { id: 'l-003', name: 'CEO-MBP', type: 'laptop', platform: 'macOS', osVersion: '15.0', lastSeen: '2025-10-12T07:30:00Z', compliant: true },
  { id: 'p-004', name: 'Ops-Galaxy', type: 'phone', platform: 'Android', osVersion: '14', lastSeen: '2025-10-12T08:00:00Z', compliant: true },
  { id: 't-005', name: 'Sales-iPad', type: 'tablet', platform: 'iOS', osVersion: '18.0', lastSeen: '2025-10-10T22:00:00Z', compliant: false },
];

export async function fetchDevices(): Promise<DeviceRecord[]> {
  const delay = 600 + Math.random() * 400;
  await new Promise(r => setTimeout(r, delay));
  return JSON.parse(JSON.stringify(SAMPLE));
}
