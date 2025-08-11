/// <reference lib="webworker" />
import * as OCSF from '@models/ocsf';

function getRandomEnum<T extends object>(anEnum: T): T[keyof T] { const enumValues = Object.values(anEnum).filter(v => typeof v === 'number') as T[keyof T][]; if (enumValues.length === 0) return 0 as T[keyof T]; return enumValues[Math.floor(Math.random() * enumValues.length)]; }
function getRandomArrayElement<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
function generateRandomIp(): string { return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`; }
function generateRandomGuid(): string { return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = (Math.random() * 16) | 0; const v = c === 'x' ? r : (r & 0x3) | 0x8; return v.toString(16); }); }

function generateHash(): OCSF.Hash { const c = 'abcdef0123456789'; const g = (l: number) => Array.from({ length: l }, () => c[Math.floor(Math.random() * c.length)]).join(''); return new OCSF.Hash({ md5: g(32), sha1: g(40), sha256: g(64) }); }
function generateUser(): OCSF.User { return new OCSF.User({ name: getRandomArrayElement(['Administrator', 'SYSTEM', 'Guest', 'Onur', 'testuser']), uid: generateRandomGuid(), domain: 'WORKGROUP' }); }
function generateProcess(): OCSF.Process { return new OCSF.Process({ pid: Math.floor(Math.random() * 65535), name: getRandomArrayElement(['explorer.exe', 'svchost.exe', 'chrome.exe', 'powershell.exe']), uid: generateRandomGuid(), hash: generateHash() }); }
function generateFile(): OCSF.File { return new OCSF.File({ file_name: getRandomArrayElement(['document.docx', 'report.pdf', 'data.csv', 'malware.exe']), file_path: getRandomArrayElement(['C:\\Users\\Onur\\Documents\\', 'C:\\Temp\\', 'D:\\Work\\']), hash: generateHash(), owner: generateUser() }); }
function generateDevice(): OCSF.Device { return new OCSF.Device({ uid: generateRandomGuid(), ip_address: generateRandomIp(), name: 'DESKTOP-ONURPC', os: new OCSF.OsInfo({ name: 'Windows 11', version: '22H2' }) }); }
function generateActor(): OCSF.Actor { return new OCSF.Actor({ user: generateUser(), process: generateProcess(), device: generateDevice() }); }
function generateSession(): OCSF.Session { return new OCSF.Session({ uid: generateRandomGuid(), start_time: new Date(Date.now() - Math.random() * 1000000).toISOString(), is_interactive: Math.random() > 0.5, logon_type: 'Interactive' }); }
function generateUrl(): OCSF.Url { const s = ['http', 'https'], d = ['example.com', 'test.org'], p = ['/api/v1', '/login']; const sc = getRandomArrayElement(s), dm = getRandomArrayElement(d), pt = getRandomArrayElement(p); return new OCSF.Url({ scheme: sc, domain: dm, path: pt, full_url: `${sc}://${dm}${pt}` }); }
function generateHttpRequest(): OCSF.HttpRequest { return new OCSF.HttpRequest({ method: getRandomArrayElement(['GET', 'POST']), url: generateUrl(), user_agent: 'MyTestBrowser/1.0', version: 'HTTP/1.1' }); }
function generateHttpResponse(): OCSF.HttpResponse { return new OCSF.HttpResponse({ status_code: getRandomArrayElement([200, 404, 500]), status_message: 'OK', version: 'HTTP/1.1' }); }
function generateConnectionInfo(): OCSF.ConnectionInfo { return new OCSF.ConnectionInfo({ protocol_name: getRandomArrayElement(['TCP', 'UDP']), direction: getRandomArrayElement(['inbound', 'outbound']) }); }
function generateVulnerability(): OCSF.Vulnerability { return new OCSF.Vulnerability({ cve_id: getRandomArrayElement(['CVE-2021-44228', 'CVE-2022-22965']), severity: getRandomArrayElement(['High', 'Critical']) }); }
function generateFinding(): OCSF.Finding { return new OCSF.Finding({ title: getRandomArrayElement(['Log4Shell Detected', 'SQL Injection']), status_id: getRandomEnum(OCSF.FindingStatusId), vulnerabilities: [generateVulnerability()] }); }
function generateApi(): OCSF.Api { return new OCSF.Api({ name: 'UserManagementAPI', version: 'v1', operation: getRandomArrayElement(['GetUser', 'UpdateUser']), service_name: 'AuthService' }); }
function generateApp(): OCSF.App { return new OCSF.App({ name: getRandomArrayElement(['Google Chrome', 'Microsoft Word', 'Slack']), version: '105.0.0.0', vendor: getRandomArrayElement(['Google', 'Microsoft', 'Slack']) }); }
function generatePackage(): OCSF.Package { return new OCSF.Package({ name: getRandomArrayElement(['nodejs', 'python', 'dotnet-sdk']), version: '18.1.0', vendor: 'Official' }); }
function generateDnsQuery(): OCSF.DnsQuery { return new OCSF.DnsQuery({ hostname: getRandomArrayElement(['google.com', 'github.com', 'microsoft.com']), type: 'A', class: 'IN' }); }
function generateDnsAnswer(): OCSF.DnsAnswer { return new OCSF.DnsAnswer({ data: generateRandomIp(), type: 'A', ttl: Math.floor(Math.random() * 3600) }); }
function generateModule(): OCSF.Module { const moduleName = getRandomArrayElement(['kernel32.dll', 'ntdll.dll', 'user32.dll', 'wininet.dll']); return new OCSF.Module({ name: moduleName, path: `C:\\Windows\\System32\\${moduleName}`, hash: generateHash() }); }
function generateJob(): OCSF.Job { return new OCSF.Job({ name: getRandomArrayElement(['GoogleUpdateTask', 'AdobeAAMUpdater', 'OfficeBackgroundTaskHandler']), uid: generateRandomGuid(), command: 'C:\\Program Files (x86)\\...\\Update.exe', user: generateUser() }); }
function generateGroup(): OCSF.Group { return new OCSF.Group({ name: getRandomArrayElement(['Administrators', 'Users', 'Power Users', 'Guests']), uid: generateRandomGuid(), domain: 'WORKGROUP', privileges: ['Read', 'Write'] }); }
function generatePolicy(): OCSF.Policy { return new OCSF.Policy({ name: 'Default Domain Policy', uid: generateRandomGuid(), desc: 'Default security policy for the domain.' }); }
function generateCompliance(): OCSF.Compliance { return new OCSF.Compliance({ standard: getRandomArrayElement(['PCI DSS', 'GDPR', 'HIPAA']), control: '4.1.2 - Access Control', status: 'Non-Compliant' }); }
function generateRemediation(): OCSF.Remediation { return new OCSF.Remediation({ name: 'Patch Vulnerability', desc: 'Apply security patch KB5012345', status_id: getRandomEnum(OCSF.RemediationStatusId) }); }
function generateRiskDetails(): OCSF.RiskDetails { return new OCSF.RiskDetails({ score: Math.floor(Math.random() * 100), level: getRandomArrayElement(['Medium', 'High']), factors: ['Publicly accessible', 'Sensitive data'] }); }
function generateDriver(): OCSF.Driver { const driverName = getRandomArrayElement(['nvlddmkm.sys', 'atikmdag.sys', 'e1i63x64.sys', 'rtwlanu.sys']); return new OCSF.Driver({ name: driverName, path: `C:\\Windows\\System32\\drivers\\${driverName}`, hash: generateHash() }); }
function generateScript(): OCSF.Script { const scriptName = getRandomArrayElement(['cleanup.ps1', 'deploy.sh', 'backup.bat']); return new OCSF.Script({ name: scriptName, path: `C:\\scripts\\${scriptName}`, hash: generateHash(), interpreter: 'powershell.exe', command_line: `powershell -ExecutionPolicy Bypass -File C:\\scripts\\${scriptName}` }); }
function generateRdpRequest(): OCSF.RdpRequest { return new OCSF.RdpRequest({ client_name: getRandomArrayElement(['DESKTOP-CLIENT1', 'LAPTOP-USER5']), client_address: generateRandomIp() }); }
function generateWebResource(): OCSF.WebResource { return new OCSF.WebResource({ url: generateUrl(), content_type: getRandomArrayElement(['text/html', 'application/json', 'image/jpeg']) }); }
function generateProxy(): OCSF.Proxy { return new OCSF.Proxy({ hostname: 'proxy.mycompany.com', ip: '10.0.0.1', version: 'Squid/3.5' }); }
function generateAssessment(): OCSF.Assessment { return new OCSF.Assessment({ name: 'CIS L1 Security Assessment', score: Math.floor(Math.random() * 100) }); }
function generateCisBenchmarkResult(): OCSF.CisBenchmarkResult { return new OCSF.CisBenchmarkResult({ control_id: '1.1.5', profile: 'Level 1 Server', result: getRandomArrayElement(['passed', 'failed']) }); }
function generateKbArticle(): OCSF.KbArticle { const kbId = `KB${Math.floor(5000000 + Math.random() * 100000)}`; return new OCSF.KbArticle({ id: kbId, url: `https://support.microsoft.com/kb/${kbId}`, title: 'Cumulative Update for Windows 11' }); }
function generateTunnelInterface(): OCSF.TunnelInterface { return new OCSF.TunnelInterface({ name: 'tun0', type: 'VPN', ip_address: '10.8.0.2' }); }
function generateShare(): OCSF.Share { const shareName = getRandomArrayElement(['C$', 'IPC$', 'SharedDocs', 'Public']); return new OCSF.Share({ name: shareName, path: `\\\\SERVER\\${shareName}`, type: 'Disk Drive' }); }
function generateQueryInfo(query: string): OCSF.QueryInfo { return new OCSF.QueryInfo({ query }); }
function generateFolder(): OCSF.Folder { return new OCSF.Folder({ name: getRandomArrayElement(['Windows', 'Users', 'Temp', 'Program Files']), path: `C:\\${getRandomArrayElement(['Windows', 'Users', 'Temp', 'Program Files'])}`, created_time: new Date(Date.now() - Math.random() * 1000000000).toISOString() }); }
function generateService(): OCSF.Service { return new OCSF.Service({ name: getRandomArrayElement(['wuauserv', 'Spooler', 'WinDefend']), display_name: getRandomArrayElement(['Windows Update', 'Print Spooler', 'Windows Defender Antivirus Service']), path: 'C:\\Windows\\system32\\svchost.exe -k netsvcs', status: 'Running' }); }
function generateNetworkInterface(): OCSF.NetworkInterface { const mac = Array.from({ length: 6 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(':'); return new OCSF.NetworkInterface({ name: 'Ethernet 2', ip_addresses: [generateRandomIp()], mac_address: mac.toUpperCase() }); }
function generateCountermeasure(): OCSF.Countermeasure { return new OCSF.Countermeasure({ name: 'Quarantine File', type: 'Remediation', desc: 'The malicious file was moved to quarantine.' }); }
function generateResource(): OCSF.Resource { return new OCSF.Resource({ name: 'CustomerDatabase', uid: generateRandomGuid(), type: 'Database', path: 'mssql://server1.mycompany.com/prod/customers' }); }
function generateEmail(): OCSF.Email { return new OCSF.Email({ from_address: 'badactor@evil.com', to_address: ['victim@mycompany.com'], subject: getRandomArrayElement(['Urgent: Invoice Overdue', 'Your Account Security Alert']), files: [generateFile()], urls: [generateUrl()] }); }
function generateEmailAuth(): OCSF.EmailAuth { return new OCSF.EmailAuth({ spf_result: getRandomArrayElement(['Pass', 'Fail', 'SoftFail']), dkim_result: getRandomArrayElement(['Pass', 'Fail']), dmarc_result: getRandomArrayElement(['Pass', 'Fail']) }); }
function generateNtp(): OCSF.Ntp { return new OCSF.Ntp({ stratum: getRandomArrayElement([1, 2, 3]), version: '4', precision: -20 }); }
function generateDatabase(): OCSF.Database { return new OCSF.Database({ name: getRandomArrayElement(['ProdDB', 'UsersDB', 'Analytics']), uid: generateRandomGuid(), type: 'MSSQL', version: '15.0.2000.5' }); }
function generateTable(): OCSF.Table { return new OCSF.Table({ name: getRandomArrayElement(['Customers', 'Orders', 'LoginAttempts']), uid: generateRandomGuid(), database_name: 'ProdDB' }); }
function generateEntity(): OCSF.Entity { const type = getRandomArrayElement(['Device', 'Service', 'User']); return new OCSF.Entity({ name: `${type}-${Math.floor(Math.random() * 1000)}`, uid: generateRandomGuid(), type: type }); }
function generateKernel(): OCSF.Kernel { return new OCSF.Kernel({ name: 'ntoskrnl.exe', version: '10.0.19041.1889' }); }

function getCategoryForClass(classUid: OCSF.OcsfClassUid): { uid: OCSF.OcsfCategoryUid, name: string } {
    const uidStr = classUid.toString();
    if (uidStr.startsWith('1')) return { uid: OCSF.OcsfCategoryUid.SYSTEM_ACTIVITY, name: 'System Activity' };
    if (uidStr.startsWith('2')) return { uid: OCSF.OcsfCategoryUid.FINDINGS, name: 'Findings' };
    if (classUid >= 4001 && classUid <= 4006) return { uid: OCSF.OcsfCategoryUid.IAM, name: 'IAM' };
    if (classUid >= 4001 && classUid <= 5014) return { uid: OCSF.OcsfCategoryUid.NETWORK_ACTIVITY, name: 'Network Activity' };
    if (uidStr.startsWith('5')) return { uid: OCSF.OcsfCategoryUid.APPLICATION_ACTIVITY, name: 'Application Activity' };
    if (uidStr.startsWith('6')) return { uid: OCSF.OcsfCategoryUid.DISCOVERY, name: 'Discovery' };
    if (uidStr.startsWith('7')) return { uid: OCSF.OcsfCategoryUid.REMEDIATION_ACTIVITY, name: 'Remediation Activity' };
    return { uid: OCSF.OcsfCategoryUid.UNKNOWN, name: 'Unknown' };
}

function createEventByClassUid(classUid: number): OCSF.OcsfEvent {
    let event: OCSF.OcsfEvent;
    switch (classUid) {
        // System Activity
        case OCSF.OcsfClassUid.FILE_SYSTEM_ACTIVITY: event = new OCSF.FileSystemActivity({ activity_id: getRandomEnum(OCSF.FileSystemActivityId), file: generateFile() }); break;
        case OCSF.OcsfClassUid.MEMORY_ACTIVITY: event = new OCSF.MemoryActivity({ activity_id: getRandomEnum(OCSF.MemoryActivityId), process: generateProcess(), size: Math.floor(Math.random() * 4096) }); break;
        case OCSF.OcsfClassUid.MODULE_ACTIVITY: event = new OCSF.ModuleActivity({ activity_id: getRandomEnum(OCSF.ModuleActivityId), module: generateModule(), process: generateProcess() }); break;
        case OCSF.OcsfClassUid.SCHEDULED_JOB_ACTIVITY: event = new OCSF.ScheduledJobActivity({ activity_id: getRandomEnum(OCSF.ScheduledJobActivityId), job: generateJob() }); break;
        case OCSF.OcsfClassUid.PROCESS_ACTIVITY: event = new OCSF.ProcessActivity({ activity_id: getRandomEnum(OCSF.ProcessActivityId), process: generateProcess() }); break;
        case OCSF.OcsfClassUid.KERNEL_EXTENSION_ACTIVITY: event = new OCSF.KernelExtensionActivity({ activity_id: getRandomEnum(OCSF.KernelExtensionActivityId), driver: generateDriver() }); break;
        case OCSF.OcsfClassUid.EVENT_LOG_ACTIVITY: event = new OCSF.EventLogActivity({ activity_id: getRandomEnum(OCSF.EventLogActivityId), log_name: 'Security', log_provider: 'Microsoft-Windows-Security-Auditing' }); break;
        case OCSF.OcsfClassUid.SCRIPT_ACTIVITY: event = new OCSF.ScriptActivity({ activity_id: getRandomEnum(OCSF.ScriptActivityId), script: generateScript() }); break;

        // Findings
        case OCSF.OcsfClassUid.SECURITY_FINDING: event = new OCSF.SecurityFinding({ finding: generateFinding() }); break;
        case OCSF.OcsfClassUid.VULNERABILITY_FINDING: event = new OCSF.VulnerabilityFinding({ vulnerability: generateVulnerability() }); break;
        case OCSF.OcsfClassUid.COMPLIANCE_FINDING: event = new OCSF.ComplianceFinding({ compliance: generateCompliance(), remediation: generateRemediation() }); break;
        case OCSF.OcsfClassUid.DETECTION_FINDING: event = new OCSF.DetectionFinding({ risk_details: generateRiskDetails() }); break;

        // IAM
        case OCSF.OcsfClassUid.ACCOUNT_CHANGE: event = new OCSF.AccountChange({ activity_id: getRandomEnum(OCSF.AccountChangeActivityId), user: generateUser(), policy: generatePolicy() }); break;
        case OCSF.OcsfClassUid.AUTHENTICATION: event = new OCSF.Authentication({ activity_id: getRandomEnum(OCSF.AuthenticationActivityId), user: generateUser() }); break;
        case OCSF.OcsfClassUid.GROUP_MANAGEMENT: event = new OCSF.GroupManagement({ activity_id: getRandomEnum(OCSF.GroupManagementActivityId), group: generateGroup(), user: generateUser() }); break;
        case OCSF.OcsfClassUid.AUTHORIZE_SESSION: event = new OCSF.AuthorizeSession({ activity_id: getRandomEnum(OCSF.AuthorizeSessionActivityId), user: generateUser(), session: generateSession(), group: generateGroup() }); break;
        case OCSF.OcsfClassUid.USER_ACCESS_MANAGEMENT: event = new OCSF.UserAccessManagement({ activity_id: getRandomEnum(OCSF.UserAccessManagementActivityId), user: generateUser(), resource: generateResource(), privileges: ['READ', 'WRITE'] }); break;

        // Network Activity
        case OCSF.OcsfClassUid.NETWORK_ACTIVITY: event = new OCSF.NetworkActivity({ activity_id: getRandomEnum(OCSF.NetworkActivityId), connection_info: generateConnectionInfo() }); break;
        case OCSF.OcsfClassUid.HTTP_ACTIVITY: event = new OCSF.HttpActivity({ activity_id: getRandomEnum(OCSF.HttpActivityId), http_request: generateHttpRequest(), http_response: generateHttpResponse() }); break;
        case OCSF.OcsfClassUid.DNS_ACTIVITY: event = new OCSF.DnsActivity({ activity_id: getRandomEnum(OCSF.DnsActivityId), query: generateDnsQuery(), answers: [generateDnsAnswer()] }); break;
        case OCSF.OcsfClassUid.RDP_ACTIVITY: event = new OCSF.RdpActivity({ activity_id: getRandomEnum(OCSF.RdpActivityId), request: generateRdpRequest() }); break;
        case OCSF.OcsfClassUid.SMB_ACTIVITY: event = new OCSF.SmbActivity({ activity_id: getRandomEnum(OCSF.SmbActivityId), file: generateFile(), share: generateShare() }); break;
        case OCSF.OcsfClassUid.FTP_ACTIVITY: const ftpActivityId = getRandomEnum(OCSF.FtpActivityId); event = new OCSF.FtpActivity({ activity_id: ftpActivityId, file: (ftpActivityId === OCSF.FtpActivityId.GET || ftpActivityId === OCSF.FtpActivityId.PUT) ? generateFile() : undefined, command: OCSF.FtpActivityId[ftpActivityId] }); break;
        case OCSF.OcsfClassUid.EMAIL_ACTIVITY: event = new OCSF.EmailActivity({ activity_id: getRandomEnum(OCSF.EmailActivityId), email: generateEmail(), email_auth: generateEmailAuth() }); break;
        case OCSF.OcsfClassUid.EMAIL_FILE_ACTIVITY: event = new OCSF.EmailFileActivity({ activity_id: getRandomEnum(OCSF.EmailFileActivityId), file: generateFile(), email_uid: generateRandomGuid() }); break;
        case OCSF.OcsfClassUid.EMAIL_URL_ACTIVITY: event = new OCSF.EmailUrlActivity({ activity_id: getRandomEnum(OCSF.EmailUrlActivityId), url: generateUrl(), email_uid: generateRandomGuid() }); break;
        case OCSF.OcsfClassUid.NTP_ACTIVITY: event = new OCSF.NtpActivity({ activity_id: getRandomEnum(OCSF.NtpActivityId), ntp: generateNtp() }); break;
        case OCSF.OcsfClassUid.TUNNEL_ACTIVITY: event = new OCSF.TunnelActivity({ activity_id: getRandomEnum(OCSF.TunnelActivityId), connection_info: generateConnectionInfo(), tunnel_interface: generateTunnelInterface() }); break;
        case OCSF.OcsfClassUid.NETWORK_FILE_ACTIVITY: event = new OCSF.NetworkFileActivity({ activity_id: getRandomEnum(OCSF.NetworkFileActivityId), file: generateFile() }); break;

        // Application Activity
        case OCSF.OcsfClassUid.API_ACTIVITY: event = new OCSF.ApiActivity({ activity_id: getRandomEnum(OCSF.ApiActivityId), api: generateApi() }); break;
        case OCSF.OcsfClassUid.APPLICATION_LIFECYCLE: event = new OCSF.ApplicationLifecycle({ activity_id: getRandomEnum(OCSF.ApplicationLifecycleActivityId), app: generateApp() }); break;
        case OCSF.OcsfClassUid.WEB_RESOURCE_ACCESS_ACTIVITY: event = new OCSF.WebResourceAccessActivity({ activity_id: getRandomEnum(OCSF.WebResourceAccessActivityId), http_request: generateHttpRequest(), proxy: generateProxy(), web_resource: generateWebResource() }); break;

        // Discovery
        case OCSF.OcsfClassUid.DEVICE_INVENTORY_INFO: event = new OCSF.DeviceInventoryInfo({ device: generateDevice() }); break;
        case OCSF.OcsfClassUid.DEVICE_CONFIG_STATE: event = new OCSF.DeviceConfigState({ assessments: [generateAssessment()], cis_benchmark_result: generateCisBenchmarkResult() }); break;
        case OCSF.OcsfClassUid.USER_INVENTORY: event = new OCSF.UserInventory({ user: generateUser() }); break;
        case OCSF.OcsfClassUid.PATCH_STATE: event = new OCSF.PatchState({ kb_article_list: [generateKbArticle(), generateKbArticle()] }); break;
        case OCSF.OcsfClassUid.SOFTWARE_INFO: event = new OCSF.SoftwareInfo({ packages: [generatePackage(), generatePackage()] }); break;
        case OCSF.OcsfClassUid.FILE_QUERY: event = new OCSF.FileQuery({ query: generateQueryInfo("SELECT * FROM files WHERE extension = '.dll'"), files: [generateFile(), generateFile()] }); break;
        case OCSF.OcsfClassUid.FOLDER_QUERY: event = new OCSF.FolderQuery({ query: generateQueryInfo("SELECT * FROM folders WHERE name = 'Temp'"), folders: [generateFolder()] }); break;
        case OCSF.OcsfClassUid.PROCESS_QUERY: event = new OCSF.ProcessQuery({ query: generateQueryInfo("SELECT * FROM processes"), processes: [generateProcess(), generateProcess()] }); break;
        case OCSF.OcsfClassUid.SERVICE_QUERY: event = new OCSF.ServiceQuery({ query: generateQueryInfo("SELECT * FROM services WHERE status = 'Running'"), services: [generateService()] }); break;
        case OCSF.OcsfClassUid.MODULE_QUERY: event = new OCSF.ModuleQuery({ query: generateQueryInfo("SELECT * FROM modules WHERE process_pid = 1234"), modules: [generateModule()] }); break;
        case OCSF.OcsfClassUid.NETWORK_CONNECTION_QUERY: event = new OCSF.NetworkConnectionQuery({ query: generateQueryInfo("SELECT * FROM connections WHERE state = 'ESTABLISHED'"), connections: [generateConnectionInfo()] }); break;
        case OCSF.OcsfClassUid.USER_QUERY: event = new OCSF.UserQuery({ query: generateQueryInfo("SELECT * FROM users WHERE is_admin = true"), users: [generateUser()] }); break;
        case OCSF.OcsfClassUid.JOB_QUERY: event = new OCSF.JobQuery({ query: generateQueryInfo("SELECT * FROM scheduled_jobs"), jobs: [generateJob()] }); break;

        // Remediation
        case OCSF.OcsfClassUid.FILE_REMEDIATION_ACTIVITY: event = new OCSF.FileRemediationActivity({ activity_id: getRandomEnum(OCSF.RemediationActivityId), file: generateFile(), countermeasures: [generateCountermeasure()] }); break;
        case OCSF.OcsfClassUid.PROCESS_REMEDIATION_ACTIVITY: event = new OCSF.ProcessRemediationActivity({ activity_id: getRandomEnum(OCSF.RemediationActivityId), process: generateProcess(), countermeasures: [generateCountermeasure()] }); break;

        case OCSF.OcsfClassUid.DATASTORE_ACTIVITY: event = new OCSF.DatastoreActivity({ activity_id: getRandomEnum(OCSF.DatastoreActivityId), database: generateDatabase(), table: generateTable(), query_info: generateQueryInfo("SELECT * FROM Customers WHERE Country='TR'") }); break;
        case OCSF.OcsfClassUid.KERNEL_ACTIVITY: event = new OCSF.KernelActivity({ activity_id: getRandomEnum(OCSF.KernelActivityId), kernel: generateKernel() }); break;
        case OCSF.OcsfClassUid.ENTITY_MANAGEMENT: event = new OCSF.EntityManagement({ activity_id: getRandomEnum(OCSF.EntityManagementActivityId), entity: generateEntity() }); break;
        case OCSF.OcsfClassUid.FILE_HOSTING_ACTIVITY: event = new OCSF.FileHostingActivity({  activity_id: getRandomEnum(OCSF.FileHostingActivityId), file: generateFile() }); break;

        default:
            const BaseEvent = class extends OCSF.OcsfEvent { constructor() { super(classUid); } };
            event = new BaseEvent();
            event.message = `Data generation for class UID ${classUid} is not implemented.`;
            break;
    }

    const category = getCategoryForClass(classUid as OCSF.OcsfClassUid);
    event.category_uid = category.uid;
    event.category_name = category.name;
    event.severity_id = getRandomEnum(OCSF.OcsfSeverityId);
    event.severity = OCSF.OcsfSeverityId[event.severity_id];
    event.actor = generateActor();
    event.device = generateDevice();
    event.type_uid = 1;
    event.type_name = "Base Event";

    return event;
}
addEventListener('message', ({ data }) => {
    const classUid = parseInt(data.classUid, 10);
    const count = data.count;
    if (isNaN(classUid)) { postMessage([]); return; }
    const generatedEvents = Array.from({ length: count }, () => createEventByClassUid(classUid));
    postMessage(generatedEvents);
});
