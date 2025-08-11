// Kategori ve Önem Seviyesi
export enum OcsfSeverityId { UNKNOWN = 0, INFORMATIONAL = 1, LOW = 2, MEDIUM = 3, HIGH = 4, CRITICAL = 5, FATAL = 6 }
export enum OcsfCategoryUid { UNKNOWN = 0, SYSTEM_ACTIVITY = 1, FINDINGS = 2, IAM = 3, NETWORK_ACTIVITY = 4, APPLICATION_ACTIVITY = 5, DISCOVERY = 6, REMEDIATION_ACTIVITY = 7 }

// Olay Sınıfı ID'leri (Tüm Eklenenler)
export enum OcsfClassUid {
    // System Activity (1xxx)
    FILE_SYSTEM_ACTIVITY = 1001,
    KERNEL_EXTENSION_ACTIVITY = 1002,
    KERNEL_ACTIVITY = 1003,
    MEMORY_ACTIVITY = 1004,
    MODULE_ACTIVITY = 1005,
    SCHEDULED_JOB_ACTIVITY = 1006,
    PROCESS_ACTIVITY = 1007,
    EVENT_LOG_ACTIVITY = 1008,
    SCRIPT_ACTIVITY = 1009,

    // Findings (2xxx)
    SECURITY_FINDING = 2001,
    VULNERABILITY_FINDING = 2002,
    COMPLIANCE_FINDING = 2003,
    DETECTION_FINDING = 2004,
    FILE_QUERY = 2007, 
    FOLDER_QUERY = 2008, 
    JOB_QUERY = 2010, 
    MODULE_QUERY = 2011, 
    NETWORK_CONNECTION_QUERY = 2012, 
    PROCESS_QUERY = 2015, 
    SERVICE_QUERY = 2016, 
    USER_QUERY = 2018, 

    // IAM (4xxx)
    ACCOUNT_CHANGE = 4001,
    AUTHENTICATION = 4002,
    AUTHORIZE_SESSION = 4003,
    ENTITY_MANAGEMENT = 4004,
    USER_ACCESS_MANAGEMENT = 4005,
    GROUP_MANAGEMENT = 4006,

    // Network Activity (4xxx, 5xxx)
    NETWORK_ACTIVITY = 4001,
    HTTP_ACTIVITY = 4002,
    DNS_ACTIVITY = 4003,
    RDP_ACTIVITY = 4005,
    SMB_ACTIVITY = 4006,
    SSH_ACTIVITY = 5007,
    FTP_ACTIVITY = 5008,
    EMAIL_ACTIVITY = 5009,
    NETWORK_FILE_ACTIVITY = 5010,
    EMAIL_FILE_ACTIVITY = 5011,
    EMAIL_URL_ACTIVITY = 5012,
    NTP_ACTIVITY = 5013,
    TUNNEL_ACTIVITY = 5014,
    DATASTORE_ACTIVITY = 5101, 

    // Application Activity (5xxx)
    API_ACTIVITY = 5001,
    WEB_RESOURCE_ACCESS_ACTIVITY = 5002,
    APPLICATION_LIFECYCLE = 5004,
    FILE_HOSTING_ACTIVITY = 5006,

    // Discovery (6xxx)
    DEVICE_INVENTORY_INFO = 6001,
    DEVICE_CONFIG_STATE = 6002,
    USER_INVENTORY = 6003,
    PATCH_STATE = 6004,
    SOFTWARE_INFO = 6005,

    // Remediation (7xxx)
    FILE_REMEDIATION_ACTIVITY = 7001,
    PROCESS_REMEDIATION_ACTIVITY = 7002,
}

