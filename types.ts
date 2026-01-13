
export interface KpiItem {
  label: string;
  value: string | number;
  unit: string;
  status: 'healthy' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
}

export interface OrderStats {
  total: number;
  wip: number;
  completed: number;
  delayed: number;
}

export interface MachineStatus {
  running: number;
  idle: number;
  faulty: number;
  uptime: number;
}

export interface Exception {
  id: string;
  type: string;
  content: string;
  level: 'error' | 'warning';
  time: string;
}

export interface DBHData {
  actual: number;
  target: number;
  rate: number;
}
