
import React from 'react';
import Header from './components/Header';
import KpiGrid from './components/KpiGrid';
import ChartPanel from './components/ChartPanel';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import { 
  ORDER_STATS, MACHINE_STATS, DBH_SUMMARY, RECENT_EXCEPTIONS, 
  LINE_DBH_DATA, DELIVERY_TREND, CPK_HISTORY 
} from './constants';

const App: React.FC = () => {
  const orderPieData = [
    { name: '已完成', value: ORDER_STATS.completed, color: '#22d3ee' },
    { name: '在制', value: ORDER_STATS.wip, color: '#6366f1' },
    { name: '延期', value: ORDER_STATS.delayed, color: '#f43f5e' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <Header />
      
      {/* KPI Section */}
      <KpiGrid />

      {/* Main Dashboard Body */}
      <div className="flex-1 grid grid-cols-12 gap-6 p-6 pt-0 overflow-hidden pb-16">
        
        {/* Left Column: Orders & Delivery */}
        <div className="col-span-3 flex flex-col space-y-6">
          <ChartPanel title="订单与交付态势" icon="fas fa-shopping-cart" subtitle="交付能力透视">
            <div className="h-48 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orderPieData}
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {orderPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }}
                    itemStyle={{ color: '#f8fafc' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute top-[48%] left-[50%] -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                <div className="text-2xl font-digital text-cyan-400">{ORDER_STATS.total}</div>
                <div className="text-[10px] text-slate-500 uppercase">总订单数</div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">计划与实际发货对比</span>
                <span className="text-cyan-400 font-digital">84% 准时率</span>
              </div>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={DELIVERY_TREND}>
                    <defs>
                      <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="time" hide />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }} />
                    <Area type="monotone" dataKey="actual" stroke="#22d3ee" fillOpacity={1} fill="url(#colorActual)" />
                    <Area type="monotone" dataKey="planned" stroke="#64748b" fill="none" strokeDasharray="5 5" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </ChartPanel>

          <ChartPanel title="工单执行概览" icon="fas fa-tasks" subtitle="制造执行力">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                <div className="text-[10px] text-slate-500 uppercase mb-1">工单总量</div>
                <div className="text-xl font-digital text-slate-100">842</div>
              </div>
              <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                <div className="text-[10px] text-slate-500 uppercase mb-1">平均执行周期</div>
                <div className="text-xl font-digital text-amber-400">14.2h</div>
              </div>
            </div>
            <div className="mt-4 space-y-4">
              <div>
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-slate-400 uppercase">准时完成率</span>
                  <span className="text-slate-200">91.8%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-cyan-500 h-full w-[91.8%]"></div>
                </div>
              </div>
              <div className="text-xs text-slate-400 italic">
                “工单延期通常由排产、物料或设备问题引起，需重点关注。”
              </div>
            </div>
          </ChartPanel>
        </div>

        {/* Middle Column: Equipment & DBH Efficiency */}
        <div className="col-span-6 flex flex-col space-y-6">
          <ChartPanel title="产线 DBH 效率实时监控" icon="fas fa-bolt" subtitle="真实产出效能">
            <div className="flex space-x-4 mb-6">
               <div className="flex-1 glass-panel border-cyan-500/20 bg-cyan-500/5 p-4 rounded-xl text-center">
                  <div className="text-slate-500 text-xs uppercase mb-1">实际 DBH</div>
                  <div className="text-4xl font-digital text-cyan-400 glow-cyan">{DBH_SUMMARY.actual}</div>
               </div>
               <div className="flex-1 glass-panel border-slate-800 p-4 rounded-xl text-center">
                  <div className="text-slate-500 text-xs uppercase mb-1">目标 DBH</div>
                  <div className="text-4xl font-digital text-slate-400">{DBH_SUMMARY.target}</div>
               </div>
               <div className="flex-1 glass-panel border-amber-500/20 bg-amber-500/5 p-4 rounded-xl text-center">
                  <div className="text-slate-500 text-xs uppercase mb-1">达成率</div>
                  <div className={`text-4xl font-digital ${DBH_SUMMARY.rate < 90 ? 'text-amber-400 glow-amber' : 'text-green-400'}`}>
                    {DBH_SUMMARY.rate}%
                  </div>
               </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={LINE_DBH_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }}
                  />
                  <Bar dataKey="actual" fill="#22d3ee" radius={[4, 4, 0, 0]} barSize={40} />
                  <Bar dataKey="target" fill="#334155" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-center">
              <p className="text-xs text-slate-500">
                <i className="fas fa-info-circle mr-1"></i> DBH 衡量设备真实产出，长期低于目标说明产能未被有效释放。
              </p>
            </div>
          </ChartPanel>

          <div className="grid grid-cols-2 gap-6">
            <ChartPanel title="设备运行态势" icon="fas fa-cogs" subtitle="产能稳定性核心">
              <div className="flex items-center justify-around h-32">
                <div className="text-center">
                  <div className="text-3xl font-digital text-green-400 animate-status">{MACHINE_STATS.running}</div>
                  <div className="text-[10px] text-slate-500 uppercase">运行中</div>
                </div>
                <div className="w-px h-12 bg-slate-800"></div>
                <div className="text-center">
                  <div className="text-3xl font-digital text-slate-400">{MACHINE_STATS.idle}</div>
                  <div className="text-[10px] text-slate-500 uppercase">待机中</div>
                </div>
                <div className="w-px h-12 bg-slate-800"></div>
                <div className="text-center">
                  <div className="text-3xl font-digital text-rose-500 glow-red">{MACHINE_STATS.faulty}</div>
                  <div className="text-[10px] text-slate-500 uppercase">故障停机</div>
                </div>
              </div>
              <div className="mt-2 space-y-3">
                <div className="flex justify-between items-center text-xs text-slate-400">
                   <span>今日累计故障次数排行</span>
                   <span className="text-rose-500 font-bold">TOP 3</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center bg-rose-500/5 p-2 rounded border border-rose-500/10">
                    <span className="text-xs text-slate-300">#M-102 轴承过热</span>
                    <span className="text-xs font-digital text-rose-400">4次</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-900/40 p-2 rounded border border-slate-800">
                    <span className="text-xs text-slate-300">#M-405 电控异常</span>
                    <span className="text-xs font-digital text-slate-400">2次</span>
                  </div>
                </div>
              </div>
            </ChartPanel>

            <ChartPanel title="质量稳定性监控" icon="fas fa-check-double" subtitle="过程能力 CPK">
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={CPK_HISTORY}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="date" hide />
                    <YAxis domain={[0.8, 2.0]} hide />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }} />
                    <Line 
                      type="step" 
                      dataKey="val" 
                      stroke="#10b981" 
                      strokeWidth={3} 
                      dot={{ fill: '#10b981', r: 4 }} 
                      activeDot={{ r: 6, fill: '#34d399' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 flex justify-between items-end">
                <div>
                  <div className="text-[10px] text-slate-500 uppercase">当前平均 CPK</div>
                  <div className="text-2xl font-digital text-green-400">1.62</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-500 uppercase">不达标工序</div>
                  <div className="text-2xl font-digital text-rose-500">2</div>
                </div>
              </div>
            </ChartPanel>
          </div>
        </div>

        {/* Right Column: Alerts & Risks */}
        <div className="col-span-3 flex flex-col space-y-6">
          <ChartPanel title="异常与风险提示" icon="fas fa-exclamation-triangle" subtitle="即时干预清单">
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {RECENT_EXCEPTIONS.map((ex) => (
                <div 
                  key={ex.id} 
                  className={`p-4 rounded-xl border-l-4 ${
                    ex.level === 'error' ? 'bg-rose-500/10 border-rose-500/50' : 'bg-amber-500/10 border-amber-500/50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      ex.level === 'error' ? 'bg-rose-500 text-white' : 'bg-amber-500 text-black'
                    }`}>
                      {ex.type}
                    </span>
                    <span className="text-[10px] text-slate-500 font-digital">{ex.time}</span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">{ex.content}</p>
                  <div className="mt-2 flex justify-end">
                    <button className="text-[10px] text-slate-400 hover:text-cyan-400 flex items-center group">
                      追踪责任 <i className="fas fa-chevron-right ml-1 transition-transform group-hover:translate-x-1"></i>
                    </button>
                  </div>
                </div>
              ))}
              <div className="text-center py-4 border-t border-slate-800/50">
                 <button className="text-[10px] text-slate-500 uppercase tracking-widest hover:text-cyan-400 transition-colors">
                   查看全部历史异常记录
                 </button>
              </div>
            </div>
          </ChartPanel>
          
          <div className="glass-panel p-5 rounded-xl border border-indigo-500/30 bg-indigo-500/5 mt-auto">
            <h4 className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em] mb-4">大屏使用原则</h4>
            <ul className="space-y-3">
              {[
                "数据每日自动更新",
                "所有指标口径统一",
                "只展示关键指标，不堆叠明细",
                "异常优先于正常展示"
              ].map((rule, idx) => (
                <li key={idx} className="flex items-start text-[11px] text-slate-400">
                  <span className="w-4 h-4 rounded-full bg-indigo-500/20 flex items-center justify-center text-[8px] mr-2 mt-0.5 border border-indigo-500/30">
                    {idx + 1}
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Sticky Statement */}
      <footer className="fixed bottom-0 left-0 right-0 py-3 px-10 bg-slate-900/90 backdrop-blur border-t border-slate-800 flex justify-between items-center z-50">
        <div className="flex items-center space-x-3 text-cyan-400/80">
          <i className="fas fa-quote-left text-sm opacity-50"></i>
          <p className="text-sm font-medium tracking-wide">
            这块大屏不是为了好看，而是为了每天提醒我们：<span className="text-green-400">工厂哪里在赚钱</span>，<span className="text-rose-400">哪里正在拖后腿</span>。
          </p>
        </div>
        <div className="flex items-center space-x-4 opacity-50">
          <span className="text-[10px] text-slate-500 tracking-tighter uppercase">Factory Cockpit OS v4.2.0</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
