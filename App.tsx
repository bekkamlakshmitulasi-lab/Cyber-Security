
import React, { useState, useEffect, useCallback } from 'react';
import { NetworkLog, Alert, Stats, LogAction } from './types';
import { generateLog, getAggregatedStats } from './services/threatEngine';
import { MITRE_ATTACK_MAPPINGS } from './constants';
import Sidebar from './components/Sidebar';
import StatCards from './components/StatCards';
import LogViewer from './components/LogViewer';
import AlertsView from './components/AlertsView';
import ProactiveHunt from './components/ProactiveHunt';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [logs, setLogs] = useState<NetworkLog[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [stats, setStats] = useState<Stats>({ totalEvents: 0, anomaliesDetected: 0, criticalAlerts: 0, averageRisk: 0 });

  // Initialize with some data
  useEffect(() => {
    const initialLogs = Array.from({ length: 15 }, () => generateLog());
    setLogs(initialLogs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update stats whenever logs change
  useEffect(() => {
    const newStats = getAggregatedStats(logs);
    setStats(newStats);

    // Create alerts for high-risk anomalies that don't already have one
    const newAnomalies = logs.filter(l => l.isAnomaly && !alerts.some(a => a.logId === l.id));
    if (newAnomalies.length > 0) {
      const newAlerts: Alert[] = newAnomalies.map(anomaly => {
        const mappings = MITRE_ATTACK_MAPPINGS[anomaly.action];
        return {
          id: `alert-${Date.now()}-${anomaly.id.slice(0, 4)}`,
          logId: anomaly.id,
          timestamp: new Date().toISOString(),
          severity: anomaly.riskScore > 85 ? 'critical' : anomaly.riskScore > 65 ? 'high' : 'medium',
          riskScore: anomaly.riskScore,
          mitreMapping: mappings[Math.floor(Math.random() * mappings.length)],
          status: 'new'
        };
      });
      setAlerts(prev => [...newAlerts, ...prev].slice(0, 50));
    }
  }, [logs, alerts]);

  // Simulate incoming logs
  useEffect(() => {
    const interval = setInterval(() => {
      setLogs(prev => [generateLog(), ...prev].slice(0, 100));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            <StatCards stats={stats} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-slate-200 font-bold mb-6 flex items-center gap-2">
                  <i className="fas fa-chart-line text-blue-500"></i>
                  Real-time Risk Trend
                </h3>
                <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[...logs].reverse()}>
                      <defs>
                        <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis hide dataKey="timestamp" />
                      <YAxis hide domain={[0, 100]} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                        itemStyle={{ color: '#f8fafc' }}
                      />
                      <Area type="monotone" dataKey="riskScore" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRisk)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
              
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-slate-200 font-bold mb-6 flex items-center gap-2">
                  <i className="fas fa-microchip text-rose-500"></i>
                  Engine Status: Active Detection
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Isolation Forest Baseline', status: 'Optimal', health: 98 },
                    { label: 'Log Stream Parsers', status: 'Connected', health: 100 },
                    { label: 'Gemini Explainability Hub', status: 'Online', health: 100 },
                    { label: 'Zero-Trust Policy Core', status: 'Enforcing', health: 94 },
                  ].map((sys, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-800/40 rounded-xl border border-slate-700/50">
                      <div>
                        <p className="text-sm font-bold text-slate-300">{sys.label}</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{sys.status}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-mono text-emerald-500">{sys.health}%</span>
                        <div className="w-20 h-1 bg-slate-700 rounded-full mt-1">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${sys.health}%` }}></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <LogViewer logs={logs.slice(0, 10)} />
          </div>
        );
      case 'alerts':
        return <AlertsView alerts={alerts} logs={logs} />;
      case 'hunting':
        return <ProactiveHunt logs={logs} />;
      case 'logs':
        return <LogViewer logs={logs} />;
      case 'mitre':
        return (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 animate-in slide-in-from-right-4 duration-500">
             <div className="mb-8 border-b border-slate-800 pb-6">
                <h2 className="text-2xl font-bold text-white mb-2">MITRE ATT&CK Mapping Engine</h2>
                <p className="text-slate-400">Rule-based translation of anomalous technical metadata into tactical defense framework.</p>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(MITRE_ATTACK_MAPPINGS).map(([action, mappings]) => (
                  <div key={action} className="p-6 bg-slate-950/50 border border-slate-800 rounded-2xl">
                    <h3 className="text-sm font-black text-blue-400 uppercase tracking-tighter mb-4 pb-2 border-b border-slate-800">
                      {action.replace('_', ' ')}
                    </h3>
                    <div className="space-y-4">
                      {mappings.map(m => (
                        <div key={m.id}>
                          <p className="text-xs font-mono text-slate-500 mb-1">{m.id} - {m.tactic}</p>
                          <p className="text-sm font-bold text-slate-200 mb-1">{m.technique}</p>
                          <p className="text-xs text-slate-500 leading-relaxed italic">{m.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
             </div>
          </div>
        );
      default:
        return <div>Tab under development</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-200">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 border-b border-slate-900 bg-slate-950 flex items-center justify-between px-8 sticky top-0 z-10 backdrop-blur-md bg-opacity-80">
          <div className="flex items-center gap-3">
            <div className="px-3 py-1 bg-blue-600/10 border border-blue-500/20 rounded-md text-[10px] font-black text-blue-400 tracking-widest uppercase">
              Secure Environment
            </div>
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
            <span className="text-xs font-mono text-slate-500 tracking-widest">NODE-MASTER-PROX-01</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-1.5 bg-slate-900 border border-slate-800 rounded-full text-xs font-medium text-slate-400">
              <i className="fas fa-clock text-slate-600"></i>
              System Time: {new Date().toLocaleTimeString()}
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
              <i className="fas fa-user text-slate-400 text-xs"></i>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-white tracking-tight">
                {activeTab === 'dashboard' ? 'Command Center' : 
                 activeTab === 'alerts' ? 'Threat Alerts' : 
                 activeTab === 'hunting' ? 'Proactive Hunting' : 
                 activeTab === 'logs' ? 'Network Logs' : 'MITRE Mapping'}
              </h1>
              <p className="text-slate-500 text-sm mt-1">Real-time situational awareness for the global defense network.</p>
            </div>
            
            <div className="flex items-center gap-2">
               <button 
                onClick={() => setLogs(prev => [generateLog(true), ...prev])}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold py-2 px-4 rounded-lg border border-slate-700 transition-all flex items-center gap-2"
               >
                 <i className="fas fa-plus text-xs"></i>
                 Simulate Attack
               </button>
               <button className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2 px-4 rounded-lg shadow-lg shadow-blue-900/20 transition-all flex items-center gap-2">
                 <i className="fas fa-download text-xs"></i>
                 Export Intel
               </button>
            </div>
          </div>

          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
