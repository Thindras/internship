import { AuthenticationEvent } from '../dto/authentication-event.dto';
import { NetworkTrafficEvent } from '../dto/network-traffic-event.dto';
import { FileEvent } from '../dto/file-event.dto';
import { ProcessEvent } from '../dto/process-event.dto';

const users = ['alice', 'bob', 'charlie', 'dave'];
const severities = ['low', 'medium', 'high', 'critical'];
const statuses = ['success', 'failure'];
const protocols = ['TCP', 'UDP', 'ICMP'];
const commonIps = ['10.0.0.1', '192.168.1.10', '172.16.0.5'];

function randomIp(): string {
  return Array(4)
    .fill(0)
    .map(() => Math.floor(Math.random() * 256))
    .join('.');
}

function weightedRandomIp(): string {
  const roll = Math.random();
  if (roll < 0.4) return commonIps[0];
  if (roll < 0.7) return commonIps[1];
  if (roll < 0.9) return commonIps[2];
  return randomIp();
}

function randomPort(): number {
  return Math.floor(Math.random() * 65535);
}

function randomDate(): string {
  return new Date(Date.now() - Math.floor(Math.random() * 1_000_000_000)).toISOString();
}

// Authentication Event
export function generateRandomAuthenticationEvent(): AuthenticationEvent {
  return {
    time: randomDate(),
    class_uid: 'authentication',
    activity_id: Math.random().toString(36).substring(2, 10),
    src_ip: weightedRandomIp(),
    user: users[Math.floor(Math.random() * users.length)],
    severity: severities[Math.floor(Math.random() * severities.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
  };
}

export function generateNAuthenticationEvents(n: number): AuthenticationEvent[] {
  return Array.from({ length: n }, generateRandomAuthenticationEvent);
}

// Network Traffic Event
export function generateRandomNetworkTrafficEvent(): NetworkTrafficEvent {
  return {
    time: randomDate(),
    class_uid: 'network_traffic',
    activity_id: Math.random().toString(36).substring(2, 10),
    src_ip: weightedRandomIp(),
    dst_ip: randomIp(),
    protocol: protocols[Math.floor(Math.random() * protocols.length)],
    src_port: randomPort(),
    dst_port: randomPort(),
    severity: severities[Math.floor(Math.random() * severities.length)],
  };
}

export function generateNNetworkTrafficEvents(n: number): NetworkTrafficEvent[] {
  return Array.from({ length: n }, generateRandomNetworkTrafficEvent);
}

// File Event
export function generateRandomFileEvent(): FileEvent {
  const actions = ['create', 'read', 'write', 'delete'];
  const paths = ['/etc/passwd', '/home/alice/file.txt', '/tmp/test.tmp'];

  return {
    time: randomDate(),
    class_uid: 'file_activity',
    activity_id: Math.random().toString(36).substring(2, 10),
    file_path: paths[Math.floor(Math.random() * paths.length)],
    action: actions[Math.floor(Math.random() * actions.length)],
    user: users[Math.floor(Math.random() * users.length)],
    severity: severities[Math.floor(Math.random() * severities.length)],
  };
}

export function generateNFileEvents(n: number): FileEvent[] {
  return Array.from({ length: n }, generateRandomFileEvent);
}

// Process Event
export function generateRandomProcessEvent(): ProcessEvent {
  const processes = ['chrome.exe', 'nginx', 'explorer.exe', 'powershell'];

  return {
    time: randomDate(),
    class_uid: 'process_activity',
    activity_id: Math.random().toString(36).substring(2, 10),
    process_name: processes[Math.floor(Math.random() * processes.length)],
    pid: Math.floor(Math.random() * 10000),
    user: users[Math.floor(Math.random() * users.length)],
    severity: severities[Math.floor(Math.random() * severities.length)],
  };
}

export function generateNProcessEvents(n: number): ProcessEvent[] {
  return Array.from({ length: n }, generateRandomProcessEvent);
}
