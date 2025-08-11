/// <reference lib="webworker" />
import * as OCSF from '@models/ocsf';

function getRandomEnum<T extends object>(anEnum: T): T[keyof T] {
  const enumValues = Object.values(anEnum).filter(v => typeof v === 'number') as T[keyof T][];
  if (enumValues.length === 0) return 0 as T[keyof T];
  return enumValues[Math.floor(Math.random() * enumValues.length)];
}
function getRandomArrayElement<T>(arr: T[]): T {
  if (!arr || arr.length === 0) return null as T;
  return arr[Math.floor(Math.random() * arr.length)];
}
function generateRandomIp(): string { return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`; }
function generateRandomGuid(): string { return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = (Math.random() * 16) | 0; const v = c === 'x' ? r : (r & 0x3) | 0x8; return v.toString(16); }); }
function generateRandomHash(length: number): string { const c = 'abcdef0123456789'; return Array.from({ length }, () => c[Math.floor(Math.random() * c.length)]).join(''); }
function generateRandomTimestamp(): string { return new Date(Date.now() - Math.random() * 1000000000).toISOString(); }
function generateRandomBoolean(): boolean { return Math.random() > 0.5; }

function generateHash(): OCSF.Hash { return { md5: generateRandomHash(32), sha1: generateRandomHash(40), sha256: generateRandomHash(64) }; }
function generateUser(): OCSF.User { return { name: getRandomArrayElement(['Administrator', 'SYSTEM', 'Guest', 'onur.kaya', 'test.user']), uid: generateRandomGuid(), domain: getRandomArrayElement(['WORKGROUP', 'CORP', 'INTERNAL']), email_addr: `${getRandomArrayElement(['onur.kaya', 'test.user'])}@example.com` }; }
function generateProcess(): OCSF.Process { return { pid: Math.floor(Math.random() * 65535), name: getRandomArrayElement(['explorer.exe', 'svchost.exe', 'chrome.exe', 'powershell.exe', 'winword.exe']), uid: generateRandomGuid(), hash: generateHash(), command_line: `C:\\Windows\\System32\\${getRandomArrayElement(['powershell.exe', 'cmd.exe'])} -ExecutionPolicy Bypass -File script.ps1` }; }
function generateFile(): OCSF.File { return { file_name: getRandomArrayElement(['document.docx', 'report.pdf', 'data.csv', 'malware.exe', 'config.xml']), file_path: getRandomArrayElement(['C:\\Users\\Onur\\Documents\\', 'C:\\Temp\\', 'D:\\Work\\']), hash: generateHash(), owner: generateUser(), file_size: Math.floor(Math.random() * 1000000), extension: getRandomArrayElement(['.docx', '.pdf', '.exe', '.dll']) }; }
function generateDevice(): OCSF.Device { return { uid: generateRandomGuid(), ip_address: generateRandomIp(), name: `DESKTOP-${generateRandomHash(6)}`, os: { name: 'Windows 11', version: '22H2', build: '22621.1702' }, type: 'Desktop' }; }
function generateActor(): OCSF.Actor { return { user: generateUser(), process: generateProcess(), device: generateDevice() }; }
function generateResource(): OCSF.Resource { return { name: getRandomArrayElement(['CustomerDatabase', 'WebAppServer', 'S3-BackupBucket']), uid: generateRandomGuid(), type: getRandomArrayElement(['Database', 'Server', 'Storage']), path: 'mssql://server1.mycompany.com/prod/customers' }; }
function generateRemediation(): OCSF.Remediation { return { name: 'Patch Vulnerability', uid: generateRandomGuid(), description: `Apply security patch ${getRandomArrayElement(['KB5012345', 'KB5023456'])}`, status_id: getRandomEnum(OCSF.RemediationStatusId), steps: ['Download patch', 'Run installer', 'Reboot system'] }; }
function generateCompliance(): OCSF.Compliance { return { standard: getRandomArrayElement(['PCI DSS', 'GDPR', 'HIPAA', 'ISO 27001']), control: `${getRandomArrayElement(['AC-1', 'AU-5', 'SI-4'])}`, status: getRandomArrayElement(['Non-Compliant', 'Compliant', 'Partially Compliant']) }; }
function generateAnalytic(): OCSF.Analytic { return { name: 'Suspicious PowerShell Command', uid: generateRandomGuid(), type: 'TTP', version: '1.2' }; }
function generateAttack(): OCSF.Attack { return { technique_id: getRandomArrayElement(['T1059.001', 'T1548.002', 'T1078.001']), technique: getRandomArrayElement(['PowerShell', 'Bypass User Account Control', 'Valid Accounts']), tactic_id: getRandomArrayElement(['TA0002', 'TA0004', 'TA0007']), tactic: getRandomArrayElement(['Execution', 'Privilege Escalation', 'Discovery']) }; }
function generateKillChain(): OCSF.KillChain { const phase = getRandomEnum(OCSF.KillChainPhaseId); return { phase: OCSF.KillChainPhaseId[phase], phase_id: phase }; }
function generateMalware(): OCSF.Malware { return { name: getRandomArrayElement(['Emotet', 'WannaCry', 'Cobalt Strike']), family: getRandomArrayElement(['Trickbot', 'Ryuk', 'Beacon']), path: 'C:\\Temp\\malware.exe', hash: generateHash(), is_packed: generateRandomBoolean() }; }
function generateVulnerability(): OCSF.Vulnerability {
    const cve = getRandomArrayElement(['CVE-2021-44228', 'CVE-2022-22965', 'CVE-2023-34362']);
    return {
        cve_id: cve,
        severity: getRandomArrayElement(['High', 'Critical', 'Medium']),
        cvss_score: parseFloat((Math.random() * 10).toFixed(1)),
    };
}
function generateFindingInfo(className: string): OCSF.FindingInfo { return { finding_name: `${className} Detected on Host`, description: `A ${className.toLowerCase()} was detected on device ${generateDevice().name}.`, finding_type_id: 1 }; }
function generateRiskDetails(): OCSF.RiskDetails { return { score: Math.floor(Math.random() * 100), level: getRandomArrayElement(['Medium', 'High', 'Critical']), factors: ['Publicly accessible', 'Contains sensitive data', 'No MFA'], description: 'High risk due to unpatched vulnerability on a public-facing server.' }; }
function generateEvidence(): OCSF.Evidence { return { uid: generateRandomGuid(), type: getRandomArrayElement(['File', 'Process', 'Network']), content: 'Base64 encoded evidence data...', file: generateFile(), process: generateProcess() }; }
function generateAnomalyAnalysis(): OCSF.AnomalyAnalysis { return { baseline_info: 'User normally logs in from Turkey between 9 AM - 6 PM.', deviation_info: 'Login attempt from an unusual location at 3 AM.', score: 95, is_anomalous: true, threshold: 70 }; }
function generateMalwareScanInfo(): OCSF.MalwareScanInfo { return { scan_id: generateRandomGuid(), result: 'Infected', detections: ['Emotet', 'Trojan.Generic'], num_infected_files: 1, status_id: OCSF.ScanActivityId.COMPLETED }; }
function generateTicket(): OCSF.Ticket {
    const statusId = getRandomEnum(OCSF.FindingStatusId);
    return {
        ticket_id: `SEC-${Math.floor(1000 + Math.random() * 9000)}`,
        url: 'https://jira.example.com/browse/SEC-1234',
        status: OCSF.FindingStatusId[statusId],
        status_id: statusId,
        priority: getRandomArrayElement(['Low', 'Medium', 'High']),
        assignee: generateUser(),
        created_time: generateRandomTimestamp(),
        description: 'Suspicious user activity detected on production server.'
    };
}
function generateDataSecurity(): OCSF.DataSecurity {
    return {
        classification: 'Confidential',
        sensitive_data_type: ['Credit Card Number', 'PII'],
        data_location: 'Production Database',
        is_encrypted: false
    };
}
function generateScan(): OCSF.Scan {
    return {
        scan_id: generateRandomGuid(),
        name: 'Daily Malware Scan',
        status: 'Completed',
        duration: Math.floor(Math.random() * 3600),
        num_detections: Math.floor(Math.random() * 5)
    };
}
function generateApp(): OCSF.App {
    return {
        name: getRandomArrayElement(['Customer API', 'WebApp v2', 'Internal Auth Service']),
        uid: generateRandomGuid(),
        vendor: 'In-house'
    };
}
function generateImpact(): OCSF.Impact {
    const impactId = getRandomEnum(OCSF.ImpactId);
    return {
        name: OCSF.ImpactId[impactId],
        uid: impactId,
        description: `This finding has a ${OCSF.ImpactId[impactId].toLowerCase()} impact on the organization.`
    };
}
function generateConnectionInfo(): OCSF.ConnectionInfo {
    return {
        protocol_name: 'TCP',
        direction: 'inbound',
        src_ip: generateRandomIp(),
        dst_ip: generateRandomIp(),
        src_port: Math.floor(1024 + Math.random() * 64511),
        dst_port: 443
    };
}
function generateModule(): OCSF.Module { return { name: getRandomArrayElement(['ntdll.dll', 'kernel32.dll', 'user32.dll', 'custom.dll']), hash: generateHash() }; }
function generateJob(): OCSF.Job { return { uid: generateRandomGuid(), name: getRandomArrayElement(['Nightly Backup', 'Cleanup Task', 'Sync Service']), command: 'C:\\scripts\\backup.bat', user: generateUser() }; }
function generateScript(): OCSF.Script { return { name: 'malicious_script.ps1', hash: generateHash(), command_line: 'powershell.exe -enc <base64_encoded_script>', interpreter: 'powershell.exe' }; }
function generateKernel(): OCSF.Kernel { return { name: 'ntoskrnl.exe', version: '10.0.22621.1702' }; }
function generateDriver(): OCSF.Driver { return { name: getRandomArrayElement(['afd.sys', 'tcpip.sys', 'beep.sys']), hash: generateHash() }; }
function generateSession(): OCSF.Session { return { uid: generateRandomGuid(), start_time: generateRandomTimestamp(), logon_id: generateRandomHash(16), logon_type: 'Interactive', logon_type_id: 2 }; }
function generateUrl(): OCSF.Url {
    const scheme = 'https';
    const domain = getRandomArrayElement(['google.com', 'example.org', 'test-site.net']);
    const path = `/${generateRandomHash(8)}`;
    const full_url = `${scheme}://${domain}${path}`;
    
    return new OCSF.Url({
        scheme,
        domain,
        path,
        full_url
    });
}
function generateHttpRequest(): OCSF.HttpRequest { return { method: getRandomArrayElement(['GET', 'POST', 'PUT', 'DELETE']), url: generateUrl(), user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36' }; }
function generateHttpResponse(): OCSF.HttpResponse { return { status_code: getRandomArrayElement([200, 201, 404, 500]), status_message: 'OK' }; }
function generateDnsQuery(): OCSF.DnsQuery {
    return new OCSF.DnsQuery({
        hostname: `www.${generateRandomHash(10)}.com`,
        type: 'A',
        class: 'IN'
    });
}
function generateDnsAnswer(): OCSF.DnsAnswer { return { data: generateRandomIp(), ttl: 3600 }; }
function generateEmail(): OCSF.Email { return { from_address: 'sender@example.com', to_address: ['recipient@example.com'], subject: 'Important Notice' }; }
function generateGroup(): OCSF.Group { return { name: getRandomArrayElement(['Administrators', 'Users', 'Domain Admins']), uid: generateRandomGuid() }; }
function generatePolicy(): OCSF.Policy { return { name: 'Default Domain Policy', uid: generateRandomGuid() }; }
function generateApi(): OCSF.Api { return { name: 'Graph API', service_name: 'Microsoft Graph', operation: getRandomArrayElement(['Read', 'Write', 'Delete']) }; }
function generateService(): OCSF.Service { return { name: getRandomArrayElement(['wuauserv', 'BITS', 'Spooler']), display_name: 'Windows Update', status: 'Running' }; }
function generateKbArticle(): OCSF.KbArticle { return { id: `KB${Math.floor(5000000 + Math.random() * 100000)}`, title: 'Security Update for Windows' }; }
function generatePackage(): OCSF.Package { return { name: 'Google Chrome', version: '108.0.5359.125', vendor: 'Google LLC' }; }
function generateOsint(): OCSF.Osint { return { feed_name: 'ThreatFox', indicator_value: generateRandomIp() }; }
function generateCloud(): OCSF.Cloud { return { provider: 'AWS', region: 'us-east-1', account_uid: generateRandomHash(12) }; }
function generateContainer(): OCSF.Container { return { name: 'web-app-prod-1', uid: generateRandomGuid(), image_name: 'nginx:latest' }; }
function generateQueryInfo(): OCSF.QueryInfo { return { query: "SELECT * FROM users WHERE last_login < '2023-01-01'" }; }
function generateFolder(): OCSF.Folder { return { name: getRandomArrayElement(['Windows', 'Program Files', 'Users']), path: 'C:\\' }; }
function generateCountermeasure(): OCSF.Countermeasure { return { name: 'Block IP', type: 'Firewall Rule', uid: generateRandomGuid() }; }
function generateTls(): OCSF.Tls { return { version: 'TLS 1.3', cipher: 'TLS_AES_256_GCM_SHA384', issuer: 'CN=Let\'s Encrypt, O=Let\'s Encrypt, C=US' }; }
function generateNetworkActivity(): OCSF.NetworkActivity {
    const activity = new OCSF.NetworkActivity({ activity_id: getRandomEnum(OCSF.NetworkActivityId), connection_info: generateConnectionInfo() });
    (activity as any).dst_endpoint = { ip_address: generateRandomIp(), port: 443, name: 'server.example.com' };
    (activity as any).src_endpoint = { ip_address: generateRandomIp() };
    return activity;
}

function getCategoryForClass(classUid: OCSF.OcsfClassUid): { uid: OCSF.OcsfCategoryUid, name: string } {
    const uidStr = classUid.toString();
    if (uidStr.startsWith('1')) return { uid: OCSF.OcsfCategoryUid.SYSTEM_ACTIVITY, name: 'System Activity' };
    if (uidStr.startsWith('2')) return { uid: OCSF.OcsfCategoryUid.FINDINGS, name: 'Findings' };
    if (uidStr.startsWith('3')) return { uid: OCSF.OcsfCategoryUid.IAM, name: 'Identity & Access Management' };
    if (uidStr.startsWith('4')) return { uid: OCSF.OcsfCategoryUid.NETWORK_ACTIVITY, name: 'Network Activity' };
    if (uidStr.startsWith('5')) return { uid: OCSF.OcsfCategoryUid.DISCOVERY, name: 'Discovery' };
    if (uidStr.startsWith('6')) return { uid: OCSF.OcsfCategoryUid.APPLICATION_ACTIVITY, name: 'Application Activity' };
    if (uidStr.startsWith('7')) return { uid: OCSF.OcsfCategoryUid.REMEDIATION_ACTIVITY, name: 'Remediation' };
    if (uidStr.startsWith('8')) return { uid: OCSF.OcsfCategoryUid.UNMANNED_SYSTEMS, name: 'Unmanned Systems' };
    return { uid: OCSF.OcsfCategoryUid.UNKNOWN, name: 'Unknown' };
}

function createEventByClassUid(classUid: number): OCSF.OcsfEvent {
    let event: OCSF.OcsfEvent;

    const commonFindingProperties = {
        confidence: getRandomArrayElement(['Low', 'Medium', 'High']),
        confidence_id: getRandomEnum(OCSF.ConfidenceId),
        confidence_score: Math.floor(Math.random() * 101),
        status: getRandomArrayElement(['New', 'In Progress', 'Resolved']),
        status_id: getRandomEnum(OCSF.FindingStatusId),
        start_time: generateRandomTimestamp(),
        end_time: generateRandomTimestamp(),
        actor: generateActor(),
    };

    switch (classUid) {
        // System Activity [1]
        case OCSF.OcsfClassUid.FILE_SYSTEM_ACTIVITY: event = new OCSF.FileSystemActivity({ activity_id: getRandomEnum(OCSF.FileSystemActivityId), actor: generateActor(), file: generateFile() }); break;
        case OCSF.OcsfClassUid.KERNEL_EXTENSION_ACTIVITY: event = new OCSF.KernelExtensionActivity({ activity_id: getRandomEnum(OCSF.KernelExtensionActivityId), actor: generateActor(), driver: generateDriver() }); break;
        case OCSF.OcsfClassUid.KERNEL_ACTIVITY: event = new OCSF.KernelActivity({ activity_id: getRandomEnum(OCSF.KernelActivityId), kernel: generateKernel() }); break;
        case OCSF.OcsfClassUid.MEMORY_ACTIVITY: event = new OCSF.MemoryActivity({ activity_id: getRandomEnum(OCSF.MemoryActivityId), process: generateProcess(), base_address: `0x${generateRandomHash(12)}`, size: Math.floor(Math.random() * 4096) * 1024 }); break;
        case OCSF.OcsfClassUid.MODULE_ACTIVITY: event = new OCSF.ModuleActivity({ activity_id: getRandomEnum(OCSF.ModuleActivityId), actor: generateActor(), module: generateModule() }); break;
        case OCSF.OcsfClassUid.SCHEDULED_JOB_ACTIVITY: event = new OCSF.ScheduledJobActivity({ activity_id: getRandomEnum(OCSF.ScheduledJobActivityId), actor: generateActor(), job: generateJob() }); break;
        case OCSF.OcsfClassUid.PROCESS_ACTIVITY: event = new OCSF.ProcessActivity({ activity_id: getRandomEnum(OCSF.ProcessActivityId), actor: generateActor(), process: generateProcess() }); break;
        case OCSF.OcsfClassUid.EVENT_LOG_ACTIVITY: event = new OCSF.EventLogActivity({ activity_id: getRandomEnum(OCSF.EventLogActivityId), actor: generateActor(), device: generateDevice(), log_name: 'Security', log_provider: 'Microsoft-Windows-Security-Auditing' }); break;
        case OCSF.OcsfClassUid.SCRIPT_ACTIVITY: event = new OCSF.ScriptActivity({ activity_id: getRandomEnum(OCSF.ScriptActivityId), script: generateScript() }); break;

        // Findings [2]
        case OCSF.OcsfClassUid.SECURITY_FINDING: event = new OCSF.SecurityFinding({ ...commonFindingProperties, activity_id: getRandomEnum(OCSF.FindingActivityId), finding_info: generateFindingInfo('Security Finding'), attacks: [generateAttack()], kill_chain: [generateKillChain()], malware: [generateMalware()], vulnerabilities: [generateVulnerability()], resources: [generateResource()] }); break;
        case OCSF.OcsfClassUid.VULNERABILITY_FINDING: event = new OCSF.VulnerabilityFinding({ ...commonFindingProperties, activity_id: getRandomEnum(OCSF.FindingActivityId), finding_info: generateFindingInfo('Vulnerability Finding'), vulnerabilities: [generateVulnerability()], resources: [generateResource()] }); break;
        case OCSF.OcsfClassUid.COMPLIANCE_FINDING: event = new OCSF.ComplianceFinding({ ...commonFindingProperties, activity_id: getRandomEnum(OCSF.FindingActivityId), finding_info: generateFindingInfo('Compliance Finding'), compliance: generateCompliance(), remediation: generateRemediation(), resources: [generateResource()], evidences: [generateEvidence()] }); break;
        case OCSF.OcsfClassUid.DETECTION_FINDING: event = new OCSF.DetectionFinding({ ...commonFindingProperties, activity_id: getRandomEnum(OCSF.FindingActivityId), finding_info: generateFindingInfo('Detection Finding'), is_alert: generateRandomBoolean(), risk_details: generateRiskDetails(), malware_scan_info: generateMalwareScanInfo(), vulnerabilities: [generateVulnerability()], anomaly_analyses: [generateAnomalyAnalysis()], evidences: [generateEvidence()] }); break;
        case OCSF.OcsfClassUid.INCIDENT_FINDING: event = new OCSF.IncidentFinding({ ...commonFindingProperties, activity_id: getRandomEnum(OCSF.FindingActivityId), finding_info: generateFindingInfo('Incident'), ticket: generateTicket() }); break;
        case OCSF.OcsfClassUid.DATA_SECURITY_FINDING: event = new OCSF.DataSecurityFinding({ ...commonFindingProperties, activity_id: getRandomEnum(OCSF.FindingActivityId), finding_info: generateFindingInfo('Data Security'), data_security: generateDataSecurity(), resources: [generateResource()] }); break;
        case OCSF.OcsfClassUid.APPLICATION_SECURITY_POSTURE_FINDING: event = new OCSF.ApplicationSecurityPostureFinding({ ...commonFindingProperties, activity_id: getRandomEnum(OCSF.FindingActivityId), finding_info: generateFindingInfo('AppSec Posture'), vulnerabilities: [generateVulnerability()] }); break;

        // Identity & Access Management (IAM) [3]
        case OCSF.OcsfClassUid.ACCOUNT_CHANGE: event = new OCSF.AccountChange({ activity_id: getRandomEnum(OCSF.AccountChangeActivityId), actor: generateActor(), user: generateUser(), policy: generatePolicy() }); break;
        case OCSF.OcsfClassUid.AUTHENTICATION: event = new OCSF.Authentication({ activity_id: getRandomEnum(OCSF.AuthenticationActivityId), actor: generateActor(), user: generateUser(), session: generateSession() }); break;
        case OCSF.OcsfClassUid.AUTHORIZE_SESSION: event = new OCSF.AuthorizeSession({ activity_id: getRandomEnum(OCSF.AuthorizeSessionActivityId), actor: generateActor(), user: generateUser(), session: generateSession(), privileges: ['admin'] }); break;
        case OCSF.OcsfClassUid.ENTITY_MANAGEMENT: event = new OCSF.EntityManagement({ activity_id: getRandomEnum(OCSF.EntityManagementActivityId), actor: generateActor(), entity: { name: 'New Printer', type: 'Device' } }); break;
        case OCSF.OcsfClassUid.USER_ACCESS_MANAGEMENT: event = new OCSF.UserAccessManagement({ activity_id: getRandomEnum(OCSF.UserAccessManagementActivityId), actor: generateActor(), user: generateUser(), resource: generateResource(), privileges: ['read', 'write'] }); break;
        case OCSF.OcsfClassUid.GROUP_MANAGEMENT: event = new OCSF.GroupManagement({ activity_id: getRandomEnum(OCSF.GroupManagementActivityId), actor: generateActor(), user: generateUser(), group: generateGroup() }); break;

        // Network Activity [4]
        case OCSF.OcsfClassUid.NETWORK_ACTIVITY: event = generateNetworkActivity(); break;
        case OCSF.OcsfClassUid.HTTP_ACTIVITY: event = new OCSF.HttpActivity({ activity_id: getRandomEnum(OCSF.HttpActivityId), http_request: generateHttpRequest(), http_response: generateHttpResponse() }); break;
        case OCSF.OcsfClassUid.DNS_ACTIVITY: event = new OCSF.DnsActivity({ activity_id: getRandomEnum(OCSF.DnsActivityId), query: generateDnsQuery(), answers: [generateDnsAnswer()] }); break;
        case OCSF.OcsfClassUid.DHCP_ACTIVITY: event = new OCSF.DhcpActivity({ activity_id: getRandomEnum(OCSF.DhcpActivityId), src_endpoint: { mac_address: '00:1A:2B:3C:4D:5E' }, dst_endpoint: { ip_address: generateRandomIp() } }); break;
        case OCSF.OcsfClassUid.RDP_ACTIVITY: event = new OCSF.RdpActivity({ activity_id: getRandomEnum(OCSF.RdpActivityId) }); break;
        case OCSF.OcsfClassUid.SMB_ACTIVITY: event = new OCSF.SmbActivity({ activity_id: getRandomEnum(OCSF.SmbActivityId), file: generateFile(), share: { name: '\\\\server\\share' } }); break;
        case OCSF.OcsfClassUid.SSH_ACTIVITY: event = new OCSF.SshActivity({ activity_id: getRandomEnum(OCSF.SshActivityId) }); break;
        case OCSF.OcsfClassUid.FTP_ACTIVITY: event = new OCSF.FtpActivity({ activity_id: getRandomEnum(OCSF.FtpActivityId), file: generateFile(), command: 'RETR' }); break;
        case OCSF.OcsfClassUid.EMAIL_ACTIVITY: event = new OCSF.EmailActivity({ activity_id: getRandomEnum(OCSF.EmailActivityId), email: generateEmail() }); break;
        case OCSF.OcsfClassUid.NTP_ACTIVITY: event = new OCSF.NtpActivity({ activity_id: getRandomEnum(OCSF.NtpActivityId) }); break;
        case OCSF.OcsfClassUid.TUNNEL_ACTIVITY: event = new OCSF.TunnelActivity({ activity_id: getRandomEnum(OCSF.TunnelActivityId) }); break;
        case OCSF.OcsfClassUid.NETWORK_FILE_ACTIVITY: event = new OCSF.NetworkFileActivity({ activity_id: getRandomEnum(OCSF.NetworkFileActivityId), file: generateFile() }); break;
        case OCSF.OcsfClassUid.EMAIL_FILE_ACTIVITY: event = new OCSF.EmailFileActivity({ activity_id: getRandomEnum(OCSF.EmailFileActivityId), file: generateFile(), email_uid: generateRandomGuid() }); break;
        case OCSF.OcsfClassUid.EMAIL_URL_ACTIVITY: event = new OCSF.EmailUrlActivity({ activity_id: getRandomEnum(OCSF.EmailUrlActivityId), url: generateUrl(), email_uid: generateRandomGuid() }); break;

        // Discovery [5]
        case OCSF.OcsfClassUid.DEVICE_INVENTORY_INFO: event = new OCSF.DeviceInventoryInfo({ device: generateDevice(), actor: generateActor(), message: `Device inventory collected for ${generateDevice().name}` }); break;
        case OCSF.OcsfClassUid.USER_INVENTORY: event = new OCSF.UserInventory({ user: generateUser(), actor: generateActor() }); break;
        case OCSF.OcsfClassUid.PATCH_STATE: event = new OCSF.PatchState({ device: generateDevice(), kb_article_list: [generateKbArticle()] }); break;
        case OCSF.OcsfClassUid.DEVICE_CONFIG_STATE_CHANGE: event = new OCSF.DeviceConfigState({ device: generateDevice() }); break;
        case OCSF.OcsfClassUid.SOFTWARE_INFO: event = new OCSF.SoftwareInfo({ device: generateDevice(), packages: [generatePackage()] }); break;
        case OCSF.OcsfClassUid.OSINT_INVENTORY_INFO: event = new OCSF.OsintInventoryInfo({ osint: generateOsint(), actor: generateActor() }); break;
        case OCSF.OcsfClassUid.CLOUD_RESOURCES_INVENTORY_INFO: event = new OCSF.CloudResourcesInventoryInfo({ cloud: generateCloud(), container: generateContainer(), resources: [generateResource()] }); break;
        case OCSF.OcsfClassUid.DEVICE_CONFIG_STATE: event = new OCSF.DeviceConfigState({ device: generateDevice(), assessments: [{ name: 'CIS Benchmark', score: 85 }] }); break;
        case OCSF.OcsfClassUid.FILE_QUERY: event = new OCSF.FileQuery({ files: [generateFile()] }); break;
        case OCSF.OcsfClassUid.FOLDER_QUERY: event = new OCSF.FolderQuery({ folders: [generateFolder()] }); break;
        case OCSF.OcsfClassUid.JOB_QUERY: event = new OCSF.JobQuery({ jobs: [generateJob()] }); break;
        case OCSF.OcsfClassUid.MODULE_QUERY: event = new OCSF.ModuleQuery({ modules: [generateModule()] }); break;
        case OCSF.OcsfClassUid.NETWORK_CONNECTION_QUERY: event = new OCSF.NetworkConnectionQuery({ connections: [generateConnectionInfo()] }); break;
        case OCSF.OcsfClassUid.PROCESS_QUERY: event = new OCSF.ProcessQuery({ processes: [generateProcess()] }); break;
        case OCSF.OcsfClassUid.SERVICE_QUERY: event = new OCSF.ServiceQuery({ services: [generateService()] }); break;
        case OCSF.OcsfClassUid.USER_QUERY: event = new OCSF.UserQuery({ users: [generateUser()] }); break;

        // Application Activity [6]
        case OCSF.OcsfClassUid.APPLICATION_LIFECYCLE: event = new OCSF.ApplicationLifecycle({ activity_id: getRandomEnum(OCSF.ApplicationLifecycleActivityId), app: generateApp() }); break;
        case OCSF.OcsfClassUid.API_ACTIVITY: event = new OCSF.ApiActivity({ activity_id: getRandomEnum(OCSF.ApiActivityId), actor: generateActor(), api: generateApi() }); break;
        case OCSF.OcsfClassUid.DATASTORE_ACTIVITY: event = new OCSF.DatastoreActivity({ activity_id: getRandomEnum(OCSF.DatastoreActivityId), actor: generateActor(), query_info: generateQueryInfo() }); break;
        case OCSF.OcsfClassUid.FILE_HOSTING_ACTIVITY: event = new OCSF.FileHostingActivity({ activity_id: getRandomEnum(OCSF.FileHostingActivityId), actor: generateActor(), file: generateFile() }); break;
        case OCSF.OcsfClassUid.SCAN_ACTIVITY: event = new OCSF.ScanActivity({ activity_id: getRandomEnum(OCSF.ScanActivityId), scan: generateScan() }); break;
        case OCSF.OcsfClassUid.APPLICATION_ERROR: event = new OCSF.ApplicationError({ activity_id: 1, message: 'Null pointer exception' }); break;
        case OCSF.OcsfClassUid.WEB_RESOURCE_ACCESS_ACTIVITY: event = new OCSF.WebResourceAccessActivity({ activity_id: getRandomEnum(OCSF.WebResourceAccessActivityId), http_request: generateHttpRequest() }); break;

        // Remediation [7]
        case OCSF.OcsfClassUid.REMEDIATION_ACTIVITY: event = new OCSF.RemediationActivity({ activity_id: getRandomEnum(OCSF.RemediationActivityId), countermeasures: [generateCountermeasure()] }); break;
        case OCSF.OcsfClassUid.FILE_REMEDIATION_ACTIVITY: event = new OCSF.FileRemediationActivity({ activity_id: getRandomEnum(OCSF.RemediationActivityId), file: generateFile(), countermeasures: [generateCountermeasure()] }); break;
        case OCSF.OcsfClassUid.PROCESS_REMEDIATION_ACTIVITY: event = new OCSF.ProcessRemediationActivity({ activity_id: getRandomEnum(OCSF.RemediationActivityId), process: generateProcess(), countermeasures: [generateCountermeasure()] }); break;
        case OCSF.OcsfClassUid.NETWORK_REMEDIATION_ACTIVITY: event = new OCSF.NetworkRemediationActivity({ activity_id: getRandomEnum(OCSF.RemediationActivityId), connection_info: generateConnectionInfo(), countermeasures: [generateCountermeasure()] }); break;

        // Unmanned Systems [8] - Basic implementations
        case OCSF.OcsfClassUid.DRONE_FLIGHTS_ACTIVITY: {
            const droneEvent = new (class extends OCSF.OcsfEvent { constructor() { super(OCSF.OcsfClassUid.DRONE_FLIGHTS_ACTIVITY); } })();
            droneEvent.activity_id = 1; 
            (droneEvent as any).protocol_name = 'DroneID';
            event = droneEvent;
            break;
        }
        case OCSF.OcsfClassUid.AIRBORNE_BROADCAST_ACTIVITY: {
            const airborneEvent = new (class extends OCSF.OcsfEvent { constructor() { super(OCSF.OcsfClassUid.AIRBORNE_BROADCAST_ACTIVITY); } })();
            airborneEvent.activity_id = 1; 
            (airborneEvent as any).protocol_name = 'ADS-B';
            event = airborneEvent;
            break;
        }

        default:
            const BaseEvent = class extends OCSF.OcsfEvent { constructor() { super(classUid); } };
            event = new BaseEvent();
            event.message = `Data generation for class UID ${classUid} is not implemented yet.`;
            break;
    }

    const category = getCategoryForClass(classUid as OCSF.OcsfClassUid);
    event.category_uid = category.uid;
    event.category_name = category.name;
    event.severity_id = getRandomEnum(OCSF.OcsfSeverityId);
    event.severity = OCSF.OcsfSeverityId[event.severity_id];
    event.actor = event.actor || generateActor();
    event.device = event.device || (event.actor ? event.actor.device : generateDevice());
    event.type_uid = event.type_uid || 1;
    event.type_name = event.type_name || "Base Event";
    event.time = event.time || generateRandomTimestamp();

    if (event.activity_id && !event.activity_name) {
        const ocsfEnums = OCSF as any;
        const activityEnumName = Object.keys(ocsfEnums).find(key =>
            typeof ocsfEnums[key] === 'object' &&
            ocsfEnums[key] !== null &&
            Object.values(ocsfEnums[key]).includes(event.activity_id)
        );

        if (activityEnumName) {
            const activityEnum = ocsfEnums[activityEnumName];
            const activityName = Object.keys(activityEnum).find(key => activityEnum[key] === event.activity_id);
            if(activityName) {
                event.activity_name = activityName.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            }
        }
    }

    if(!event.message) {
        event.message = `${event.class_name} event detected.`;
    }

    return event;
}

addEventListener('message', ({ data }) => {
    const { classUid, count } = data;
    if (isNaN(classUid) || !count) {
        postMessage([]);
        return;
    }
    try {
        const generatedEvents = Array.from({ length: count }, () => createEventByClassUid(classUid));
        postMessage(generatedEvents);
    } catch (error) {
        console.error(`Error generating data for UID ${classUid}:`, error);
        let errorMessage = 'An unknown error occurred';
        if (error instanceof Error) {
            errorMessage = error.message;
        } else if (typeof error === 'string') {
            errorMessage = error;
        }
        postMessage({ error: `Failed to generate data for UID ${classUid}`, details: errorMessage });
    }
})