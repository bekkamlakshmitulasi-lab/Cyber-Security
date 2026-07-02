
export enum LogAction {
  LOGIN = 'LOGIN',
  NETWORK_TRAFFIC = 'NETWORK_TRAFFIC',
  PROCESS_EXECUTION = 'PROCESS_EXECUTION',
  FILE_ACCESS = 'FILE_ACCESS',
  ESCALATION = 'PRIVILEGE_ESCALATION'
}

export interface NetworkLog {
  id: string;
  timestamp: string;
  user: string;
  device: string;
  action: LogAction;
  location: string;
  resource: string;
  details: Record<string, any>;
  riskScore: number;
  isAnomaly: boolean;
}

export interface MitreMapping {
  id: string;
  tactic: string;
  technique: string;
  description: string;
}

export interface Alert {
  id: string;
  logId: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  riskScore: number;
  mitreMapping: MitreMapping;
  explanation?: string;
  status: 'new' | 'investigating' | 'resolved' | 'dismissed';
}

export interface Stats {
  totalEvents: number;
  anomaliesDetected: number;
  criticalAlerts: number;
  averageRisk: number;
}
