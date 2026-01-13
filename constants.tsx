
import React from 'react';
import { KpiItem, OrderStats, MachineStatus, Exception, DBHData } from './types';

export const CORE_KPIS: KpiItem[] = [
  { label: '订单完成率', value: 92.4, unit: '%', status: 'healthy', trend: 'up' },
  { label: '准时交货率', value: 88.5, unit: '%', status: 'warning', trend: 'down' },
  { label: '设备开机率', value: 94.2, unit: '%', status: 'healthy', trend: 'stable' },
  { label: 'DBH 达成率', value: 85.0, unit: '%', status: 'warning', trend: 'down' },
  { label: '工单准时完成率', value: 91.8, unit: '%', status: 'healthy', trend: 'up' },
  { label: 'CPK 达标率', value: 96.5, unit: '%', status: 'healthy', trend: 'stable' },
];

export const ORDER_STATS: OrderStats = {
  total: 1250,
  wip: 480,
  completed: 750,
  delayed: 20
};

export const MACHINE_STATS: MachineStatus = {
  running: 42,
  idle: 6,
  faulty: 2,
  uptime: 94.2
};

export const DBH_SUMMARY: DBHData = {
  actual: 4250,
  target: 5000,
  rate: 85.0
};

export const RECENT_EXCEPTIONS: Exception[] = [
  { id: '1', type: '延期订单', content: '订单 #ORD-8822 预计延期 24 小时交付', level: 'error', time: '10:24' },
  { id: '2', type: '设备超时', content: 'Line-B 组装机 停机时间超过 45 分钟', level: 'error', time: '09:45' },
  { id: '3', type: 'CPK 异常', content: '工序 OP-20 (精密焊接) 稳定性下滑至 1.25', level: 'warning', time: '09:12' },
  { id: '4', type: '超期工单', content: '工单 #WO-9901 已停滞 3 个班次', level: 'warning', time: '08:30' },
];

export const LINE_DBH_DATA = [
  { name: '产线 A', actual: 1200, target: 1250 },
  { name: '产线 B', actual: 950, target: 1250 },
  { name: '产线 C', actual: 1100, target: 1250 },
  { name: '产线 D', actual: 1000, target: 1250 },
];

export const DELIVERY_TREND = [
  { time: '08:00', planned: 50, actual: 48 },
  { time: '10:00', planned: 120, actual: 115 },
  { time: '12:00', planned: 200, actual: 180 },
  { time: '14:00', planned: 350, actual: 310 },
  { time: '16:00', planned: 500, actual: 420 },
];

export const CPK_HISTORY = [
  { date: 'Mon', val: 1.45 },
  { date: 'Tue', val: 1.52 },
  { date: 'Wed', val: 1.38 },
  { date: 'Thu', val: 1.22 },
  { date: 'Fri', val: 1.48 },
  { date: 'Sat', val: 1.55 },
  { date: 'Sun', val: 1.62 },
];
