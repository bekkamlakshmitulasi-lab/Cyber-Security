import { NetworkLog, LogAction, Stats } from '../types';
import { NORMAL_USERS, DEVICES, LOCATIONS, RESOURCES } from '../constants';
import { v4 as uuidv4 } from 'uuid';

/**
 * Vanguard Threat Engine
 * Mimics behavior-based anomaly detection using a multi-factor risk scoring system.
 * Zero-Trust Principle: Every event is evaluated against a "Normal Profile".
 */

const NORMAL_BEHAVIOR_PROFILE = {
  workingHours: [8, 18], // 8 AM to 6 PM
  standardLocations: ['HQ-London', 'DataCenter-East'],
  highRiskActions: [LogAction.ESCALATION, LogAction.FILE_ACCESS]
};

export const generateLog = (forcedAnomaly: boolean = false): NetworkLog => {
  const isAnomaly = forcedAnomaly || Math.random() < 0.08;
  
  // Fix: Changed 'action' from 'const' to 'let' to allow reassignment in anomaly injection logic.
  let action = Object.values(LogAction)[Math.floor(Math.random() * Object.values(LogAction).length)] as LogAction;
  const timestamp = new Date().toISOString();
  
  // Base details
  let user = NORMAL_USERS[Math.floor(Math.random() * NORMAL_USERS.length)];
  let location = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
  let resource = RESOURCES[Math.floor(Math.random() * RESOURCES.length)];
  let device = DEVICES[Math.floor(Math.random() * DEVICES.length)];
  let extraDetails: any = {};

  if (isAnomaly) {
    // Inject anomalous behavior
    const anomalyType = Math.floor(Math.random() * 4);
    switch (anomalyType) {
      case 0: // Odd hour
        const oddHour = new Date();
        oddHour.setHours(Math.floor(Math.random() * 5)); // 0-4 AM
        // We override timestamp for the simulation logic but usually it's current
        location = 'Unknown-IP-Outside-Geofence';
        break;
      case 1: // Rare Resource
        resource = '/root/.ssh/authorized_keys';
        user = 'j.doe'; 
        break;
      case 2: // High Volume / Rapid Execution
        extraDetails = { byteCount: 5000000, protocol: 'RDP' };
        action = LogAction.NETWORK_TRAFFIC;
        break;
      case 3: // Privilege Escalation
        action = LogAction.ESCALATION;
        extraDetails = { command: 'sudo su -', status: 'success' };
        break;
    }
  }

  const riskScore = calculateRiskScore({ action, user, location, resource, timestamp, details: extraDetails });

  return {
    id: uuidv4(),
    timestamp,
    user,
    device,
    action,
    location,
    resource,
    details: extraDetails,
    riskScore,
    isAnomaly: riskScore > 65
  };
};

const calculateRiskScore = (log: Partial<NetworkLog>): number => {
  let score = 10; // Baseline noise

  // Factor 1: Action Severity
  if (log.action === LogAction.ESCALATION) score += 40;
  if (log.action === LogAction.FILE_ACCESS && log.resource?.includes('passwd')) score += 30;

  // Factor 2: Geofencing
  if (log.location && !NORMAL_BEHAVIOR_PROFILE.standardLocations.includes(log.location)) score += 25;

  // Factor 3: Temporal Anomaly
  const hour = new Date(log.timestamp!).getHours();
  if (hour < NORMAL_BEHAVIOR_PROFILE.workingHours[0] || hour > NORMAL_BEHAVIOR_PROFILE.workingHours[1]) {
    score += 20;
  }

  // Factor 4: User/Resource Specifics
  if (log.user === 'admin_alpha' && log.location === 'Remote-VPN-01') score += 15;
  
  return Math.min(score, 100);
};

export const getAggregatedStats = (logs: NetworkLog[]): Stats => {
  const anomalies = logs.filter(l => l.isAnomaly);
  return {
    totalEvents: logs.length,
    anomaliesDetected: anomalies.length,
    criticalAlerts: anomalies.filter(a => a.riskScore > 85).length,
    averageRisk: logs.length ? logs.reduce((acc, l) => acc + l.riskScore, 0) / logs.length : 0
  };
};