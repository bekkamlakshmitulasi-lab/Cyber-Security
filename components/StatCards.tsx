
import React from 'react';
import { Stats } from '../types';

interface StatCardsProps {
  stats: Stats;
}

const StatCards: React.FC<StatCardsProps> = ({ stats }) => {
  const cards = [
    { label: 'Total Events', value: stats.totalEvents, icon: 'fa-database', color: 'blue' },
    { label: 'Anomalies', value: stats.anomaliesDetected, icon: 'fa-bolt', color: 'amber' },
    { label: 'Critical Threats', value: stats.criticalAlerts, icon: 'fa-radiation', color: 'rose' },
    { label: 'Risk Avg.', value: `${stats.averageRisk.toFixed(1)}%`, icon: 'fa-chart-pie', color: 'indigo' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, idx) => (
        <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-colors">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">{card.label}</p>
              <h3 className="text-2xl font-bold text-white">{card.value}</h3>
            </div>
            <div className={`p-2 rounded-lg bg-${card.color}-500/10 border border-${card.color}-500/20`}>
              <i className={`fas ${card.icon} text-${card.color}-500`}></i>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatCards;
