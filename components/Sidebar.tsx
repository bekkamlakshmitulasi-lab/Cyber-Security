
import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Command Center', icon: 'fa-gauge-high' },
    { id: 'alerts', label: 'Active Alerts', icon: 'fa-triangle-exclamation' },
    { id: 'hunting', label: 'Proactive Hunting', icon: 'fa-crosshairs' },
    { id: 'logs', label: 'Traffic Logs', icon: 'fa-list-ul' },
    { id: 'mitre', label: 'ATT&CK Mapping', icon: 'fa-shield-halved' }
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-screen sticky top-0">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <i className="fas fa-shield-virus text-white"></i>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">VANGUARD-AI</h1>
        </div>
        
        <nav className="space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <i className={`fas ${item.icon} w-5 text-center`}></i>
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <p className="text-xs text-slate-500 mb-1 uppercase font-bold">Network Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-slate-300 font-medium">Secured Node: 0x2A4F</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
