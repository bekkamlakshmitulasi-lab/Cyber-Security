
import { LogAction, MitreMapping } from './types';

export const MITRE_ATTACK_MAPPINGS: Record<LogAction, MitreMapping[]> = {
  [LogAction.LOGIN]: [
    { id: 'T1078', tactic: 'Initial Access', technique: 'Valid Accounts', description: 'Adversaries may obtain and abuse credentials of existing accounts.' },
    { id: 'T1110', tactic: 'Credential Access', technique: 'Brute Force', description: 'Adversaries may use brute force to guess passwords.' }
  ],
  [LogAction.NETWORK_TRAFFIC]: [
    { id: 'T1041', tactic: 'Exfiltration', technique: 'Exfiltration Over C2 Channel', description: 'Adversaries may steal data by transferring it over an existing C2 channel.' },
    { id: 'T1071', tactic: 'Command and Control', technique: 'Application Layer Protocol', description: 'Adversaries may communicate using common application layer protocols.' }
  ],
  [LogAction.PROCESS_EXECUTION]: [
    { id: 'T1059', tactic: 'Execution', technique: 'Command and Scripting Interpreter', description: 'Adversaries may abuse command and script interpreters to execute commands.' },
    { id: 'T1204', tactic: 'Execution', technique: 'User Execution', description: 'An adversary may rely on a user to execute malicious content.' }
  ],
  [LogAction.FILE_ACCESS]: [
    { id: 'T1083', tactic: 'Discovery', technique: 'File and Directory Discovery', description: 'Adversaries may enumerate files and directories to find sensitive data.' },
    { id: 'T1005', tactic: 'Collection', technique: 'Data from Local System', description: 'Adversaries may gather data from local file systems.' }
  ],
  [LogAction.ESCALATION]: [
    { id: 'T1068', tactic: 'Privilege Escalation', technique: 'Exploitation for Privilege Escalation', description: 'Adversaries may exploit software vulnerabilities to elevate privileges.' }
  ]
};

export const NORMAL_USERS = ['j.doe', 'a.smith', 'b.jones', 'system_svc', 'admin_alpha'];
export const DEVICES = ['WKSTN-001', 'SRV-DB-04', 'WKSTN-042', 'GW-EDGE-01', 'SRV-MAIL-02'];
export const LOCATIONS = ['HQ-London', 'Base-Cyrus', 'Remote-VPN-01', 'DataCenter-East'];
export const RESOURCES = ['/etc/passwd', 'customer_db.sql', 'cmd.exe', 'powershell.exe', 'index.html', 'config.yml'];
