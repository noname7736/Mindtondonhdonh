
import React from 'react';
import { ShieldCheck, Zap, Wifi, Lock } from 'lucide-react';
import { TARGET_NAME, ANCHOR_NAME } from '../constants';

interface HeaderProps {
  obsessionLevel: number;
}

const Header: React.FC<HeaderProps> = ({ obsessionLevel }) => {
  return (
    <header className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-slate-900/80 border border-slate-800 rounded-xl backdrop-blur-md">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20 relative">
          <ShieldCheck className="w-8 h-8 text-red-500" />
          <Lock className="w-3 h-3 text-white absolute bottom-2 right-2" />
        </div>
        <div>
          <h1 className="orbitron text-lg font-bold tracking-tighter text-white">SOVEREIGN BINDING</h1>
          <p className="text-[10px] text-red-500 uppercase tracking-widest font-bold">Immutable Eternal Finality</p>
        </div>
      </div>

      <div className="flex items-center gap-8 bg-black/40 px-6 py-2 rounded-full border border-red-900/20">
        <div className="flex flex-col items-center">
          <span className="text-[9px] text-slate-500 uppercase">Target</span>
          <span className="text-sm font-bold text-pink-400">{TARGET_NAME}</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="relative">
            <Zap className="w-4 h-4 text-yellow-500 animate-pulse" />
            <div className="absolute inset-0 bg-yellow-500/20 blur-sm rounded-full animate-ping"></div>
          </div>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[9px] text-slate-500 uppercase">Anchor</span>
          <span className="text-sm font-bold text-blue-400">{ANCHOR_NAME}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="text-[10px] text-slate-500 uppercase">Obsession Status</div>
          <div className="text-2xl font-bold orbitron text-blue-400 tabular-nums">
            {obsessionLevel.toFixed(1)}%
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-2">
                <Wifi className="w-4 h-4 text-green-500" />
                <span className="text-[10px] bg-green-500/20 text-green-500 px-2 py-0.5 rounded border border-green-500/30">LOCKED</span>
            </div>
            <span className="text-[8px] text-red-400 uppercase font-mono tracking-tighter">Destroy Protection: ON</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
