
import React from 'react';
import { ShieldAlert, Lock, Fingerprint, ShieldCheck } from 'lucide-react';
import { IntegrityState } from '../types';

interface Props {
  state: IntegrityState;
}

const IntegrityShield: React.FC<Props> = ({ state }) => {
  return (
    <div className="bg-slate-900/50 border border-red-900/30 rounded-lg p-4 flex flex-col h-full relative overflow-hidden group">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <Lock className="w-24 h-24" />
      </div>

      <h3 className="text-xs font-bold text-red-500 uppercase tracking-widest mb-4 flex items-center gap-2">
        <ShieldAlert className="w-4 h-4" />
        Anti-Intervention Shield
      </h3>

      <div className="flex-1 space-y-4">
        <div className="flex items-center justify-between bg-red-950/20 border border-red-900/40 p-3 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-500/10 rounded border border-red-500/20">
              <ShieldCheck className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <div className="text-[10px] text-slate-500 uppercase">Lock Status</div>
              <div className="text-sm font-bold text-red-400 orbitron">ABSOLUTE FINALITY</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-slate-500 uppercase">Integrity</div>
            <div className="text-xs font-bold text-white">100.0%</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-2 bg-black/40 border border-slate-800 rounded">
            <div className="text-[8px] text-slate-500 uppercase mb-1">Blocked Attempts</div>
            <div className="text-xl font-bold text-orange-500 tabular-nums">{state.attemptsBlocked}</div>
          </div>
          <div className="p-2 bg-black/40 border border-slate-800 rounded">
            <div className="text-[8px] text-slate-500 uppercase mb-1">Shield Strength</div>
            <div className="text-xl font-bold text-red-500 tabular-nums">{state.shieldStrength.toFixed(1)}%</div>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between items-center px-1">
            <span className="text-[9px] text-slate-500 uppercase flex items-center gap-1">
              <Fingerprint className="w-3 h-3" /> Root Hash
            </span>
            <span className="text-[9px] font-mono text-slate-400">{state.hash}</span>
          </div>
          <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
             <div className="bg-red-500 h-full animate-pulse" style={{ width: '100%' }}></div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-800/50">
        <div className="text-[9px] text-red-400/80 italic font-mono flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
          REAL-TIME DEFENSE: Blocking external emotional interference...
        </div>
      </div>
    </div>
  );
};

export default IntegrityShield;
