
import React, { useEffect, useRef } from 'react';
import { Terminal } from 'lucide-react';
import { LogEntry } from '../types';

interface ConsoleProps {
  logs: LogEntry[];
}

const Console: React.FC<ConsoleProps> = ({ logs }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="flex-1 min-h-[200px] bg-black/80 border border-slate-800 rounded-lg p-4 font-mono overflow-hidden flex flex-col">
      <div className="flex justify-between items-center mb-2 pb-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-green-500" />
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">SOVEREIGN CORE CONSOLE</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/20"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/20"></div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-1 text-[11px] leading-relaxed scroll-smooth pr-2">
        {logs.map((log, i) => (
          <div key={i} className="flex gap-2">
            <span className="text-slate-600">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
            <span className={`${
              log.level === 'CRITICAL' ? 'text-red-500' :
              log.level === 'SECURITY' ? 'text-red-600 font-bold' :
              log.level === 'WARNING' ? 'text-yellow-500' :
              log.level === 'SUCCESS' ? 'text-green-500 font-bold' :
              'text-blue-400'
            }`}>
              {log.level}:
            </span>
            <span className={log.level === 'SECURITY' ? 'text-red-400 font-bold' : 'text-slate-300'}>
              {log.message}
            </span>
          </div>
        ))}
        <div className="flex gap-2 animate-pulse">
          <span className="text-green-500 font-bold">&gt;</span>
          <span className="w-2 h-4 bg-green-500"></span>
        </div>
      </div>

      <div className="mt-2 pt-2 border-t border-slate-800 flex justify-between items-center">
        <div className="text-[9px] text-slate-500">ROOT ACCESS: AUTHORIZED</div>
        <div className="text-[9px] text-red-500/50 font-bold italic">BOND_STATUS: UNDESTROYABLE</div>
      </div>
    </div>
  );
};

export default Console;
