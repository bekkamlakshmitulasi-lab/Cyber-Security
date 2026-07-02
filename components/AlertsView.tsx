
import React, { useState } from 'react';
import { Alert, NetworkLog } from '../types';
import { getExplainableAlert } from '../services/geminiService';

interface AlertsViewProps {
  alerts: Alert[];
  logs: NetworkLog[];
}

const AlertsView: React.FC<AlertsViewProps> = ({ alerts, logs }) => {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isExplaining, setIsExplaining] = useState(false);

  const handleInvestigate = async (alert: Alert) => {
    setSelectedAlert(alert);
    setExplanation(null);
    setIsExplaining(true);
    
    const sourceLog = logs.find(l => l.id === alert.logId);
    if (sourceLog) {
      const result = await getExplainableAlert(sourceLog, alert.mitreMapping);
      setExplanation(result);
    }
    setIsExplaining(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <i className="fas fa-bell text-rose-500"></i>
          Active Alerts Queue
        </h2>
        {alerts.length === 0 ? (
          <div className="bg-slate-900/50 border-2 border-dashed border-slate-800 rounded-2xl p-12 text-center">
            <p className="text-slate-500">No high-risk anomalies requiring immediate attention.</p>
          </div>
        ) : (
          alerts.map(alert => (
            <div 
              key={alert.id} 
              className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                selectedAlert?.id === alert.id ? 'bg-slate-800 border-blue-500/50 ring-1 ring-blue-500/20' : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
              onClick={() => handleInvestigate(alert)}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    alert.riskScore > 85 ? 'bg-rose-500/10 text-rose-500' : 'bg-amber-500/10 text-amber-500'
                  }`}>
                    <i className="fas fa-biohazard text-lg"></i>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-200">Suspicious {alert.mitreMapping.technique}</h3>
                    <p className="text-xs text-slate-500">{new Date(alert.timestamp).toLocaleString()}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-black uppercase px-2 py-1 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30`}>
                  Risk: {alert.riskScore}
                </span>
              </div>
              <div className="flex gap-4">
                 <div className="flex-1 bg-slate-950/50 rounded-lg p-3 border border-slate-800">
                    <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">MITRE Tactic</p>
                    <p className="text-sm text-slate-300 font-medium">{alert.mitreMapping.tactic}</p>
                 </div>
                 <div className="flex-1 bg-slate-950/50 rounded-lg p-3 border border-slate-800">
                    <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Technique ID</p>
                    <p className="text-sm font-mono text-blue-400">{alert.mitreMapping.id}</p>
                 </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="lg:col-span-1">
        <div className="sticky top-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden min-h-[400px]">
             <div className="p-4 bg-slate-800/50 border-b border-slate-800">
                <h3 className="font-bold text-sm text-slate-200 uppercase tracking-widest flex items-center gap-2">
                  <i className="fas fa-brain text-blue-400"></i>
                  AI Investigation
                </h3>
             </div>
             <div className="p-6">
                {!selectedAlert ? (
                  <div className="flex flex-col items-center justify-center text-center py-20">
                    <i className="fas fa-magnifying-glass-chart text-slate-700 text-4xl mb-4"></i>
                    <p className="text-slate-500 text-sm">Select an alert from the queue to start AI-driven forensic analysis.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs font-bold text-slate-500 uppercase mb-3 flex items-center gap-2">
                        <i className="fas fa-circle-info text-blue-500"></i>
                        Vanguard-AI Reasoning
                      </h4>
                      {isExplaining ? (
                        <div className="space-y-3">
                           <div className="h-4 bg-slate-800 rounded animate-pulse w-3/4"></div>
                           <div className="h-4 bg-slate-800 rounded animate-pulse w-full"></div>
                           <div className="h-4 bg-slate-800 rounded animate-pulse w-5/6"></div>
                        </div>
                      ) : (
                        <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-line bg-slate-950/50 p-4 rounded-xl border border-slate-800 shadow-inner">
                          {explanation || "Generating insights..."}
                        </div>
                      )}
                    </div>
                    
                    <div className="pt-4 border-t border-slate-800">
                      <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2">
                         <i className="fas fa-shield-check"></i>
                         Mark as Remediated
                      </button>
                    </div>
                  </div>
                )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertsView;
