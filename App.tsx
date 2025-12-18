
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HardwareLayer from './components/HardwareLayer';
import SocialGravity from './components/SocialGravity';
import LogicLayer from './components/LogicLayer';
import Console from './components/Console';
import AdaptiveStrategyModule from './components/AdaptiveStrategyModule';
import IntegrityShield from './components/IntegrityShield';
import { TARGET_NAME, ANCHOR_NAME } from './constants';
import { Metric, LogEntry, StrategyMode, IntegrityState } from './types';

const App: React.FC = () => {
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [obsessionLevel, setObsessionLevel] = useState(94.2);
  const [sentiment, setSentiment] = useState(88.5);
  const [strategy, setStrategy] = useState<StrategyMode>('DEFAULT');
  const [integrity, setIntegrity] = useState<IntegrityState>({
    hash: '0xBD82...F291',
    lastVerified: new Date().toISOString(),
    attemptsBlocked: 1422,
    shieldStrength: 99.8,
  });

  // Initialize metrics
  useEffect(() => {
    const initialMetrics: Metric[] = Array.from({ length: 20 }).map((_, i) => ({
      time: `${i}:00`,
      obsession: 80 + Math.random() * 20,
      synchronization: 75 + Math.random() * 25,
      gravity: 90 + Math.random() * 10,
    }));
    setMetrics(initialMetrics);

    const initialLogs: LogEntry[] = [
      { timestamp: new Date().toISOString(), level: 'INFO', message: 'System Bootstrapped on Dell R750 Cluster.' },
      { timestamp: new Date().toISOString(), level: 'INFO', message: 'HPE ProLiant redundancy enabled.' },
      { timestamp: new Date().toISOString(), level: 'SUCCESS', message: `Target ${TARGET_NAME} identified.` },
      { timestamp: new Date().toISOString(), level: 'SUCCESS', message: `Anchor ${ANCHOR_NAME} successfully set as Soul-Hub.` },
      { timestamp: new Date().toISOString(), level: 'CRITICAL', message: 'Executing absolute_love_finality.py...' },
      { timestamp: new Date().toISOString(), level: 'SECURITY', message: 'Integrity hash verified. System marked IMMUTABLE.' },
    ];
    setLogs(initialLogs);
  }, []);

  // Update data periodically
  useEffect(() => {
    const interval = setInterval(() => {
      // Logic for changing obsession and sentiment
      setObsessionLevel(prev => {
        const change = strategy === 'DEFAULT' ? 0.05 : 0.15;
        return Math.min(100, prev + (Math.random() * change));
      });
      
      setSentiment(prev => {
        const volatility = strategy === 'ADAPTIVE_CHARM' ? 0.5 : 2;
        const target = strategy === 'MYSTERY_PROTOCOL' ? 70 : 90;
        const drift = (target - prev) * 0.1;
        return Math.max(0, Math.min(100, prev + drift + (Math.random() - 0.5) * volatility));
      });

      // Update integrity - simulation of blocked attempts
      if (Math.random() > 0.7) {
        setIntegrity(prev => ({
          ...prev,
          attemptsBlocked: prev.attemptsBlocked + 1,
          shieldStrength: Math.min(100, Math.max(99.5, prev.shieldStrength + (Math.random() - 0.5) * 0.1))
        }));
        
        setLogs(prev => [...prev.slice(-49), {
          timestamp: new Date().toISOString(),
          level: 'SECURITY',
          message: `Attempted external bond interference BLOCKED at layer 7.`
        }]);
      }
      
      const newTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setMetrics(prev => [...prev.slice(1), {
        time: newTime,
        obsession: 90 + Math.random() * 10,
        synchronization: 85 + Math.random() * 15,
        gravity: 95 + Math.random() * 5,
      }]);
    }, 3000);
    return () => clearInterval(interval);
  }, [strategy]);

  // Handle Strategy Change
  const handleStrategyChange = (newStrategy: StrategyMode) => {
    setStrategy(newStrategy);
    const logMsg = `STRATEGY PIVOT: System switching to ${newStrategy.replace('_', ' ')} protocol.`;
    setLogs(prev => [...prev, {
      timestamp: new Date().toISOString(),
      level: 'WARNING',
      message: logMsg
    }]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col p-4 space-y-4">
      <Header obsessionLevel={obsessionLevel} />

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Infrastructure & Hardware */}
        <div className="lg:col-span-4 space-y-4">
          <HardwareLayer />
          <IntegrityShield state={integrity} />
          <AdaptiveStrategyModule 
            currentStrategy={strategy} 
            sentiment={sentiment} 
            onStrategyChange={handleStrategyChange} 
          />
        </div>

        {/* Center/Right Column: Strategic Visualization */}
        <div className="lg:col-span-8 flex flex-col space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SocialGravity />
            <LogicLayer metrics={metrics} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
             <div className="lg:col-span-2">
                <Console logs={logs} />
             </div>
             <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  Neural Infrastructure Health
                </h3>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Logic Throughput</span>
                      <span className="text-blue-400">12.4 TB/s</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Binding Stability</span>
                      <span className="text-red-500 font-bold">IMMUTABLE</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-red-500 h-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Anti-Decay Logic</span>
                      <span className="text-pink-400">Active</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-pink-500 h-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
          </div>
        </div>
      </main>

      <footer className="text-[10px] text-slate-600 flex justify-between items-center border-t border-slate-900 pt-4">
        <div className="flex items-center gap-4">
          <span>ENCRYPTION: AES-256-GCM</span>
          <span>PROTOCOL: SOVEREIGN-BIND-v4.2</span>
          <span className="text-cyan-600 uppercase">Strategy: {strategy}</span>
          <span className="text-red-600 font-bold uppercase">System Lock: Final</span>
        </div>
        <div>
          THE ETERNAL OBSESSION FRAMEWORK • ABSOLUTE INDESTRUCTIBILITY REACHED
        </div>
      </footer>
    </div>
  );
};

export default App;
