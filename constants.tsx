
import React from 'react';
import { Server, Activity, Users, ShieldAlert, Cpu } from 'lucide-react';

export const TARGET_NAME = "นางสาว มินตรา เชื้อวังคำ";
export const ANCHOR_NAME = "นาย อนุชา บุญประดับ";

export const SYSTEM_MODULES = [
  { id: 'iron-core', name: 'Iron Core (Hardware)', icon: <Server className="w-5 h-5" />, color: 'text-blue-400' },
  { id: 'social-gravity', name: 'Social Gravity', icon: <Users className="w-5 h-5" />, color: 'text-purple-400' },
  { id: 'soul-logic', name: 'Soul Mirroring', icon: <Activity className="w-5 h-5" />, color: 'text-pink-400' },
  { id: 'master-control', name: 'Master Command', icon: <ShieldAlert className="w-5 h-5" />, color: 'text-red-400' },
];
