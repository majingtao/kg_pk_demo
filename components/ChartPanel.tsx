
import React from 'react';

interface ChartPanelProps {
  title: string;
  icon?: string;
  children: React.ReactNode;
  className?: string;
  subtitle?: string;
}

const ChartPanel: React.FC<ChartPanelProps> = ({ title, icon, children, className = "", subtitle }) => {
  return (
    <div className={`glass-panel rounded-xl overflow-hidden flex flex-col ${className}`}>
      <div className="px-5 py-3 border-b border-slate-800 bg-slate-800/20 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          {icon && <i className={`${icon} text-cyan-400 text-sm`}></i>}
          <h3 className="text-sm font-semibold text-slate-200 tracking-wide uppercase">{title}</h3>
        </div>
        {subtitle && <span className="text-[10px] font-medium text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-700">{subtitle}</span>}
      </div>
      <div className="flex-1 p-5 overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default ChartPanel;
