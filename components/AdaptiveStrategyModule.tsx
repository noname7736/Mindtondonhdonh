
import React, { useState, useEffect } from 'react';
import { BrainCircuit, RefreshCw, Target, TrendingUp, AlertTriangle } from 'lucide-react';
import { Strategy, StrategyMode } from '../types';

interface Props {
  currentStrategy: StrategyMode;
  sentiment: number;
  onStrategyChange: (strategy: StrategyMode) => void;
}

const STRATEGIES: Strategy[] = [
  { id: 'DEFAULT', name: 'Sovereign Blueprint', description: 'Standard binding protocol.', efficiency: 94 },
  { id: 'ADAPTIVE_CHARM', name: 'Mirroring Logic', description: 'Simulates target subconscious desires.', efficiency: 98 },
  { id: 'MYSTERY_PROTOCOL', name: 'Absence Trigger', description: 'Increases value through strategic isolation.', efficiency: 89 },
  { id: 'VALIDATION_STORM', name: 'Social Avalanche', description: 'Intense peer-group psychological proof.', efficiency: 96 },
  { id: 'PROTECTION_LOGIC', name: 'Safe Harbor', description: 'Creates absolute dependency on anchor.', efficiency: 92 },
];

const AdaptiveStrategyModule: React.FC<Props> = ({ currentStrategy, sentiment, onStrategyChange }) => {
  const [isPivoting, setIsPivoting] = useState(false);
  const activeStrategy = STRATEGIES.find(s => s.id === currentStrategy) || STRATEGIES[0];

  const handleManualPivot = () => {
    setIsPivoting(true);
    setTimeout(() => {
      const others = STRATEGIES.filter(s => s.id !== currentStrategy);
      const random = others[Math.floor(Math.random() * others.length)];
      onStrategyChange(random.id);
      setIsPivoting(false);
    }, 1500);
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 flex flex-col h-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
          <BrainCircuit className="w-4 h-4 text-cyan-400" />
          Adaptive Strategy Engine
        </h3>
        <div className={`text-[10px] px-2 py-0.5 rounded-full border ${sentiment < 75 ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'}`}>
          {sentiment < 75 ? 'Pivoting Required' : 'Optimal Path'}
        </div>
      </div>

      <div className="flex-1 space-y-4">
        <div className="p-3 bg-black/40 border border-slate-800 rounded-lg">
          <div className="flex justify-between items-start mb-2">
            <div>
              <div className="text-[10px] text-slate-500 uppercase">Active Strategy</div>
              <div className="text-sm font-bold text-cyan-400 orbitron">{activeStrategy.name}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-slate-500 uppercase">Confidence</div>
              <div className="text-sm font-bold text-white">{activeStrategy.efficiency}%</div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 leading-tight mb-3">
            {activeStrategy.description}
          </p>
          <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
            <div 
              className="bg-cyan-500 h-full transition-all duration-1000" 
              style={{ width: `${activeStrategy.efficiency}%` }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-2 bg-slate-800/30 border border-slate-700/50 rounded flex flex-col justify-center">
            <span className="text-[9px] text-slate-500 uppercase mb-1 flex items-center gap-1">
              <Target className="w-3 h-3" /> Sentiment
            </span>
            <span className={`text-lg font-bold orbitron ${sentiment < 75 ? 'text-red-400' : 'text-green-400'}`}>
              {sentiment.toFixed(1)}%
            </span>
          </div>
          <button 
            onClick={handleManualPivot}
            disabled={isPivoting}
            className="p-2 bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/30 rounded flex flex-col items-center justify-center transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 text-cyan-400 mb-1 ${isPivoting ? 'animate-spin' : ''}`} />
            <span className="text-[9px] text-cyan-300 font-bold uppercase tracking-wider">Trigger Pivot</span>
          </button>
        </div>

        <div className="space-y-2">
          <div className="text-[9px] text-slate-500 uppercase font-bold px-1">Available Vectors</div>
          {STRATEGIES.filter(s => s.id !== currentStrategy).slice(0, 2).map(s => (
            <div key={s.id} className="flex items-center justify-between text-[10px] p-1.5 border border-slate-800/50 rounded hover:bg-slate-800/20 cursor-help group">
              <span className="text-slate-400 group-hover:text-cyan-400 transition-colors">{s.name}</span>
              <span className="text-slate-600">Standby</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 p-2 bg-yellow-900/10 border border-yellow-800/20 rounded-md flex items-start gap-2">
        <AlertTriangle className="w-3 h-3 text-yellow-500 mt-0.5 shrink-0" />
        <p className="text-[8px] text-yellow-500/80 leading-tight">
          AI Monitoring: Emotional variance detected in {sentiment < 75 ? 'unfavorable' : 'stable'} ranges. System is ready for autonomous recalibration.
        </p>
      </div>
    </div>
  );
};

export default AdaptiveStrategyModule;
