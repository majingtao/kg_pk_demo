
import React from 'react';
import { CORE_KPIS } from '../constants';
import { KpiItem } from '../types';

const KpiCard: React.FC<{ item: KpiItem }> = ({ item }) => {
  const isCritical = item.status === 'critical' || (typeof item.value === 'number' && item.value < 85);
  const isWarning = item.status === 'warning' || (typeof item.value === 'number' && item.value < 90 && item.value >= 85);

  return (
    <div className={`glass-panel p-4 rounded-xl relative overflow-hidden group transition-all duration-300 hover:border-cyan-500/50`}>
      <div className="flex justify-between items-start mb-2">
        <span className="text-sm font-medium text-slate-400">{item.label}</span>
        <div className={`text-xs px-2 py-0.5 rounded-full ${
          item.trend === 'up' ? 'bg-green-500/10 text-green-400' : 
          item.trend === 'down' ? 'bg-red-500/10 text-red-400' : 'bg-slate-500/10 text-slate-400'
        }`}>
          {item.trend === 'up' ? '↑' : item.trend === 'down' ? '↓' : '→'}
        </div>
      </div>
      <div className="flex items-baseline space-x-1">
        <span className={`text-3xl font-digital font-bold ${
          isCritical ? 'text-rose-500 glow-red' : 
          isWarning ? 'text-amber-400 glow-amber' : 
          'text-cyan-400 glow-cyan'
        }`}>
          {item.value}
        </span>
        <span className="text-xs text-slate-500">{item.unit}</span>
      </div>
      
      {/* Decorative background line */}
      <div className={`absolute bottom-0 left-0 h-1 transition-all duration-500 ${
        isCritical ? 'bg-rose-500 w-full' : 
        isWarning ? 'bg-amber-400 w-2/3' : 
        'bg-cyan-500 w-1/3 group-hover:w-full'
      }`}></div>
    </div>
  );
};

const KpiGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-6 gap-4 p-6 pt-4">
      {CORE_KPIS.map((kpi, idx) => (
        <KpiCard key={idx} item={kpi} />
      ))}
    </div>
  );
};

export default KpiGrid;
