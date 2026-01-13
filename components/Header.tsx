
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-between items-center px-6 py-4 border-b border-slate-800 bg-slate-900/50">
      <div className="flex items-center space-x-4">
        <div className="bg-cyan-500/20 p-2 rounded-lg border border-cyan-500/40">
          <i className="fas fa-industry text-cyan-400 text-xl"></i>
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-100">
            上海Parker工厂数字化监控平台 <span className="text-cyan-400">· 经营驾驶舱</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">实时整合 ERP / MES / WMS 核心业务数据</p>
        </div>
      </div>

      <div className="flex items-center space-x-8">
        <div className="flex items-center space-x-4">
          <div className="flex items-center px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></span>
            <span className="text-xs font-semibold text-green-400">系统在线</span>
          </div>
          <div className="text-right">
            <div className="text-xl font-digital text-slate-200 tracking-wider">
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest">
              {time.toLocaleDateString([], { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
