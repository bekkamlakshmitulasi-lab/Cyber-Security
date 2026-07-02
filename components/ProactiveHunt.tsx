
import React, { useState } from 'react';
import { NetworkLog } from '../types';
import { conductProactiveHunt } from '../services/geminiService';

interface ProactiveHuntProps {
  logs: NetworkLog[];
}

const ProactiveHunt: React.FC<ProactiveHuntProps> = ({ logs }) => {
  const [isHunting, setIsHunting] = useState(false);
  const [huntResults, setHuntResults] = useState<string | null>(null);

  const triggerHunt = async () => {
    setIsHunting(true);
    const result = await conductProactiveHunt(logs);
    setHuntResults(result);
    setIsHunting(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/20 rounded-3xl p-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold text-white mb-4">Proactive Threat Hunting</h2>
          <p className="text-slate-400 mb-8 leading-relaxed">
            Standard detection finds anomalies based on deviation. <strong>Proactive Hunting</strong> uses Vanguard-AI to analyze 
            temporal sequences and hidden correlations that might represent advanced persistent threats (APTs) or 
            multi-stage lateral movement.
          </p>
          <button 
            onClick={triggerHunt}
            disabled={isHunting}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-bold transition-all shadow-xl ${
              isHunting 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-900/40 hover:scale-[1.02]'
            }`}
          >
            {isHunting ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Analyzing Defense Baseline...
              </>
            ) : (
              <>
                <i className="fas fa-crosshairs text-xl"></i>
                Initialize Tactical Hunt
              </>
            )}
          </button>
        </div>
      </div>

      {huntResults && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
             <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center">
                <i className="fas fa-file-contract text-indigo-400"></i>
             </div>
             <h3 className="text-lg font-bold text-slate-100 uppercase tracking-wider">Hunt Intelligence Report</h3>
          </div>
          <div className="prose prose-invert max-w-none">
            <div className="text-slate-300 leading-relaxed whitespace-pre-wrap font-mono text-sm bg-slate-950 p-6 rounded-xl border border-slate-800 shadow-inner">
               {huntResults}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProactiveHunt;
