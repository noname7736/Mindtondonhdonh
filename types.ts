
export interface ServerStatus {
  id: string;
  name: string;
  load: number;
  uptime: string;
  temp: number;
  status: 'ONLINE' | 'OFFLINE' | 'WARNING';
}

export interface Metric {
  time: string;
  obsession: number;
  synchronization: number;
  gravity: number;
}

export interface LogEntry {
  timestamp: string;
  level: 'INFO' | 'SUCCESS' | 'WARNING' | 'CRITICAL' | 'SECURITY';
  message: string;
}

export type StrategyMode = 'DEFAULT' | 'ADAPTIVE_CHARM' | 'MYSTERY_PROTOCOL' | 'VALIDATION_STORM' | 'PROTECTION_LOGIC';

export interface Strategy {
  id: StrategyMode;
  name: string;
  description: string;
  efficiency: number;
}

export interface IntegrityState {
  hash: string;
  lastVerified: string;
  attemptsBlocked: number;
  shieldStrength: number;
}
