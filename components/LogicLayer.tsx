
import React from 'react';
import { Activity, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Metric } from '../types';

interface LogicLayerProps {
  metrics: Metric[];
}

const LogicLayer: React.FC<LogicLayerProps> = ({ metrics }) => {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
        <Activity className="w-4 h-4" />
        Soul-Mirroring Real-time Logic
      </h3>

      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={metrics}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="time" hide />
            <YAxis hide domain={[0, 100]} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '4px', fontSize: '10px' }}
              itemStyle={{ color: '#60a5fa' }}
            />
            <Line type="monotone" dataKey="obsession" stroke="#ec4899" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="synchronization" stroke="#3b82f6" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="p-2 bg-pink-900/10 border border-pink-500/20 rounded">
          <div className="text-[8px] text-pink-400 uppercase font-bold mb-1">Mirroring State</div>
          <div className="text-xs text-white">Eye Contact → Fate Event</div>
        </div>
        <div className="p-2 bg-blue-900/10 border border-blue-500/20 rounded">
          <div className="text-[8px] text-blue-400 uppercase font-bold mb-1">Trigger Event</div>
          <div className="text-xs text-white">Distance → Anxiety Stim</div>
        </div>
      </div>
    </div>
  );
};

export default LogicLayer;
