
import React from 'react';
import { NetworkLog } from '../types';

interface LogViewerProps {
  logs: NetworkLog[];
}

const LogViewer: React.FC<LogViewerProps> = ({ logs }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
        <h2 className="font-bold text-slate-200">Defense Traffic Logs</h2>
        <span className="text-xs text-slate-500 font-mono tracking-tighter">METADATA-ONLY MODE ENABLED</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-800/30 text-xs uppercase text-slate-400">
              <th className="px-6 py-3 font-semibold">Timestamp</th>
              <th className="px-6 py-3 font-semibold">User</th>
              <th className="px-6 py-3 font-semibold">Action</th>
              <th className="px-6 py-3 font-semibold">Device</th>
              <th className="px-6 py-3 font-semibold">Location</th>
              <th className="px-6 py-3 font-semibold text-right">Risk</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {logs.length === 0 ? (
              <tr><td colSpan={6} className="px-6 py-10 text-center text-slate-500">No logs captured yet.</td></tr>
            ) : (
              logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-800/20 transition-colors group">
                  <td className="px-6 py-4 text-xs font-mono text-slate-500">{new Date(log.timestamp).toLocaleTimeString()}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-300">{log.user}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide border ${
                      log.isAnomaly ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-slate-700/50 text-slate-400 border-slate-600'
                    }`}>
                      {log.action.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">{log.device}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{log.location}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`font-mono text-sm font-bold ${log.riskScore > 70 ? 'text-red-500' : log.riskScore > 40 ? 'text-amber-500' : 'text-slate-500'}`}>
                      {log.riskScore}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LogViewer;
