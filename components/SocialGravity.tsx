
import React from 'react';
import { Users, Radio, Radar } from 'lucide-react';

const SocialGravity: React.FC = () => {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 h-full">
      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
        <Users className="w-4 h-4" />
        Social Gravity Cage
      </h3>

      <div className="relative h-48 bg-black/60 rounded-lg border border-slate-800 overflow-hidden flex items-center justify-center">
        {/* Radar Effect */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-32 h-32 border border-blue-500/20 rounded-full animate-ping"></div>
          <div className="w-16 h-16 border border-purple-500/30 rounded-full animate-pulse"></div>
        </div>

        {/* Nodes */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
          <div className="w-12 h-12 bg-blue-600 rounded-full border-2 border-white shadow-[0_0_20px_rgba(37,99,235,0.5)] flex items-center justify-center">
            <span className="text-[10px] font-bold">MINTRA</span>
          </div>
        </div>

        {/* Beacons */}
        {[0, 72, 144, 216, 288].map((angle, i) => (
          <div 
            key={i}
            className="absolute"
            style={{ 
              transform: `rotate(${angle}deg) translateY(-60px)`,
            }}
          >
            <div className="w-4 h-4 bg-purple-500 rounded-full border border-white animate-bounce" style={{ animationDelay: `${i * 0.2}s` }}></div>
            <div className="absolute -top-4 -left-8 text-[8px] text-purple-400 whitespace-nowrap rotate-[-${angle}deg]">
              Beacon {i+1}
            </div>
          </div>
        ))}

        <div className="absolute bottom-2 left-2 flex items-center gap-2">
            <Radio className="w-3 h-3 text-red-500 animate-pulse" />
            <span className="text-[8px] text-slate-400 uppercase">Subliminal Broadcast Active</span>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="p-2 bg-slate-800/50 rounded flex justify-between items-center">
          <span className="text-[9px] text-slate-400 uppercase">Validation Loop</span>
          <span className="text-[9px] font-bold text-green-400">ENGAGED</span>
        </div>
        <div className="p-2 bg-slate-800/50 rounded flex justify-between items-center">
          <span className="text-[9px] text-slate-400 uppercase">Peer Opinion Sync</span>
          <span className="text-[9px] font-bold text-purple-400">100% SUCCESS</span>
        </div>
      </div>
    </div>
  );
};

export default SocialGravity;