// Aktivite ID'leri 
export enum FileSystemActivityId { CREATE = 1, READ = 2, UPDATE = 3, DELETE = 4, RENAME = 5 }
export enum ProcessActivityId { LAUNCH = 1, TERMINATE = 2, INJECT = 4 }
export enum AuthenticationActivityId { LOGON = 1, LOGOFF = 2 }
export enum NetworkActivityId { CONNECT = 1, DISCONNECT = 2, DATA_IN = 3, DATA_OUT = 4 }
export enum HttpActivityId { REQUEST = 1, RESPONSE = 2 }
export enum DnsActivityId { QUERY = 1, RESPONSE = 2 }
export enum FindingStatusId { NEW = 1, IN_PROGRESS = 2, RESOLVED = 3, CLOSED = 4 }
export enum RemediationStatusId { APPLIED = 1, PENDING = 2, FAILED = 3 }
export enum ApiActivityId { CREATE = 1, READ = 2, UPDATE = 3, DELETE = 4 }
export enum ApplicationLifecycleActivityId { INSTALL = 1, REMOVE = 2, START = 3, STOP = 4, UPDATE = 8 }
export enum MemoryActivityId { READ = 1, WRITE = 2, ALLOCATE = 3 }
export enum ModuleActivityId { LOAD = 1, UNLOAD = 2 }
export enum ScheduledJobActivityId { CREATE = 1, ENABLE = 2, DISABLE = 3, DELETE = 4, RUN = 5 }
export enum AccountChangeActivityId { CREATE = 1, ENABLE = 2, PASSWORD_CHANGE = 3, DISABLE = 5, DELETE = 6, LOCK = 9, UNLOCK = 12 }
export enum GroupManagementActivityId { ADD_USER = 3, REMOVE_USER = 4, CREATE = 6, DELETE = 5 }
export enum KernelExtensionActivityId { LOAD = 1, UNLOAD = 2 }
export enum EventLogActivityId { CLEAR = 1, EXPORT = 3, RESTART = 8 }
export enum ScriptActivityId { EXECUTE = 1 }
export enum RdpActivityId { CONNECT = 1, DISCONNECT = 7 }
export enum WebResourceAccessActivityId { ALLOW = 1, DENY = 2, ACTION_UNKNOWN = 99 }
export enum SmbActivityId { READ = 1, WRITE = 2, CREATE = 3, DELETE = 4, OPEN = 7 }
export enum FtpActivityId { GET = 1, PUT = 2, DELETE = 4, LIST = 6 }
export enum EmailActivityId { SEND = 1, RECEIVE = 2, SCAN = 3 }
export enum SshActivityId { OPEN = 1, CLOSE = 2, FAIL = 4 }
export enum TunnelActivityId { OPEN = 1, CLOSE = 2, RENEW = 3 }
export enum NetworkFileActivityId { UPLOAD = 1, DOWNLOAD = 2, UPDATE = 3, DELETE = 4, RENAME = 5 }
export enum EmailFileActivityId { SEND = 1, RECEIVE = 2, SCAN = 3 }
export enum EmailUrlActivityId { SEND = 1, RECEIVE = 2, SCAN = 3 }
export enum NtpActivityId { SYNC = 3, CONTROL = 6 }
export enum AuthorizeSessionActivityId { ASSIGN_PRIVILEGES = 1, ASSIGN_GROUPS = 2 }
export enum UserAccessManagementActivityId { ASSIGN_PRIVILEGES = 1, REVOKE_PRIVILEGES = 2 }
export enum RemediationActivityId { ISOLATE = 1, RESTORE = 3, HARDEN = 4, DETECT = 5 }
export enum DatastoreActivityId { READ = 1, UPDATE = 2, CONNECT = 3, QUERY = 4, WRITE = 5, CREATE = 6, DELETE = 7 } 
export enum KernelActivityId { CREATE = 1, READ = 2, DELETE = 3, INVOKE = 4 } 
export enum EntityManagementActivityId { CREATE = 1, UPDATE = 3, DELETE = 4, ENABLE = 8, DISABLE = 9 } 
export enum FileHostingActivityId { UPLOAD = 1, DOWNLOAD = 2, DELETE = 4, SHARE = 12 } 
