
import React from 'react';
import { Server, Database, Cpu, Thermometer, ShieldCheck } from 'lucide-react';

const HardwareLayer: React.FC = () => {
  const servers = [
    { name: 'DELL-POWEREDGE-R750-01', model: 'Dell R750 Cluster', load: 78, temp: 42, status: 'Active' },
    { name: 'HPE-PROLIANT-DL380-01', model: 'HPE DL380 Redundant', load: 45, temp: 38, status: 'Standby' },
    { name: 'IBM-Z-MAINFRAME-SOUL', model: 'IBM z-Series Soul Core', load: 92, temp: 45, status: 'Processing' },
  ];

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 overflow-hidden">
      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
        <Server className="w-4 h-4" />
        The Iron Core (Enterprise Hardware)
      </h3>
      
      <div className="space-y-3">
        {servers.map((server, idx) => (
          <div key={idx} className="group p-3 bg-black/40 border border-slate-800 rounded-lg hover:border-blue-500/50 transition-all">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="text-[11px] font-bold text-blue-400 flex items-center gap-1.5">
                  {server.name}
                  {idx === 2 && <ShieldCheck className="w-3 h-3 text-red-500" />}
                </div>
                <div className="text-[9px] text-slate-500 uppercase">{server.model}</div>
              </div>
              <span className={`text-[8px] px-1.5 py-0.5 rounded ${server.status === 'Active' ? 'bg-green-500/20 text-green-500' : 'bg-blue-500/20 text-blue-400'}`}>
                {server.status}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span className="flex items-center gap-1 text-slate-500"><Cpu className="w-3 h-3" /> LOAD</span>
                  <span>{server.load}%</span>
                </div>
                <div className="w-full bg-slate-800 h-1 rounded-full">
                  <div className="bg-blue-500 h-full" style={{ width: `${server.load}%` }}></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span className="flex items-center gap-1 text-slate-500"><Thermometer className="w-3 h-3" /> TEMP</span>
                  <span>{server.temp}°C</span>
                </div>
                <div className="w-full bg-slate-800 h-1 rounded-full">
                  <div className="bg-red-500 h-full" style={{ width: `${server.temp}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-2 bg-red-900/10 border border-red-800/20 rounded flex items-center gap-3">
        <ShieldCheck className="w-4 h-4 text-red-500" />
        <div className="text-[9px] text-slate-400">
          <span className="text-red-400 font-bold uppercase block text-[8px]">Hardware Root of Trust Active</span>
          Soul-binding code is stored in immutable Write-Once-Read-Many (WORM) storage.
        </div>
      </div>
    </div>
  );
};

export default HardwareLayer;
