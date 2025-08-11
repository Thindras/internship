/// <reference lib="webworker" />


import * as OCSF from '../../models/ocsf.model';

function getRandomEnum<T extends object>(anEnum: T): T[keyof T] {
  const enumValues = Object.values(anEnum).filter(v => typeof v === 'number') as T[keyof T][];
  const randomIndex = Math.floor(Math.random() * enumValues.length);
  return enumValues[randomIndex];
}

function getRandomArrayElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getEnumKeyByValue<T extends object>(myEnum: T, enumValue: any): string | undefined {
  return Object.keys(myEnum).find(key => (myEnum as any)[key] === enumValue);
}

function generateRandomIp(): string {
  return `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
}

function generateRandomMacAddress(): string {
  const hexDigits = '0123456789ABCDEF';
  let mac = '';
  for (let i = 0; i < 6; i++) {
    mac += hexDigits[Math.floor(Math.random() * 16)];
    mac += hexDigits[Math.floor(Math.random() * 16)];
    if (i < 5) mac += ':';
  }
  return mac;
}

function generateRandomGuid(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = Math.random() * 16 | 0,
      v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

function generateRandomHash(type: 'md5' | 'sha1' | 'sha256'): string {
  const chars = 'abcdef0123456789';
  let hash = '';
  let length = 0;
  if (type === 'md5') length = 32;
  else if (type === 'sha1') length = 40;
  else if (type === 'sha256') length = 64;

  for (let i = 0; i < length; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

function generateRandomDate(start: Date, end: Date): string {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString();
}

function generateRandomUrl(): OCSF.Url {
  const protocols = ['http', 'https', 'ftp'];
  const domains = ['example.com', 'test.org', 'data.net'];
  const paths = ['/path/to/resource', '/api/v1/data', '/index.html'];
  const proto = getRandomArrayElement(protocols);
  const domain = getRandomArrayElement(domains);
  const path = getRandomArrayElement(paths);
  const url_string = `${proto}://${domain}${path}`;
  return {
    url_string: url_string,
    domain: domain,
    path: path,
    scheme: proto,
    is_valid: true
  };
}

function generateRandomEmailAddress(): string {
  const domains = ['example.com', 'mail.org', 'company.net'];
  const usernames = ['user', 'admin', 'test', 'info', 'support'];
  return `${getRandomArrayElement(usernames)}${Math.floor(Math.random() * 100)}@${getRandomArrayElement(domains)}`;
}

function generateRandomUserAgent(): string {
  const agents = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/100.0.4896.88 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Safari/605.1.15',
    'Mozilla/5.0 (Linux; Android 10; SM-G973F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/100.0.4896.88 Mobile Safari/537.36'
  ];
  return getRandomArrayElement(agents);
}

function generateRandomPort(): number {
  return Math.floor(Math.random() * (65535 - 1024 + 1)) + 1024;
}

function getCategoryForClass(classUid: OCSF.OcsfClassUid): { uid: OCSF.OcsfCategoryUid, name: string } {
  if (classUid >= 1001 && classUid <= 1009) {
    return { uid: OCSF.OcsfCategoryUid.SYSTEM_ACTIVITY, name: 'System Activity' };
  }
  if (classUid >= 1101 && classUid <= 1108) {
    return { uid: OCSF.OcsfCategoryUid.APPLICATION_ACTIVITY, name: 'Application Activity' };
  }
  if (classUid >= 2001 && classUid <= 2023) {
    return { uid: OCSF.OcsfCategoryUid.DISCOVERY_ACTIVITY, name: 'Discovery Activity' };
  }
  if (classUid >= 3001 && classUid <= 3007) {
    return { uid: OCSF.OcsfCategoryUid.FINDINGS_ACTIVITY, name: 'Findings Activity' };
  }
  if (classUid >= 4001 && classUid <= 4006) {
    return { uid: OCSF.OcsfCategoryUid.IAM_ACTIVITY, name: 'IAM Activity' };
  }
  if (classUid >= 5001 && classUid <= 5014) {
    return { uid: OCSF.OcsfCategoryUid.NETWORK_ACTIVITY, name: 'Network Activity' };
  }
  if (classUid >= 6001 && classUid <= 6004) {
    return { uid: OCSF.OcsfCategoryUid.REMEDIATION_ACTIVITY, name: 'Remediation Activity' };
  }
  if (classUid >= 7001 && classUid <= 7002) {
    return { uid: OCSF.OcsfCategoryUid.UNMANNED_SYSTEMS_ACTIVITY, name: 'Unmanned Systems Activity' };
  }
  return { uid: OCSF.OcsfCategoryUid.UNKNOWN, name: 'Unknown' };
}

function generateUser(): OCSF.User {
  const users = ['Administrator', 'SYSTEM', 'Guest', 'Onur', 'StajDanismani', 'user123', 'network_admin'];
  const accountTypes = ['user', 'admin', 'system', 'guest'];
  const domains = ['LOCAL', 'WORKGROUP', 'DOMAIN.LOCAL'];
  const randomUser = getRandomArrayElement(users);
  return {
    name: randomUser,
    uid: `S-1-5-${Math.floor(Math.random() * 100)}-${Math.floor(Math.random() * 1000000000)}`,
    email_addr: `${randomUser.toLowerCase()}@${getRandomArrayElement(domains).toLowerCase()}`,
    account_type: getRandomArrayElement(accountTypes),
    account_type_id: getRandomEnum(OCSF.OcsfSeverityId),
    domain: getRandomArrayElement(domains),
    session: generateSession()
  };
}

function generateProcess(): OCSF.Process {
  const processes = ['explorer.exe', 'svchost.exe', 'chrome.exe', 'powershell.exe', 'cmd.exe', 'lsass.exe', 'winlogon.exe'];
  const randomProcess = getRandomArrayElement(processes);
  const exePaths = ['C:\\Windows\\System32\\', 'C:\\Program Files\\', 'C:\\Users\\Public\\'];
  const integrityLevels = ['Low', 'Medium', 'High', 'System'];
  return {
    pid: Math.floor(Math.random() * 65535),
    name: randomProcess,
    command_line: `${getRandomArrayElement(exePaths)}${randomProcess} -param ${Math.random().toFixed(2)}`,
    exe_path: `${getRandomArrayElement(exePaths)}${randomProcess}`,
    is_hidden: Math.random() > 0.9,
    is_system: Math.random() > 0.8,
    start_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 7), new Date()),
    integrity_level: getRandomArrayElement(integrityLevels),
    integrity_level_id: getRandomEnum(OCSF.OcsfSeverityId),
    uid: generateRandomGuid(),
    hash: generateHash(),
    args: [`-arg1`, `value${Math.floor(Math.random() * 10)}`],
    arg_count: 2
  };
}

function generateFile(): OCSF.File {
  const fileNames = ['document.docx', 'report.pdf', 'data.csv', 'secret.txt', 'image.jpg', 'malware.exe', 'config.sys'];
  const paths = ['C:\\Users\\Onur\\Documents\\', 'C:\\Temp\\', 'D:\\Work\\', 'C:\\Windows\\System32\\', '/var/log/', '/etc/'];
  const fileExtensions = ['docx', 'pdf', 'csv', 'txt', 'jpg', 'exe', 'sys'];
  const mimeTypes = ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/pdf', 'text/csv', 'text/plain', 'image/jpeg', 'application/x-msdownload', 'application/octet-stream'];

  const fileName = getRandomArrayElement(fileNames);
  const filePath = `${getRandomArrayElement(paths)}${fileName}`;
  const extension = fileName.split('.').pop();
  const mimeType = mimeTypes[fileExtensions.indexOf(extension || '')] || 'application/octet-stream';

  return {
    file_name: fileName,
    file_path: filePath,
    file_type: extension,
    file_size: Math.floor(Math.random() * 1024 * 1024 * 10),
    hash: generateHash(),
    extension: extension,
    create_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 30), new Date()),
    access_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 7), new Date()),
    modify_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 1), new Date()),
    mime_type: mimeType,
    is_hidden: Math.random() > 0.95,
    is_executable: extension === 'exe' || extension === 'sh',
    is_system: filePath.includes('System32') || filePath.includes('/etc/'),
    owner: generateUser(),
  };
}

function generateHash(): OCSF.Hash {
  return {
    md5: generateRandomHash('md5'),
    sha1: generateRandomHash('sha1'),
    sha256: generateRandomHash('sha256'),
  };
}

function generateDevice(): OCSF.Device {
  const osNames = ['Windows 11', 'Ubuntu', 'macOS Ventura', 'Windows Server 2019'];
  const hostnames = ['DESKTOP-ABCDEFG', 'SERVER-XYZ', 'LAPTOP-123', 'VM-DEV-01'];
  const deviceTypes = ['desktop', 'server', 'laptop', 'vm', 'mobile'];
  const randomOs = getRandomArrayElement(osNames);

  return {
    uid: generateRandomGuid(),
    name: getRandomArrayElement(hostnames),
    ip_address: generateRandomIp(),
    hostname: getRandomArrayElement(hostnames),
    mac_address: generateRandomMacAddress(),
    os: {
      name: randomOs,
      version: `${Math.floor(Math.random() * 5) + 10}.${Math.floor(Math.random() * 10)}`,
      build: `${Math.floor(Math.random() * 10000)}`,
    },
    location: generateLocation(),
    type: getRandomArrayElement(deviceTypes),
    type_id: getRandomEnum(OCSF.OcsfCategoryUid)
  };
}

function generateLocation(): OCSF.Location {
  const cities = ['Ankara', 'Istanbul', 'Izmir', 'Adana', 'Mersin'];
  const countries = ['Turkey', 'USA', 'Germany', 'UK'];
  const continents = ['Asia', 'Europe', 'North America'];
  const timezones = ['Europe/Istanbul', 'America/New_York', 'Europe/Berlin'];
  return {
    lat: parseFloat((Math.random() * 180 - 90).toFixed(6)),
    lon: parseFloat((Math.random() * 360 - 180).toFixed(6)),
    city: getRandomArrayElement(cities),
    country: getRandomArrayElement(countries),
    continent: getRandomArrayElement(continents),
    postal_code: Math.floor(10000 + Math.random() * 90000).toString(),
    region: 'Marmara',
    timezone: getRandomArrayElement(timezones)
  };
}

function generateActor(): OCSF.Actor {
  return {
    user: generateUser(),
    process: generateProcess(),
    device: generateDevice()
  };
}

function generateEndpoint(): OCSF.Endpoint {
  const interfaceNames = ['eth0', 'lo', 'Wi-Fi'];
  return {
    uid: generateRandomGuid(),
    ip_address: generateRandomIp(),
    name: getRandomArrayElement(['server-endpoint', 'client-endpoint']),
    port: generateRandomPort(),
    mac_address: generateRandomMacAddress(),
    hostname: getRandomArrayElement(['host1', 'host2', 'host3']),
    interface_name: getRandomArrayElement(interfaceNames)
  };
}

function generateHttpRequest(): OCSF.HttpRequest {
  const methods = ['GET', 'POST', 'PUT', 'DELETE'];
  const urls = ['/api/data', '/index.html', '/login', '/search'];
  return {
    method: getRandomArrayElement(methods),
    url: generateRandomUrl().url_string,
    user_agent: generateRandomUserAgent(),
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: Math.random() > 0.5 ? JSON.stringify({ key: 'value', id: Math.floor(Math.random() * 100) }) : undefined,
    version: 'HTTP/1.1',
    referrer: Math.random() > 0.5 ? generateRandomUrl().url_string : undefined,
    http_cookies: Math.random() > 0.5 ? 'sessionid=abc123; user=onur' : undefined,
    mime_type: 'application/json',
    params: { 'query': 'test', 'limit': '10' },
    size: Math.floor(Math.random() * 1000)
  };
}

function generateHttpResponse(): OCSF.HttpResponse {
  const statusCodes = [200, 400, 401, 403, 404, 500];
  const statusMessages = ['OK', 'Bad Request', 'Unauthorized', 'Forbidden', 'Not Found', 'Internal Server Error'];
  const statusCode = getRandomArrayElement(statusCodes);
  const statusMessage = statusMessages[statusCodes.indexOf(statusCode)];
  return {
    status_code: statusCode,
    status_message: statusMessage,
    headers: {
      'Content-Type': 'application/json',
      'Server': 'nginx'
    },
    body: Math.random() > 0.5 ? JSON.stringify({ status: 'success' }) : undefined,
    version: 'HTTP/1.1',
    mime_type: 'application/json',
    size: Math.floor(Math.random() * 2000)
  };
}

function generateTls(): OCSF.Tls {
  const protocols = ['TLSv1.2', 'TLSv1.3'];
  const ciphers = ['TLS_AES_256_GCM_SHA384', 'TLS_CHACHA20_POLY1305_SHA256'];
  const issuers = ['CN=Example CA, O=Example, C=US', 'CN=Another CA'];
  const subjects = ['CN=www.example.com', 'CN=api.test.org'];
  return {
    protocol_name: getRandomArrayElement(protocols),
    version: getRandomArrayElement(protocols),
    cipher: getRandomArrayElement(ciphers),
    issuer: getRandomArrayElement(issuers),
    subject: getRandomArrayElement(subjects),
    ja3_fingerprint: generateRandomHash('md5'),
    ja3s_fingerprint: generateRandomHash('md5'),
    negotiated_cipher_suite: getRandomArrayElement(ciphers),
    negotiated_protocol_version: getRandomArrayElement(protocols),
    server_certificate: generateCertificate()
  };
}

function generateWebResource(): OCSF.WebResource {
  const mimeTypes = ['text/html', 'application/json', 'image/png', 'application/javascript'];
  const contentTypes = ['text/html; charset=utf-8', 'application/json', 'image/png', 'application/javascript'];
  const responseCodes = [200, 301, 404, 500];
  const responseMessages = ['OK', 'Moved Permanently', 'Not Found', 'Internal Server Error'];

  const url = generateRandomUrl();
  const mimeType = getRandomArrayElement(mimeTypes);
  const contentType = getRandomArrayElement(contentTypes);
  const responseCode = getRandomArrayElement(responseCodes);
  const responseMessage = responseMessages[responseCodes.indexOf(responseCode)];

  return {
    url: url.url_string,
    mime_type: mimeType,
    content_type: contentType,
    response_code: responseCode,
    response_message: responseMessage,
    size: Math.floor(Math.random() * 50000),
    hash: generateHash(),
  };
}

function generateApi(): OCSF.Api {
  const apiNames = ['UserManagementAPI', 'ProductCatalogAPI', 'OrderProcessingAPI'];
  const operations = ['createUser', 'getProduct', 'placeOrder', 'deleteUser'];
  const methods = ['POST', 'GET', 'PUT', 'DELETE'];
  const serviceNames = ['AuthService', 'InventoryService', 'PaymentService'];
  const responseCodes = [200, 201, 400, 401, 500];
  const responseMessages = ['Success', 'Created', 'Bad Request', 'Unauthorized', 'Internal Server Error'];

  const apiName = getRandomArrayElement(apiNames);
  const operation = getRandomArrayElement(operations);
  const method = getRandomArrayElement(methods);
  const serviceName = getRandomArrayElement(serviceNames);
  const responseCode = getRandomArrayElement(responseCodes);
  const responseMessage = responseMessages[responseCodes.indexOf(responseCode)];

  return {
    name: apiName,
    version: `${Math.floor(Math.random() * 5) + 1}.0`,
    operation: operation,
    service_name: serviceName,
    method: method,
    parameters: {
      'param1': 'value1',
      'id': Math.floor(Math.random() * 1000)
    },
    response_code: responseCode,
    response_message: responseMessage
  };
}

function generateResource(): OCSF.Resource {
  const types = ['file', 'database', 'network', 'cloud_instance'];
  const regions = ['us-east-1', 'eu-west-1', 'ap-southeast-2'];
  return {
    name: getRandomArrayElement(['resource-name-1', 'resource-name-2']),
    uid: generateRandomGuid(),
    type: getRandomArrayElement(types),
    path: Math.random() > 0.5 ? '/path/to/resource' : undefined,
    region: Math.random() > 0.5 ? getRandomArrayElement(regions) : undefined
  };
}

function generateScan(): OCSF.Scan {
  const statuses = ['completed', 'failed', 'running', 'cancelled'];
  const names = ['Vulnerability Scan', 'Malware Scan', 'Compliance Scan'];
  return {
    scan_id: generateRandomGuid(),
    name: getRandomArrayElement(names),
    status: getRandomArrayElement(statuses),
    status_id: getRandomEnum(OCSF.ScanActivityId),
    start_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24), new Date()),
    end_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 23), new Date()),
    duration: Math.floor(Math.random() * 3600),
    num_detections: Math.floor(Math.random() * 50),
    num_files: Math.floor(Math.random() * 1000),
    num_skipped_items: Math.floor(Math.random() * 10),
    num_trusted_items: Math.floor(Math.random() * 500),
    total: Math.floor(Math.random() * 1000),
    policy: generatePolicy(),
    schedule_uid: generateRandomGuid()
  };
}

function generateApp(): OCSF.App {
  const appNames = ['MyApp', 'SecureBrowser', 'EmailClient'];
  const vendors = ['Microsoft', 'Google', 'Mozilla', 'CustomCorp'];
  return {
    name: getRandomArrayElement(appNames),
    uid: generateRandomGuid(),
    version: `${Math.floor(Math.random() * 5) + 1}.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 10)}`,
    vendor: getRandomArrayElement(vendors),
    install_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 365), new Date()),
    install_path: `C:\\Program Files\\${getRandomArrayElement(appNames)}`,
    hash: generateHash()
  };
}

function generateDatabase(): OCSF.Database {
  const dbNames = ['prod_db', 'dev_db', 'user_data'];
  const dbTypes = ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL Server'];
  const instanceNames = ['instance1', 'instance2', 'main_instance'];
  return {
    name: getRandomArrayElement(dbNames),
    uid: generateRandomGuid(),
    type: getRandomArrayElement(dbTypes),
    version: `${Math.floor(Math.random() * 10) + 1}.${Math.floor(Math.random() * 10)}`,
    instance_name: getRandomArrayElement(instanceNames),
    port: Math.floor(Math.random() * (65535 - 1024 + 1)) + 1024
  };
}

function generateDatabucket(): OCSF.Databucket {
  const bucketNames = ['logs-bucket', 'images-storage', 'backups'];
  const types = ['S3', 'AzureBlob', 'GCS'];
  const regions = ['us-east-1', 'eu-west-1'];
  return {
    name: getRandomArrayElement(bucketNames),
    uid: generateRandomGuid(),
    type: getRandomArrayElement(types),
    region: getRandomArrayElement(regions),
    url: `https://${getRandomArrayElement(bucketNames)}.s3.${getRandomArrayElement(regions)}.amazonaws.com`
  };
}

function generateTable(): OCSF.Table {
  const tableNames = ['users', 'products', 'orders', 'logs'];
  const dbNames = ['prod_db', 'dev_db'];
  return {
    name: getRandomArrayElement(tableNames),
    uid: generateRandomGuid(),
    database_name: getRandomArrayElement(dbNames),
    row_count: Math.floor(Math.random() * 100000)
  };
}

function generateQueryInfo(): OCSF.QueryInfo {
  const queryTypes = ['SQL', 'NoSQL', 'Graph', 'Custom'];
  return {
    query: getRandomArrayElement(['SELECT * FROM users WHERE id = 1;', 'db.collection.find({"status": "active"})']),
    query_type: getRandomArrayElement(queryTypes),
    query_type_id: getRandomEnum(OCSF.DatastoreTypeID),
    query_parameters: { 'param': 'value', 'limit': Math.floor(Math.random() * 100) }
  };
}

function generateFolder(): OCSF.Folder {
  const folderNames = ['Documents', 'Downloads', 'Pictures', 'Temp'];
  const paths = ['C:\\Users\\Onur\\', '/home/user/', '/var/log/'];
  return {
    name: getRandomArrayElement(folderNames),
    path: getRandomArrayElement(paths) + getRandomArrayElement(folderNames),
    create_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 365), new Date()),
    access_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 7), new Date()),
    modify_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 1), new Date()),
    file_count: Math.floor(Math.random() * 1000),
    subfolder_count: Math.floor(Math.random() * 20)
  };
}

function generateGroup(): OCSF.Group {
  const groupNames = ['Administrators', 'Users', 'Developers', 'Guests'];
  const privileges = ['read', 'write', 'execute', 'admin'];
  return {
    name: getRandomArrayElement(groupNames),
    uid: generateRandomGuid(),
    privileges: Math.random() > 0.5 ? [getRandomArrayElement(privileges), getRandomArrayElement(privileges)] : [getRandomArrayElement(privileges)],
    description: `Group for ${getRandomArrayElement(groupNames)}`,
    is_admin: Math.random() > 0.7
  };
}

function generateCloud(): OCSF.Cloud {
  const providers = ['AWS', 'Azure', 'GCP'];
  const regions = ['us-east-1', 'eu-west-1', 'ap-southeast-2'];
  const zones = ['a', 'b', 'c'];
  return {
    provider: getRandomArrayElement(providers),
    region: getRandomArrayElement(regions),
    account_uid: `acc-${Math.floor(Math.random() * 1000000000)}`,
    project_uid: `proj-${Math.floor(Math.random() * 1000000000)}`,
    organization_uid: `org-${Math.floor(Math.random() * 1000000000)}`,
    resource_uid: generateRandomGuid(),
    zone: getRandomArrayElement(zones)
  };
}

function generateContainer(): OCSF.Container {
  const names = ['nginx-container', 'app-container', 'db-container'];
  const imageNames = ['nginx:latest', 'node:16', 'mongo:latest'];
  const statuses = ['running', 'exited', 'paused'];
  return {
    name: getRandomArrayElement(names),
    uid: generateRandomGuid(),
    image_name: getRandomArrayElement(imageNames),
    image_uid: generateRandomGuid(),
    command_line: `docker run ${getRandomArrayElement(imageNames)}`,
    start_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 7), new Date()),
    status: getRandomArrayElement(statuses),
    status_id: getRandomEnum(OCSF.OcsfSeverityId),
    labels: { 'env': 'dev', 'service': 'web' }
  };
}

function generateIdp(): OCSF.Idp {
  const names = ['Okta', 'Azure AD', 'Auth0'];
  const types = ['SAML', 'OAuth', 'OpenID Connect'];
  return {
    name: getRandomArrayElement(names),
    uid: generateRandomGuid(),
    type: getRandomArrayElement(types),
    url: `https://${getRandomArrayElement(names).toLowerCase()}.com/auth`
  };
}

function generateAssessment(): OCSF.Assessment {
  const names = ['Security Audit', 'Penetration Test', 'Vulnerability Assessment'];
  const statuses = ['completed', 'in_progress', 'failed'];
  return {
    name: getRandomArrayElement(names),
    status: getRandomArrayElement(statuses),
    status_id: getRandomEnum(OCSF.OcsfSeverityId),
    description: 'A security assessment was performed.',
    score: Math.floor(Math.random() * 100),
    max_score: 100,
    start_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 14), new Date()),
    end_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 7), new Date())
  };
}

function generateCisBenchmarkResult(): OCSF.CisBenchmarkResult {
  const benchmarks = ['CIS Windows Server 2019 Benchmark', 'CIS Ubuntu Linux 20.04 LTS Benchmark'];
  const profiles = ['Level 1', 'Level 2'];
  const results = ['passed', 'failed', 'skipped'];
  return {
    benchmark_name: getRandomArrayElement(benchmarks),
    score: parseFloat((Math.random() * 100).toFixed(2)),
    profile: getRandomArrayElement(profiles),
    result: getRandomArrayElement(results),
    result_id: getRandomEnum(OCSF.OcsfSeverityId),
    description: 'CIS benchmark control check result.',
    control_id: `1.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 10)}`
  };
}

function generatePeripheralDevice(): OCSF.PeripheralDevice {
  const types = ['USB', 'Keyboard', 'Mouse', 'Printer'];
  const vendors = ['Logitech', 'HP', 'Dell', 'Kingston'];
  const models = ['Model A', 'Model B', 'Model C'];
  const connectionTypes = ['USB', 'Bluetooth', 'Network'];
  return {
    name: getRandomArrayElement(types) + ' Device',
    uid: generateRandomGuid(),
    type: getRandomArrayElement(types),
    vendor: getRandomArrayElement(vendors),
    model: getRandomArrayElement(models),
    serial_number: `SN-${Math.floor(Math.random() * 1000000)}`,
    connection_type: getRandomArrayElement(connectionTypes),
    connection_type_id: getRandomEnum(OCSF.OcsfSeverityId)
  };
}

function generateService(): OCSF.Service {
  const names = ['Windows Update', 'Print Spooler', 'SQL Server (MSSQLSERVER)'];
  const statuses = ['running', 'stopped', 'paused'];
  const startTypes = ['auto', 'manual', 'disabled'];
  const states = ['Running', 'Stopped'];
  return {
    name: getRandomArrayElement(names),
    uid: generateRandomGuid(),
    status: getRandomArrayElement(statuses),
    description: `Service for ${getRandomArrayElement(names)}`,
    display_name: getRandomArrayElement(names),
    start_type: getRandomArrayElement(startTypes),
    state: getRandomArrayElement(states),
    path: `C:\\Windows\\System32\\${getRandomArrayElement(names).replace(/ /g, '')}.exe`
  };
}

function generateNetworkInterface(): OCSF.NetworkInterface {
  const names = ['Ethernet', 'Wi-Fi', 'Loopback'];
  return {
    name: getRandomArrayElement(names),
    mac_address: generateRandomMacAddress(),
    ip_addresses: [generateRandomIp(), generateRandomIp()],
    is_up: Math.random() > 0.1,
    speed: Math.floor(Math.random() * 1000) + 100,
    mtu: 1500,
    rx_bytes: Math.floor(Math.random() * 1000000000),
    tx_bytes: Math.floor(Math.random() * 1000000000)
  };
}

function generateOsint(): OCSF.Osint {
  const feedNames = ['VirusTotal', 'AlienVault OTX', 'ThreatConnect'];
  const indicatorTypes = ['IPv4', 'Domain', 'Hash'];
  const indicatorValues = [generateRandomIp(), 'malicious.com', generateRandomHash('sha256')];
  return {
    feed_name: getRandomArrayElement(feedNames),
    threat_intelligence: {
      'malicious': Math.random() > 0.5,
      'score': Math.floor(Math.random() * 10)
    },
    malware_families: Math.random() > 0.5 ? ['ransomware', 'trojan'] : ['spyware'],
    indicator_type: getRandomArrayElement(indicatorTypes),
    indicator_value: getRandomArrayElement(indicatorValues),
    last_update_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 7), new Date())
  };
}

function generateKbArticle(): OCSF.KbArticle {
  const titles = ['Security Update for Windows', 'How to fix network issues'];
  const descriptions = ['This update addresses security vulnerabilities.', 'Steps to troubleshoot common network problems.'];
  return {
    id: `KB${Math.floor(Math.random() * 1000000)}`,
    url: `https://support.microsoft.com/kb/${Math.floor(Math.random() * 1000000)}`,
    title: getRandomArrayElement(titles),
    description: getRandomArrayElement(descriptions),
    publish_date: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 365), new Date())
  };
}

function generateStartupItem(): OCSF.StartupItem {
  const names = ['OneDrive', 'Skype', 'MalwareScanner'];
  const paths = ['C:\\Users\\User\\AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup\\', 'HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run\\'];
  const types = ['Registry', 'Folder'];
  return {
    name: getRandomArrayElement(names),
    path: getRandomArrayElement(paths) + getRandomArrayElement(names) + '.lnk',
    type: getRandomArrayElement(types),
    type_id: getRandomEnum(OCSF.OcsfSeverityId),
    command_line: `"${getRandomArrayElement(paths)}${getRandomArrayElement(names)}.exe" /autostart`,
    user: generateUser()
  };
}

function generateSession(): OCSF.Session {
  const logonTypes = ['Interactive', 'RemoteInteractive', 'Network'];
  const protocols = ['RDP', 'SSH', 'SMB'];
  return {
    uid: generateRandomGuid(),
    start_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 2), new Date()),
    end_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 1), new Date()),
    is_interactive: Math.random() > 0.5,
    is_remote: Math.random() > 0.5,
    logon_id: `0x${Math.floor(Math.random() * 0xFFFFFF).toString(16)}`,
    logon_type: getRandomArrayElement(logonTypes),
    logon_type_id: getRandomEnum(OCSF.AuthenticationActivityId),
    protocol_name: getRandomArrayElement(protocols),
    duration: Math.floor(Math.random() * 7200)
  };
}

function generatePackage(): OCSF.Package {
  const names = ['Node.js', 'Python', 'Docker Desktop'];
  const versions = ['16.14.0', '3.9.7', '4.10.0'];
  const vendors = ['Node.js Foundation', 'Python Software Foundation', 'Docker Inc.'];
  const architectures = ['x64', 'arm64'];
  return {
    name: getRandomArrayElement(names),
    version: getRandomArrayElement(versions),
    vendor: getRandomArrayElement(vendors),
    install_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 365), new Date()),
    install_path: `C:\\Program Files\\${getRandomArrayElement(names)}`,
    hash: generateHash(),
    architecture: getRandomArrayElement(architectures)
  };
}

function generateProduct(): OCSF.Product {
  const names = ['Windows Defender', 'Google Chrome', 'Microsoft Office'];
  const vendors = ['Microsoft', 'Google'];
  const families = ['Antivirus', 'Browser', 'Productivity Suite'];
  return {
    name: getRandomArrayElement(names),
    vendor: getRandomArrayElement(vendors),
    version: `${Math.floor(Math.random() * 10) + 1}.${Math.floor(Math.random() * 10)}`,
    uid: generateRandomGuid(),
    family: getRandomArrayElement(families)
  };
}

function generateSbom(): OCSF.Sbom {
  const formats = ['SPDX', 'CycloneDX'];
  const contents = [
    JSON.stringify({ spdxVersion: 'SPDX-2.3', data: '...' }),
    JSON.stringify({ bomFormat: 'CycloneDX', specVersion: '1.4', data: '...' })
  ];
  return {
    format: getRandomArrayElement(formats),
    content: getRandomArrayElement(contents),
    hash: generateHash()
  };
}

function generateAnalytic(): OCSF.Analytic {
  const names = ['Anomaly Detection', 'Threat Hunter', 'Behavioral Analytics'];
  const descriptions = ['Detects unusual patterns.', 'Identifies advanced threats.'];
  const types = ['ML', 'Rule-based', 'Signature-based'];
  return {
    name: getRandomArrayElement(names),
    uid: generateRandomGuid(),
    description: getRandomArrayElement(descriptions),
    type: getRandomArrayElement(types),
    type_id: getRandomEnum(OCSF.OcsfSeverityId),
    version: `${Math.floor(Math.random() * 3) + 1}.0`
  };
}

function generateAttack(): OCSF.Attack {
  const techniques = ['T1059.003 - Command and Scripting Interpreter: Windows Command Shell', 'T1003.001 - OS Credential Dumping: LSASS Memory'];
  const tactics = ['Execution', 'Credential Access'];
  return {
    technique: getRandomArrayElement(techniques),
    tactic: getRandomArrayElement(tactics),
    technique_id: `T${Math.floor(Math.random() * 10000)}`,
    tactic_id: `TA${Math.floor(Math.random() * 1000)}`
  };
}

function generateCisCsc(): OCSF.CisCsc {
  const controlIds = ['CSC 1', 'CSC 2', 'CSC 3'];
  const descriptions = ['Inventory and Control of Hardware Assets', 'Secure Configuration for Hardware and Software'];
  const versions = ['7.1', '8.0'];
  const statuses = ['compliant', 'non-compliant'];
  return {
    control_id: getRandomArrayElement(controlIds),
    description: getRandomArrayElement(descriptions),
    version: getRandomArrayElement(versions),
    status: getRandomArrayElement(statuses),
    status_id: getRandomEnum(OCSF.OcsfSeverityId)
  };
}

function generateCompliance(): OCSF.Compliance {
  const standards = ['GDPR', 'HIPAA', 'PCI DSS'];
  const controls = ['Data Protection', 'Access Control', 'Logging and Monitoring'];
  const statuses = ['compliant', 'non-compliant'];
  return {
    standard: getRandomArrayElement(standards),
    control: getRandomArrayElement(controls),
    status: getRandomArrayElement(statuses),
    status_id: getRandomEnum(OCSF.OcsfSeverityId),
    description: 'Compliance check result.',
    requirement: 'All data must be encrypted at rest.'
  };
}

function generateDataSource(): OCSF.DataSource {
  const names = ['Endpoint Logs', 'Network Flow', 'CloudTrail'];
  const types = ['Agent', 'Network Tap', 'Cloud API'];
  return {
    name: getRandomArrayElement(names),
    type: getRandomArrayElement(types),
    uid: generateRandomGuid(),
    ingestion_time: generateRandomDate(new Date(Date.now() - 3600 * 1000), new Date())
  };
}

function generateEvidence(): OCSF.Evidence {
  const types = ['file_hash', 'process_dump', 'network_traffic'];
  const descriptions = ['Hash of suspicious file', 'Memory dump of malicious process'];
  return {
    uid: generateRandomGuid(),
    type: getRandomArrayElement(types),
    type_id: getRandomEnum(OCSF.OcsfSeverityId),
    description: getRandomArrayElement(descriptions),
    content: Math.random() > 0.5 ? btoa('sample evidence data') : undefined,
    file: Math.random() > 0.5 ? generateFile() : undefined,
    process: Math.random() > 0.5 ? generateProcess() : undefined,
    url: Math.random() > 0.5 ? generateRandomUrl() : undefined,
    device: Math.random() > 0.5 ? generateDevice() : undefined
  };
}

function generateFindingInfo(): OCSF.FindingInfo {
  const findingNames = ['Malware Detected', 'Unauthorized Access Attempt', 'Vulnerable Software'];
  const findingTypes = ['malware', 'access_violation', 'vulnerability'];
  const remediationSteps = ['Quarantine file', 'Block IP', 'Patch software'];
  return {
    finding_name: getRandomArrayElement(findingNames),
    finding_type: getRandomArrayElement(findingTypes),
    finding_type_id: getRandomEnum(OCSF.OcsfSeverityId),
    description: 'Details about the security finding.',
    remediation_steps: [getRandomArrayElement(remediationSteps), getRandomArrayElement(remediationSteps)],
    related_events: []
  };
}

function generateImpact(): OCSF.Impact {
  const names = ['Data Loss', 'Service Disruption', 'Reputational Damage'];
  const descriptions = ['Sensitive data was exfiltrated.', 'Application became unavailable.'];
  return {
    name: getRandomArrayElement(names),
    uid: getRandomEnum(OCSF.OcsfSeverityId),
    description: getRandomArrayElement(descriptions)
  };
}

function generateKillChain(): OCSF.KillChain {
  const phases = ['Reconnaissance', 'Weaponization', 'Delivery', 'Exploitation', 'Installation', 'Command and Control', 'Actions on Objectives'];
  return {
    phase: getRandomArrayElement(phases),
    phase_id: Math.floor(Math.random() * phases.length) + 1
  };
}

function generateMalware(): OCSF.Malware {
  const names = ['WannaCry', 'NotPetya', 'Ryuk'];
  const types = ['ransomware', 'worm', 'trojan'];
  const families = ['WannaCry', 'Petya', 'Ryuk'];
  return {
    name: getRandomArrayElement(names),
    type: getRandomArrayElement(types),
    type_id: getRandomEnum(OCSF.OcsfSeverityId),
    family: getRandomArrayElement(families),
    hash: generateHash(),
    path: 'C:\\malware\\malware.exe',
    is_packed: Math.random() > 0.5,
    signatures: ['sig1', 'sig2']
  };
}

function generateNist(): OCSF.Nist {
  const controlIds = ['NIST SP 800-53 AC-2', 'NIST SP 800-53 AU-6'];
  const versions = ['Rev. 4', 'Rev. 5'];
  const descriptions = ['Account Management', 'Audit Review, Analysis, and Reporting'];
  return {
    control_id: getRandomArrayElement(controlIds),
    version: getRandomArrayElement(versions),
    description: getRandomArrayElement(descriptions)
  };
}

function generateVulnerability(): OCSF.Vulnerability {
  const cveIds = ['CVE-2023-1234', 'CVE-2023-5678'];
  const descriptions = ['Buffer overflow vulnerability', 'SQL injection vulnerability'];
  const severities = ['Low', 'Medium', 'High', 'Critical'];
  return {
    cve_id: getRandomArrayElement(cveIds),
    cvss_score: parseFloat((Math.random() * 10).toFixed(1)),
    description: getRandomArrayElement(descriptions),
    severity: getRandomArrayElement(severities),
    severity_id: getRandomEnum(OCSF.OcsfSeverityId),
    exploit_available: Math.random() > 0.5,
    patch_available: Math.random() > 0.5,
    references: ['http://example.com/cve'],
    epss_score: parseFloat((Math.random() * 0.99).toFixed(4))
  };
}

function generateRemediation(): OCSF.Remediation {
  const descriptions = ['Quarantine infected file', 'Block malicious IP'];
  const steps = ['Step 1: Identify threat', 'Step 2: Isolate host'];
  const names = ['File Quarantine', 'Network Block'];
  const statuses = ['applied', 'pending', 'failed'];
  return {
    description: getRandomArrayElement(descriptions),
    steps: [getRandomArrayElement(steps), getRandomArrayElement(steps)],
    name: getRandomArrayElement(names),
    uid: generateRandomGuid(),
    status: getRandomArrayElement(statuses),
    status_id: getRandomEnum(OCSF.RemediationStatusId),
    start_time: generateRandomDate(new Date(Date.now() - 3600 * 1000), new Date()),
    end_time: generateRandomDate(new Date(Date.now()), new Date()),
    applied_by: generateUser()
  };
}

function generateAnomalyAnalysis(): OCSF.AnomalyAnalysis {
  return {
    baseline_info: 'Normal user behavior',
    deviation_info: 'Unusual login time',
    score: parseFloat((Math.random() * 100).toFixed(2)),
    threshold: 70,
    is_anomalous: Math.random() > 0.5,
    anomaly_score: parseFloat((Math.random() * 1).toFixed(4))
  };
}

function generateMalwareScanInfo(): OCSF.MalwareScanInfo {
  const statuses = ['completed', 'failed'];
  const results = ['clean', 'infected'];
  return {
    scan_id: generateRandomGuid(),
    scan_time: generateRandomDate(new Date(Date.now() - 3600 * 1000), new Date()),
    status: getRandomArrayElement(statuses),
    status_id: getRandomEnum(OCSF.ScanActivityId),
    result: getRandomArrayElement(results),
    result_id: getRandomEnum(OCSF.ScanActivityId),
    detections: Math.random() > 0.5 ? ['EICAR-Test-File'] : [],
    num_infected_files: Math.random() > 0.5 ? 1 : 0
  };
}

function generateRiskDetails(): OCSF.RiskDetails {
  const levels = ['Low', 'Medium', 'High', 'Critical'];
  const factors = ['Sensitive Data', 'Publicly Accessible', 'Exploitable'];
  return {
    score: Math.floor(Math.random() * 100),
    level: getRandomArrayElement(levels),
    level_id: getRandomEnum(OCSF.OcsfSeverityId),
    description: 'Details about the calculated risk.',
    factors: [getRandomArrayElement(factors), getRandomArrayElement(factors)]
  };
}

function generateDataSecurity(): OCSF.DataSecurity {
  const classifications = ['Confidential', 'Internal', 'Public'];
  const sensitiveDataTypes = ['PII', 'Financial', 'Health'];
  const dataLocations = ['Cloud Storage', 'On-premise Database'];
  return {
    classification: getRandomArrayElement(classifications),
    sensitive_data_type: [getRandomArrayElement(sensitiveDataTypes), getRandomArrayElement(sensitiveDataTypes)],
    data_volume: Math.floor(Math.random() * 1000000),
    data_location: getRandomArrayElement(dataLocations),
    is_encrypted: Math.random() > 0.5
  };
}

function generateTicket(): OCSF.Ticket {
  const statuses = ['Open', 'Closed', 'In Progress'];
  const priorities = ['Low', 'Medium', 'High', 'Critical'];
  return {
    ticket_id: `TICKET-${Math.floor(Math.random() * 10000)}`,
    url: `https://jira.example.com/browse/TICKET-${Math.floor(Math.random() * 10000)}`,
    status: getRandomArrayElement(statuses),
    status_id: getRandomEnum(OCSF.IncidentFindingStatusId),
    priority: getRandomArrayElement(priorities),
    priority_id: getRandomEnum(OCSF.OcsfSeverityId),
    assignee: generateUser(),
    created_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 7), new Date()),
    updated_time: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 1), new Date()),
    description: 'Issue description for the ticket.'
  };
}

function generatePolicy(): OCSF.Policy {
  const names = ['Access Control Policy', 'Data Retention Policy', 'Firewall Policy'];
  const descriptions = ['Defines who can access what.', 'Rules for data storage duration.'];
  const rules = ['Allow all traffic', 'Deny unauthorized access'];
  return {
    name: getRandomArrayElement(names),
    uid: generateRandomGuid(),
    description: getRandomArrayElement(descriptions),
    rules: [getRandomArrayElement(rules), getRandomArrayElement(rules)],
    version: `${Math.floor(Math.random() * 5) + 1}.0`,
    is_active: Math.random() > 0.2
  };
}

function generateAuthFactor(): OCSF.AuthFactor {
  const types = ['password', 'otp', 'biometric', 'certificate'];
  const statuses = ['success', 'failure'];
  return {
    type: getRandomArrayElement(types),
    type_id: getRandomEnum(OCSF.OcsfSeverityId),
    status: getRandomArrayElement(statuses),
    status_id: getRandomEnum(OCSF.OcsfSeverityId)
  };
}

function generateCertificate(): OCSF.Certificate {
  const issuers = ['CN=Example CA, O=Example, C=US', 'CN=Another CA'];
  const subjects = ['CN=www.example.com', 'CN=api.test.org'];
  const algorithms = ['RSA', 'ECC'];
  return {
    fingerprint: generateRandomHash('sha256'),
    subject: getRandomArrayElement(subjects),
    issuer: getRandomArrayElement(issuers),
    serial_number: Math.floor(Math.random() * 1000000000).toString(),
    valid_from: generateRandomDate(new Date(Date.now() - 3600 * 1000 * 24 * 365), new Date()),
    valid_until: generateRandomDate(new Date(Date.now() + 3600 * 1000 * 24 * 365), new Date(Date.now() + 3600 * 1000 * 24 * 730)),
    algorithm: getRandomArrayElement(algorithms),
    key_size: Math.random() > 0.5 ? 2048 : 4096,
    is_valid: Math.random() > 0.1
  };
}

function generateEntity(): OCSF.Entity {
  const names = ['Server A', 'User X', 'Application Y'];
  const types = ['device', 'user', 'application'];
  const descriptions = ['A server in the data center.', 'An active user account.'];
  return {
    name: getRandomArrayElement(names),
    uid: generateRandomGuid(),
    type: getRandomArrayElement(types),
    description: getRandomArrayElement(descriptions),
    attributes: { 'env': 'prod', 'owner': 'security_team' }
  };
}

function generateJa4Fingerprint(): OCSF.Ja4Fingerprint {
  const os = ['Windows', 'Linux', 'macOS'];
  const browsers = ['Chrome', 'Firefox', 'Edge'];
  return {
    hash: generateRandomHash('md5'),
    version: '1.0',
    os: getRandomArrayElement(os),
    browser: getRandomArrayElement(browsers)
  };
}

function generateProxy(): OCSF.Proxy {
  const names = ['Web Proxy', 'SOCKS Proxy'];
  const types = ['HTTP', 'SOCKS'];
  const vendors = ['Squid', 'Nginx', 'Custom'];
  return {
    name: getRandomArrayElement(names),
    type: getRandomArrayElement(types),
    ip_address: generateRandomIp(),
    port: generateRandomPort(),
    vendor: getRandomArrayElement(vendors),
    version: `${Math.floor(Math.random() * 5) + 1}.0`
  };
}

function generateTraffic(): OCSF.Traffic {
  return {
    rx_bytes: Math.floor(Math.random() * 1000000000),
    tx_bytes: Math.floor(Math.random() * 1000000000),
    total_bytes: Math.floor(Math.random() * 2000000000),
    rx_packets: Math.floor(Math.random() * 1000000),
    tx_packets: Math.floor(Math.random() * 1000000),
    total_packets: Math.floor(Math.random() * 2000000)
  };
}

function generateDnsAnswer(): OCSF.DnsAnswer {
  const rrTypes = ['A', 'AAAA', 'MX', 'NS', 'CNAME'];
  const rdata = [generateRandomIp(), 'mail.example.com', 'ns1.example.com', 'alias.example.com'];
  return {
    rr_type: getRandomArrayElement(rrTypes),
    rr_type_id: getRandomEnum(OCSF.DnsRcodeId),
    rdata: getRandomArrayElement(rdata),
    ttl: Math.floor(Math.random() * 3600)
  };
}

function generateDnsQuery(): OCSF.DnsQuery {
  const queryNames = ['www.example.com', 'api.test.org', 'internal.network'];
  const queryTypes = ['A', 'AAAA', 'MX'];
  return {
    query_name: getRandomArrayElement(queryNames),
    query_type: getRandomArrayElement(queryTypes),
    query_type_id: getRandomEnum(OCSF.DnsRcodeId)
  };
}

function generateEmail(): OCSF.Email {
  const subjects = ['Important Security Alert', 'Meeting Invitation', 'Newsletter'];
  const bodies = ['Dear user, your account has been accessed from a new device.', 'Please find the meeting details attached.'];
  return {
    from_address: [generateRandomEmailAddress()],
    to_address: [generateRandomEmailAddress(), generateRandomEmailAddress()],
    subject: getRandomArrayElement(subjects),
    files: Math.random() > 0.7 ? [generateFile()] : undefined,
    urls: Math.random() > 0.7 ? [generateRandomUrl()] : undefined,
    body: getRandomArrayElement(bodies),
    size: Math.floor(Math.random() * 100000),
    is_html: Math.random() > 0.5,
    send_time: generateRandomDate(new Date(Date.now() - 3600 * 1000), new Date()),
    received_time: generateRandomDate(new Date(Date.now() - 3600 * 1000), new Date())
  };
}

function generateEmailAuth(): OCSF.EmailAuth {
  const results = ['pass', 'fail', 'softfail', 'none'];
  return {
    spf_result: getRandomArrayElement(results),
    dkim_result: getRandomArrayElement(results),
    dmarc_result: getRandomArrayElement(results)
  };
}

function generateNtp(): OCSF.Ntp {
  const versions = ['v3', 'v4'];
  return {
    delay: parseFloat((Math.random() * 100).toFixed(3)),
    dispersion: parseFloat((Math.random() * 50).toFixed(3)),
    precision: parseFloat((Math.random() * 0.1).toFixed(6)),
    stratum: Math.floor(Math.random() * 16),
    stratum_id: getRandomEnum(OCSF.NtpActivityId),
    version: getRandomArrayElement(versions),
    root_delay: parseFloat((Math.random() * 1000).toFixed(3)),
    root_dispersion: parseFloat((Math.random() * 1000).toFixed(3)),
    reference_id: generateRandomIp()
  };
}

function generateRdpCapabilities(): OCSF.RdpCapabilities {
  return {
    display_flags: Math.floor(Math.random() * 0xFF),
    desktop_width: getRandomArrayElement([1024, 1280, 1920]),
    desktop_height: getRandomArrayElement([768, 800, 1080]),
    color_depth: getRandomArrayElement([16, 24, 32])
  };
}

function generateRdpKeyboardInfo(): OCSF.RdpKeyboardInfo {
  return {
    keyboard_layout: Math.floor(Math.random() * 1000),
    keyboard_type: Math.floor(Math.random() * 10),
    keyboard_subtype: Math.floor(Math.random() * 10),
    keyboard_function_keys: Math.floor(Math.random() * 20)
  };
}

function generateRdpRemoteDisplay(): OCSF.RdpRemoteDisplay {
  return {
    width: getRandomArrayElement([1024, 1280, 1920]),
    height: getRandomArrayElement([768, 800, 1080]),
    color_depth: getRandomArrayElement([16, 24, 32])
  };
}

function generateRdpRequest(): OCSF.RdpRequest {
  const clientNames = ['mstsc.exe', 'FreeRDP'];
  return {
    client_build: Math.floor(Math.random() * 10000),
    client_name: getRandomArrayElement(clientNames),
    client_address: generateRandomIp(),
    client_version: `6.3.${Math.floor(Math.random() * 10000)}`
  };
}

function generateRdpResponse(): OCSF.RdpResponse {
  return {
    server_build: Math.floor(Math.random() * 10000),
    server_address: generateRandomIp(),
    server_version: `6.3.${Math.floor(Math.random() * 10000)}`
  };
}

function generateSmbDceRpc(): OCSF.SmbDceRpc {
  const operations = ['NetrShareEnum', 'NetrWkstaUserGetInfo'];
  const functionNames = ['EnumShares', 'GetUserInformation'];
  return {
    operation: getRandomArrayElement(operations),
    function_name: getRandomArrayElement(functionNames),
    uuid: generateRandomGuid(),
    opnum: Math.floor(Math.random() * 20)
  };
}

function generateSshClientHassh(): OCSF.SshClientHassh {
  const versions = ['SSH-2.0-OpenSSH_8.2p1', 'SSH-2.0-PuTTY_Release_0.74'];
  const os = ['Linux', 'Windows'];
  return {
    fingerprint: generateRandomHash('md5'),
    version: getRandomArrayElement(versions),
    os: getRandomArrayElement(os),
    client_string: getRandomArrayElement(versions)
  };
}

function generateSshServerHassh(): OCSF.SshServerHassh {
  const versions = ['SSH-2.0-OpenSSH_8.2', 'SSH-2.0-dropbear_2020.81'];
  const os = ['Linux', 'FreeBSD'];
  return {
    fingerprint: generateRandomHash('md5'),
    version: getRandomArrayElement(versions),
    os: getRandomArrayElement(os),
    server_string: getRandomArrayElement(versions)
  };
}

function generateTunnelInterface(): OCSF.TunnelInterface {
  const names = ['tun0', 'vpn_if'];
  const types = ['VPN', 'GRE'];
  const statuses = ['up', 'down'];
  return {
    name: getRandomArrayElement(names),
    ip_address: generateRandomIp(),
    mac_address: generateRandomMacAddress(),
    type: getRandomArrayElement(types),
    status: getRandomArrayElement(statuses)
  };
}

function generateCountermeasure(): OCSF.Countermeasure {
  const names = ['Endpoint Isolation', 'IP Block', 'User Account Lockout'];
  const descriptions = ['Isolates the compromised endpoint.', 'Blocks traffic from a malicious IP.'];
  const types = ['network', 'endpoint', 'identity'];
  const statuses = ['applied', 'failed', 'pending'];
  return {
    name: getRandomArrayElement(names),
    uid: generateRandomGuid(),
    description: getRandomArrayElement(descriptions),
    type: getRandomArrayElement(types),
    type_id: getRandomEnum(OCSF.OcsfSeverityId),
    status: getRandomArrayElement(statuses),
    status_id: getRandomEnum(OCSF.RemediationStatusId),
    applied_time: generateRandomDate(new Date(Date.now() - 3600 * 1000), new Date())
  };
}

function generateRemediationScan(): OCSF.RemediationScan {
  const names = ['Post-Remediation Scan', 'Compliance Re-scan'];
  const statuses = ['completed', 'failed', 'running'];
  return {
    scan_id: generateRandomGuid(),
    name: getRandomArrayElement(names),
    status: getRandomArrayElement(statuses),
    status_id: getRandomEnum(OCSF.ScanActivityId),
    start_time: generateRandomDate(new Date(Date.now() - 3600 * 1000), new Date()),
    end_time: generateRandomDate(new Date(Date.now()), new Date()),
    num_items_scanned: Math.floor(Math.random() * 1000),
    num_items_remediated: Math.floor(Math.random() * 100)
  };
}

function generateUnmannedAerialSystem(): OCSF.UnmannedAerialSystem {
  const types = ['drone', 'UAV'];
  const manufacturers = ['DJI', 'Parrot', 'Skydio'];
  const models = ['Mavic 2 Pro', 'Anafi', 'X2'];
  return {
    uid: generateRandomGuid(),
    name: getRandomArrayElement(['Drone-1', 'UAS-Alpha']),
    type: getRandomArrayElement(types),
    serial_number: `UAS-SN-${Math.floor(Math.random() * 100000)}`,
    manufacturer: getRandomArrayElement(manufacturers),
    model: getRandomArrayElement(models),
    firmware_version: `${Math.floor(Math.random() * 5) + 1}.${Math.floor(Math.random() * 10)}`
  };
}

function generateUnmannedSystemOperatingArea(): OCSF.UnmannedSystemOperatingArea {
  const names = ['Restricted Zone A', 'Flight Path 1'];
  return {
    name: getRandomArrayElement(names),
    uid: generateRandomGuid(),
    location: generateLocation(),
    radius: Math.floor(Math.random() * 1000) + 100
  };
}

function generateUnmannedSystemOperator(): OCSF.UnmannedSystemOperator {
  const names = ['John Doe', 'Jane Smith'];
  const organizations = ['Security Ops', 'Logistics Dept'];
  return {
    name: getRandomArrayElement(names),
    uid: generateRandomGuid(),
    email_addr: generateRandomEmailAddress(),
    organization: getRandomArrayElement(organizations)
  };
}

function generateAircraft(): OCSF.Aircraft {
  const tailNumbers = ['N123AB', 'G-CDEF', 'TC-GHI'];
  const callSigns = ['Flight123', 'AlphaBravo'];
  const manufacturers = ['Boeing', 'Airbus', 'Cessna'];
  const models = ['737', 'A320', 'C172'];
  const types = ['commercial', 'private', 'military'];
  return {
    uid: generateRandomGuid(),
    tail_number: getRandomArrayElement(tailNumbers),
    call_sign: getRandomArrayElement(callSigns),
    manufacturer: getRandomArrayElement(manufacturers),
    model: getRandomArrayElement(models),
    type: getRandomArrayElement(types)
  };
}


function createEventByClassUid(classUid: OCSF.OcsfClassUid): OCSF.OcsfEvent | null {
  const baseEvent = createBaseEvent(classUid);

  switch (classUid) {
    case OCSF.OcsfClassUid.FILE_SYSTEM_ACTIVITY:
      const fsActivityId = getRandomEnum(OCSF.FileSystemActivityId);
      return {
        ...baseEvent,
        class_name: 'File System Activity',
        activity_id: fsActivityId,
        activity_name: getEnumKeyByValue(OCSF.FileSystemActivityId, fsActivityId),
        file: generateFile(),
        access_mask: `0x${Math.floor(Math.random() * 0xFFFFFF).toString(16)}`,
      } as unknown as OCSF.FileSystemActivity;

    case OCSF.OcsfClassUid.KERNEL_EXTENSION_ACTIVITY:
      const keActivityId = getRandomEnum(OCSF.KernelExtensionActivityId);
      return {
        ...baseEvent,
        class_name: 'Kernel Extension Activity',
        activity_id: keActivityId,
        activity_name: getEnumKeyByValue(OCSF.KernelExtensionActivityId, keActivityId),
        driver: generateDriver()
      } as unknown as OCSF.KernelExtensionActivity;

    case OCSF.OcsfClassUid.KERNEL_ACTIVITY:
      const kActivityId = getRandomEnum(OCSF.KernelActivityId);
      return {
        ...baseEvent,
        class_name: 'Kernel Activity',
        activity_id: kActivityId,
        activity_name: getEnumKeyByValue(OCSF.KernelActivityId, kActivityId),
        kernel: generateKernel()
      } as unknown as OCSF.KernelActivity;

    case OCSF.OcsfClassUid.MEMORY_ACTIVITY:
      const mActivityId = getRandomEnum(OCSF.MemoryActivityId);
      return {
        ...baseEvent,
        class_name: 'Memory Activity',
        activity_id: mActivityId,
        activity_name: getEnumKeyByValue(OCSF.MemoryActivityId, mActivityId),
        process: generateProcess(),
        actual_permissions: getRandomArrayElement(['RWX', 'RW', 'R']),
        base_address: `0x${Math.floor(Math.random() * 0xFFFFFFFF).toString(16)}`,
        requested_permissions: getRandomArrayElement(['RWX', 'RW', 'R']),
        size: Math.floor(Math.random() * 1024 * 1024)
      } as unknown as OCSF.MemoryActivity;

    case OCSF.OcsfClassUid.MODULE_ACTIVITY:
      const modActivityId = getRandomEnum(OCSF.ModuleActivityId);
      return {
        ...baseEvent,
        class_name: 'Module Activity',
        activity_id: modActivityId,
        activity_name: getEnumKeyByValue(OCSF.ModuleActivityId, modActivityId),
        module: generateModule()
      } as unknown as OCSF.ModuleActivity;

    case OCSF.OcsfClassUid.SCHEDULED_JOB_ACTIVITY:
      const sjActivityId = getRandomEnum(OCSF.ScheduledJobActivityId);
      return {
        ...baseEvent,
        class_name: 'Scheduled Job Activity',
        activity_id: sjActivityId,
        activity_name: getEnumKeyByValue(OCSF.ScheduledJobActivityId, sjActivityId),
        job: generateJob()
      } as unknown as OCSF.ScheduledJobActivity;

    case OCSF.OcsfClassUid.PROCESS_ACTIVITY:
      const pActivityId = getRandomEnum(OCSF.ProcessActivityId);
      return {
        ...baseEvent,
        class_name: 'Process Activity',
        activity_id: pActivityId,
        activity_name: getEnumKeyByValue(OCSF.ProcessActivityId, pActivityId),
        process: generateProcess(),
        exit_code: Math.random() > 0.8 ? Math.floor(Math.random() * 100) : 0,
        injection_type: Math.random() > 0.9 ? 'DLL Injection' : undefined,
      } as unknown as OCSF.ProcessActivity;

    case OCSF.OcsfClassUid.EVENT_LOG_ACTIVITY:
      const elActivityId = getRandomEnum(OCSF.EventLogActivityId);
      return {
        ...baseEvent,
        class_name: 'Event Log Activity',
        activity_id: elActivityId,
        activity_name: getEnumKeyByValue(OCSF.EventLogActivityId, elActivityId),
        log_name: getRandomArrayElement(['Application', 'System', 'Security']),
        log_provider: getRandomArrayElement(['Microsoft-Windows-Security-Auditing', 'Application Error']),
        status_code: Math.random() > 0.5 ? 0 : 1,
        status_detail: Math.random() > 0.5 ? 'Success' : 'Failure',
      } as unknown as OCSF.EventLogActivity;

    case OCSF.OcsfClassUid.SCRIPT_ACTIVITY:
      const sActivityId = getRandomEnum(OCSF.ScriptActivityId);
      return {
        ...baseEvent,
        class_name: 'Script Activity',
        activity_id: sActivityId,
        activity_name: getEnumKeyByValue(OCSF.ScriptActivityId, sActivityId),
        script: generateScript()
      } as unknown as OCSF.ScriptActivity;

    case OCSF.OcsfClassUid.WEB_RESOURCES_ACTIVITY:
      const wrActivityId = getRandomEnum(OCSF.WebResourcesActivityId);
      return {
        ...baseEvent,
        class_name: 'Web Resources Activity',
        activity_id: wrActivityId,
        activity_name: getEnumKeyByValue(OCSF.WebResourcesActivityId, wrActivityId),
        http_request: generateHttpRequest(),
        http_response: generateHttpResponse(),
        web_resources: [generateWebResource()]
      } as unknown as OCSF.WebResourcesActivity;

    case OCSF.OcsfClassUid.APPLICATION_LIFECYCLE:
      const alActivityId = getRandomEnum(OCSF.ApplicationLifecycleActivityId);
      return {
        ...baseEvent,
        class_name: 'Application Lifecycle',
        activity_id: alActivityId,
        activity_name: getEnumKeyByValue(OCSF.ApplicationLifecycleActivityId, alActivityId),
        app: generateApp()
      } as unknown as OCSF.ApplicationLifecycle;

    case OCSF.OcsfClassUid.API_ACTIVITY:
      const apiActivityId = getRandomEnum(OCSF.ApiActivityId);
      return {
        ...baseEvent,
        class_name: 'API Activity',
        activity_id: apiActivityId,
        activity_name: getEnumKeyByValue(OCSF.ApiActivityId, apiActivityId),
        api: generateApi(),
        http_request: generateHttpRequest(),
        http_response: generateHttpResponse(),
        resources: [generateResource()]
      } as unknown as OCSF.ApiActivity;

    case OCSF.OcsfClassUid.WEB_RESOURCE_ACCESS_ACTIVITY:
      const wraActivityId = getRandomEnum(OCSF.WebResourceAccessActivityId);
      return {
        ...baseEvent,
        class_name: 'Web Resource Access Activity',
        activity_id: wraActivityId,
        activity_name: getEnumKeyByValue(OCSF.WebResourceAccessActivityId, wraActivityId),
        http_request: generateHttpRequest(),
        http_response: generateHttpResponse(),
        proxy: generateProxy(),
        web_resources: generateWebResource()
      } as unknown as OCSF.WebResourceAccessActivity;

    case OCSF.OcsfClassUid.DATASTORE_ACTIVITY:
      const dsActivityId = getRandomEnum(OCSF.DatastoreActivityId);
      return {
        ...baseEvent,
        class_name: 'Datastore Activity',
        activity_id: dsActivityId,
        activity_name: getEnumKeyByValue(OCSF.DatastoreActivityId, dsActivityId),
        database: generateDatabase(),
        databucket: generateDatabucket(),
        query_info: generateQueryInfo(),
        table: generateTable(),
        type: getRandomArrayElement(['database', 'databucket', 'table']),
        type_id: getRandomEnum(OCSF.DatastoreTypeID)
      } as unknown as OCSF.DatastoreActivity;

    case OCSF.OcsfClassUid.FILE_HOSTING_ACTIVITY:
      const fhActivityId = getRandomEnum(OCSF.FileHostingActivityId);
      return {
        ...baseEvent,
        class_name: 'File Hosting Activity',
        activity_id: fhActivityId,
        activity_name: getEnumKeyByValue(OCSF.FileHostingActivityId, fhActivityId),
        file: generateFile(),
        share: getRandomArrayElement(['ShareA', 'ShareB']),
        share_type: getRandomArrayElement(['SMB', 'NFS']),
      } as unknown as OCSF.FileHostingActivity;

    case OCSF.OcsfClassUid.SCAN_ACTIVITY:
      const scanActivityId = getRandomEnum(OCSF.ScanActivityId);
      return {
        ...baseEvent,
        class_name: 'Scan Activity',
        activity_id: scanActivityId,
        activity_name: getEnumKeyByValue(OCSF.ScanActivityId, scanActivityId),
        scan: generateScan()
      } as unknown as OCSF.ScanActivity;

    case OCSF.OcsfClassUid.APPLICATION_ERROR:
      const aeActivityId = getRandomEnum(OCSF.ApplicationErrorActivityId);
      return {
        ...baseEvent,
        class_name: 'Application Error',
        activity_id: aeActivityId,
        activity_name: getEnumKeyByValue(OCSF.ApplicationErrorActivityId, aeActivityId),
        message: getRandomArrayElement(['Null Pointer Exception', 'Disk Full', 'Network Timeout']),
        error_code: Math.floor(Math.random() * 1000),
        error_type: getRandomArrayElement(['RuntimeError', 'IOError']),
        stack_trace: 'at com.example.App.main(App.java:10)'
      } as unknown as OCSF.ApplicationError;

    case OCSF.OcsfClassUid.DEVICE_INVENTORY_INFO:
      return {
        ...baseEvent,
        class_name: 'Device Inventory Info',
        device: generateDevice()
      } as unknown as OCSF.DeviceInventoryInfo;

    case OCSF.OcsfClassUid.DEVICE_CONFIG_STATE:
      return {
        ...baseEvent,
        class_name: 'Device Config State',
        assessments: [generateAssessment()],
        cis_benchmark_result: generateCisBenchmarkResult(),
        device: generateDevice()
      } as unknown as OCSF.DeviceConfigState;

    case OCSF.OcsfClassUid.USER_INVENTORY:
      return {
        ...baseEvent,
        class_name: 'User Inventory Info',
        user: generateUser()
      } as unknown as OCSF.UserInventory;

    case OCSF.OcsfClassUid.PATCH_STATE:
      return {
        ...baseEvent,
        class_name: 'Operating System Patch State',
        device: generateDevice(),
        kb_article_list: [generateKbArticle()]
      } as unknown as OCSF.PatchState;

    case OCSF.OcsfClassUid.SOFTWARE_INFO:
      return {
        ...baseEvent,
        class_name: 'Software Inventory Info',
        package: generatePackage(),
        product: generateProduct(),
        sbom: generateSbom(),
        packages: [generatePackage()],
        products: [generateProduct()]
      } as unknown as OCSF.SoftwareInventoryInfo;

    case OCSF.OcsfClassUid.KERNEL_OBJECT_QUERY:
      return {
        ...baseEvent,
        class_name: 'Kernel Object Query',
        kernel: generateKernel(),
        query_info: generateQueryInfo(),
        query_result: { 'kernel_module': 'ntoskrnl.exe' }
      } as unknown as OCSF.KernelObjectQuery;

    case OCSF.OcsfClassUid.FILE_QUERY:
      return {
        ...baseEvent,
        class_name: 'File Query',
        file: generateFile(),
        query_info: generateQueryInfo(),
        files: [generateFile(), generateFile()]
      } as unknown as OCSF.FileQuery;

    case OCSF.OcsfClassUid.FOLDER_QUERY:
      return {
        ...baseEvent,
        class_name: 'Folder Query',
        folder: generateFolder(),
        query_info: generateQueryInfo(),
        folders: [generateFolder(), generateFolder()]
      } as unknown as OCSF.FolderQuery;

    case OCSF.OcsfClassUid.ADMIN_GROUP_QUERY:
      return {
        ...baseEvent,
        class_name: 'Admin Group Query',
        group: generateGroup(),
        query_info: generateQueryInfo(),
        users: [generateUser(), generateUser()]
      } as unknown as OCSF.AdminGroupQuery;

    case OCSF.OcsfClassUid.JOB_QUERY:
      return {
        ...baseEvent,
        class_name: 'Job Query',
        job: generateJob(),
        query_info: generateQueryInfo(),
        jobs: [generateJob(), generateJob()]
      } as unknown as OCSF.JobQuery;

    case OCSF.OcsfClassUid.MODULE_QUERY:
      return {
        ...baseEvent,
        class_name: 'Module Query',
        module: generateModule(),
        process: generateProcess(),
        query_info: generateQueryInfo(),
        modules: [generateModule(), generateModule()]
      } as unknown as OCSF.ModuleQuery;

    case OCSF.OcsfClassUid.NETWORK_CONNECTION_QUERY:
      return {
        ...baseEvent,
        class_name: 'Network Connection Query',
        connection_info: generateConnectionInfo(),
        process: generateProcess(),
        state: getRandomArrayElement(['ESTABLISHED', 'LISTEN']),
        state_id: getRandomEnum(OCSF.NetworkConnectionQueryStateId),
        query_info: generateQueryInfo(),
        connection_infos: [generateConnectionInfo(), generateConnectionInfo()]
      } as unknown as OCSF.NetworkConnectionQuery;

    case OCSF.OcsfClassUid.NETWORKS_QUERY:
      return {
        ...baseEvent,
        class_name: 'Networks Query',
        network_interfaces: [generateNetworkInterface(), generateNetworkInterface()],
        query_info: generateQueryInfo()
      } as unknown as OCSF.NetworksQuery;

    case OCSF.OcsfClassUid.PERIPHERAL_DEVICE_QUERY:
      return {
        ...baseEvent,
        class_name: 'Peripheral Device Query',
        peripheral_device: generatePeripheralDevice(),
        query_info: generateQueryInfo(),
        peripheral_devices: [generatePeripheralDevice()]
      } as unknown as OCSF.PeripheralDeviceQuery;

    case OCSF.OcsfClassUid.PROCESS_QUERY:
      return {
        ...baseEvent,
        class_name: 'Process Query',
        process: generateProcess(),
        query_info: generateQueryInfo(),
        processes: [generateProcess(), generateProcess()]
      } as unknown as OCSF.ProcessQuery;

    case OCSF.OcsfClassUid.SERVICE_QUERY:
      return {
        ...baseEvent,
        class_name: 'Service Query',
        service: generateService(),
        query_info: generateQueryInfo(),
        services: [generateService(), generateService()]
      } as unknown as OCSF.ServiceQuery;

    case OCSF.OcsfClassUid.USER_SESSION_QUERY:
      return {
        ...baseEvent,
        class_name: 'User Session Query',
        session: generateSession(),
        query_info: generateQueryInfo(),
        sessions: [generateSession(), generateSession()]
      } as unknown as OCSF.UserSessionQuery;

    case OCSF.OcsfClassUid.USER_QUERY:
      return {
        ...baseEvent,
        class_name: 'User Query',
        user: generateUser(),
        query_info: generateQueryInfo(),
        users: [generateUser(), generateUser()]
      } as unknown as OCSF.UserQuery;

    case OCSF.OcsfClassUid.DEVICE_CONFIG_STATE_CHANGE:
      const dcsStateId = getRandomEnum(OCSF.DeviceConfigStateChangeActivityId);
      return {
        ...baseEvent,
        class_name: 'Device Config State Change',
        device: generateDevice(),
        prev_security_level: getRandomArrayElement(['Low', 'Medium']),
        security_level: getRandomArrayElement(['Medium', 'High']),
        state: getRandomArrayElement(['enabled', 'disabled']),
        state_id: dcsStateId
      } as unknown as OCSF.DeviceConfigStateChange;

    case OCSF.OcsfClassUid.OSINT_INVENTORY_INFO:
      return {
        ...baseEvent,
        class_name: 'OSINT Inventory Info',
        osint: generateOsint()
      } as unknown as OCSF.OsintInventoryInfo;

    case OCSF.OcsfClassUid.STARTUP_ITEM_QUERY:
      return {
        ...baseEvent,
        class_name: 'Startup Item Query',
        startup_item: generateStartupItem(),
        query_info: generateQueryInfo(),
        startup_items: [generateStartupItem()]
      } as unknown as OCSF.StartupItemQuery;

    case OCSF.OcsfClassUid.CLOUD_RESOURCES_INVENTORY_INFO:
      return {
        ...baseEvent,
        class_name: 'Cloud Resources Inventory Info',
        cloud: generateCloud(),
        container: generateContainer(),
        database: generateDatabase(),
        databucket: generateDatabucket(),
        idp: generateIdp(),
        resources: [generateResource(), generateResource()],
        table: generateTable()
      } as unknown as OCSF.CloudResourcesInventoryInfo;

    case OCSF.OcsfClassUid.LIVE_EVIDENCE_INFO:
      return {
        ...baseEvent,
        class_name: 'Live Evidence Info',
        query_evidence: generateEvidence(),
        evidences: [generateEvidence(), generateEvidence()]
      } as unknown as OCSF.LiveEvidenceInfo;

    case OCSF.OcsfClassUid.SECURITY_FINDING:
      const sfActivityId = getRandomEnum(OCSF.FindingActivityId);
      return {
        ...baseEvent,
        class_name: 'Security Finding',
        activity_id: sfActivityId,
        activity_name: getEnumKeyByValue(OCSF.FindingActivityId, sfActivityId),
        analytic: generateAnalytic(),
        attacks: [generateAttack()],
        cis_csc: generateCisCsc(),
        compliance: generateCompliance(),
        data_sources: [generateDataSource()],
        evidence: [generateEvidence()],
        finding_info: generateFindingInfo(),
        impact: generateImpact(),
        kill_chain: generateKillChain(),
        malware: generateMalware(),
        nist: generateNist(),
        vulnerabilities: [generateVulnerability()],
        status: getRandomArrayElement(['New', 'In Progress']),
        status_id: getRandomEnum(OCSF.SecurityFindingStateId),
        risk_level: getRandomArrayElement(['High', 'Medium']),
        risk_score: Math.floor(Math.random() * 100)
      } as unknown as OCSF.SecurityFinding;

    case OCSF.OcsfClassUid.VULNERABILITY_FINDING:
      const vfActivityId = getRandomEnum(OCSF.FindingActivityId);
      return {
        ...baseEvent,
        class_name: 'Vulnerability Finding',
        activity_id: vfActivityId,
        activity_name: getEnumKeyByValue(OCSF.FindingActivityId, vfActivityId),
        resources: [generateResource()],
        vulnerabilities: [generateVulnerability()]
      } as unknown as OCSF.VulnerabilityFinding;

    case OCSF.OcsfClassUid.COMPLIANCE_FINDING:
      const cfActivityId = getRandomEnum(OCSF.FindingActivityId);
      return {
        ...baseEvent,
        class_name: 'Compliance Finding',
        activity_id: cfActivityId,
        activity_name: getEnumKeyByValue(OCSF.FindingActivityId, cfActivityId),
        compliance: generateCompliance(),
        evidences: [generateEvidence()],
        remediation: generateRemediation(),
        resources: [generateResource()]
      } as unknown as OCSF.ComplianceFinding;

    case OCSF.OcsfClassUid.DETECTION_FINDING:
      const dfActivityId = getRandomEnum(OCSF.FindingActivityId);
      return {
        ...baseEvent,
        class_name: 'Detection Finding',
        activity_id: dfActivityId,
        activity_name: getEnumKeyByValue(OCSF.FindingActivityId, dfActivityId),
        anomaly_analyses: [generateAnomalyAnalysis()],
        evidences: [generateEvidence()],
        malware: generateMalware(),
        malware_scan_info: generateMalwareScanInfo(),
        remediation: generateRemediation(),
        resources: [generateResource()],
        risk_details: generateRiskDetails(),
        vulnerabilities: [generateVulnerability()]
      } as unknown as OCSF.DetectionFinding;

    case OCSF.OcsfClassUid.INCIDENT_FINDING:
      const infActivityId = getRandomEnum(OCSF.IncidentFindingActivityId);
      return {
        ...baseEvent,
        class_name: 'Incident Finding',
        activity_id: infActivityId,
        activity_name: getEnumKeyByValue(OCSF.IncidentFindingActivityId, infActivityId),
        assignee: generateUser(),
        attacks: [generateAttack()],
        finding_info_list: [generateFindingInfo()],
        impact: generateImpact(),
        status: getRandomArrayElement(['New', 'In Progress', 'Resolved']),
        status_id: getRandomEnum(OCSF.IncidentFindingStatusId),
        ticket: generateTicket(),
        tickets: [generateTicket()]
      } as unknown as OCSF.IncidentFinding;

    case OCSF.OcsfClassUid.DATA_SECURITY_FINDING:
      const dsfActivityId = getRandomEnum(OCSF.DataSecurityFindingActivityId);
      return {
        ...baseEvent,
        class_name: 'Data Security Finding',
        activity_id: dsfActivityId,
        activity_name: getEnumKeyByValue(OCSF.DataSecurityFindingActivityId, dsfActivityId),
        data_security: generateDataSecurity(),
        database: generateDatabase(),
        databucket: generateDatabucket(),
        file: generateFile(),
        resources: [generateResource()],
        risk_details: generateRiskDetails(),
        table: generateTable()
      } as unknown as OCSF.DataSecurityFinding;

    case OCSF.OcsfClassUid.APPLICATION_SECURITY_POSTURE_FINDING:
      const aspfActivityId = getRandomEnum(OCSF.FindingActivityId);
      return {
        ...baseEvent,
        class_name: 'Application Security Posture Finding',
        activity_id: aspfActivityId,
        activity_name: getEnumKeyByValue(OCSF.FindingActivityId, aspfActivityId),
        application: generateApp(),
        compliance: generateCompliance(),
        remediation: generateRemediation(),
        resources: [generateResource()],
        vulnerabilities: [generateVulnerability()]
      } as unknown as OCSF.ApplicationSecurityPostureFinding;


    case OCSF.OcsfClassUid.ACCOUNT_CHANGE:
      const acActivityId = getRandomEnum(OCSF.AccountChangeActivityId);
      return {
        ...baseEvent,
        class_name: 'Account Change',
        activity_id: acActivityId,
        activity_name: getEnumKeyByValue(OCSF.AccountChangeActivityId, acActivityId),
        policies: [generatePolicy()],
        user: generateUser(),
        user_result: generateUser()
      } as unknown as OCSF.AccountChange;

    case OCSF.OcsfClassUid.AUTHENTICATION:
      const authActivityId = getRandomEnum(OCSF.AuthenticationActivityId);
      return {
        ...baseEvent,
        class_name: 'Authentication',
        activity_id: authActivityId,
        activity_name: getEnumKeyByValue(OCSF.AuthenticationActivityId, authActivityId),
        auth_factors: [generateAuthFactor()],
        auth_protocol: getRandomArrayElement(['Kerberos', 'OAuth', 'SAML']),
        authentication_token: generateRandomHash('sha256'),
        certificate: generateCertificate(),
        is_cleartext: Math.random() > 0.9,
        is_mfa: Math.random() > 0.5,
        is_new_logon: Math.random() > 0.5,
        is_remote: Math.random() > 0.5,
        logon_process: getRandomArrayElement(['User32', 'Winlogon']),
        logon_type: getRandomArrayElement(['Interactive', 'Network', 'Service']),
        logon_type_id: getRandomEnum(OCSF.AuthenticationActivityId),
        service: generateService(),
        session: generateSession(),
        status_detail: getRandomArrayElement(['Success', 'Bad credentials', 'Account locked']),
        user: generateUser()
      } as unknown as OCSF.Authentication;

    case OCSF.OcsfClassUid.AUTHORIZE_SESSION:
      const asActivityId = getRandomEnum(OCSF.AuthorizeSessionActivityId);
      return {
        ...baseEvent,
        class_name: 'Authorize Session',
        activity_id: asActivityId,
        activity_name: getEnumKeyByValue(OCSF.AuthorizeSessionActivityId, asActivityId),
        group: generateGroup(),
        privileges: ['read', 'write'],
        session: generateSession(),
        user: generateUser()
      } as unknown as OCSF.AuthorizeSession;

    case OCSF.OcsfClassUid.ENTITY_MANAGEMENT:
      const emActivityId = getRandomEnum(OCSF.EntityManagementActivityId);
      return {
        ...baseEvent,
        class_name: 'Entity Management',
        activity_id: emActivityId,
        activity_name: getEnumKeyByValue(OCSF.EntityManagementActivityId, emActivityId),
        entity: generateEntity(),
        entity_result: generateEntity()
      } as unknown as OCSF.EntityManagement;

    case OCSF.OcsfClassUid.USER_ACCESS_MANAGEMENT:
      const uamActivityId = getRandomEnum(OCSF.UserAccessActivityId);
      return {
        ...baseEvent,
        class_name: 'User Access Management',
        activity_id: uamActivityId,
        activity_name: getEnumKeyByValue(OCSF.UserAccessActivityId, uamActivityId),
        privileges: ['admin', 'user'],
        resource: generateResource(),
        resources: [generateResource()],
        user: generateUser()
      } as unknown as OCSF.UserAccessManagement;

    case OCSF.OcsfClassUid.GROUP_MANAGEMENT:
      const gmActivityId = getRandomEnum(OCSF.GroupManagementActivityId);
      return {
        ...baseEvent,
        class_name: 'Group Management',
        activity_id: gmActivityId,
        activity_name: getEnumKeyByValue(OCSF.GroupManagementActivityId, gmActivityId),
        group: generateGroup(),
        privileges: ['read', 'write'],
        resource: generateResource(),
        user: generateUser(),
        subgroup: generateGroup()
      } as unknown as OCSF.GroupManagement;

    case OCSF.OcsfClassUid.NETWORK_ACTIVITY:
      const nActivityId = getRandomEnum(OCSF.NetworkActivityId);
      return {
        ...baseEvent,
        class_name: 'Network Activity',
        activity_id: nActivityId,
        activity_name: getEnumKeyByValue(OCSF.NetworkActivityId, nActivityId),
        app_name: getRandomArrayElement(['Web Browser', 'FTP Client']),
        connection_info: generateConnectionInfo(),
        ja4_fingerprint_list: [generateJa4Fingerprint()],
        proxy: generateProxy(),
        tls: generateTls(),
        traffic: generateTraffic(),
        url: generateRandomUrl()
      } as unknown as OCSF.NetworkActivity;

    case OCSF.OcsfClassUid.HTTP_ACTIVITY:
      const hActivityId = getRandomEnum(OCSF.HttpActivityId);
      return {
        ...baseEvent,
        class_name: 'HTTP Activity',
        activity_id: hActivityId,
        activity_name: getEnumKeyByValue(OCSF.HttpActivityId, hActivityId),
        file: generateFile(),
        http_cookies: 'sessionid=abc; user=test',
        http_request: generateHttpRequest(),
        http_response: generateHttpResponse(),
        http_status: getRandomArrayElement([200, 404, 500])
      } as unknown as OCSF.HttpActivity;

    case OCSF.OcsfClassUid.DNS_ACTIVITY:
      const dnsActivityId = getRandomEnum(OCSF.DnsActivityId);
      return {
        ...baseEvent,
        class_name: 'DNS Activity',
        activity_id: dnsActivityId,
        activity_name: getEnumKeyByValue(OCSF.DnsActivityId, dnsActivityId),
        answers: [generateDnsAnswer()],
        query: generateDnsQuery(),
        rcode: getRandomArrayElement(['NoError', 'NXDomain']),
        rcode_id: getRandomEnum(OCSF.DnsRcodeId),
        query_time: generateRandomDate(new Date(Date.now() - 1000), new Date()),
        response_time: generateRandomDate(new Date(Date.now() - 500), new Date())
      } as unknown as OCSF.DnsActivity;

    case OCSF.OcsfClassUid.DHCP_ACTIVITY:
      const dhcpActivityId = getRandomEnum(OCSF.DhcpActivityId);
      return {
        ...baseEvent,
        class_name: 'DHCP Activity',
        activity_id: dhcpActivityId,
        activity_name: getEnumKeyByValue(OCSF.DhcpActivityId, dhcpActivityId),
        is_renewal: Math.random() > 0.5,
        lease_dur: Math.floor(Math.random() * 86400),
        relay: { ip: generateRandomIp() },
        transaction_uid: generateRandomGuid()
      } as unknown as OCSF.DhcpActivity;

    case OCSF.OcsfClassUid.FTP_ACTIVITY:
      const ftpActivityId = getRandomEnum(OCSF.FtpActivityId);
      return {
        ...baseEvent,
        class_name: 'FTP Activity',
        activity_id: ftpActivityId,
        activity_name: getEnumKeyByValue(OCSF.FtpActivityId, ftpActivityId),
        codes: [200, 226],
        command: getRandomArrayElement(['STOR', 'RETR', 'LIST']),
        command_responses: ['200 OK', '226 Transfer complete.'],
        file: generateFile(),
        name: getRandomArrayElement(['ftp_session_1', 'ftp_transfer']),
        port: 21,
        type: getRandomArrayElement(['control', 'data'])
      } as unknown as OCSF.FtpActivity;

    case OCSF.OcsfClassUid.EMAIL_ACTIVITY:
      const eActivityId = getRandomEnum(OCSF.EmailActivityId);
      return {
        ...baseEvent,
        class_name: 'Email Activity',
        activity_id: eActivityId,
        activity_name: getEnumKeyByValue(OCSF.EmailActivityId, eActivityId),
        attempt: Math.floor(Math.random() * 3) + 1,
        banner: 'ESMTP Postfix',
        command: getRandomArrayElement(['HELO', 'MAIL FROM', 'RCPT TO', 'DATA']),
        direction: getRandomArrayElement(['Inbound', 'Outbound']),
        direction_id: getRandomEnum(OCSF.EmailDirectionId),
        email: generateEmail(),
        email_auth: generateEmailAuth(),
        message_trace_uid: generateRandomGuid(),
        protocol_name: 'SMTP',
        smtp_hello: 'client.example.com'
      } as unknown as OCSF.EmailActivity;

    case OCSF.OcsfClassUid.NETWORK_FILE_ACTIVITY:
      const nfaActivityId = getRandomEnum(OCSF.FileHostingActivityId);
      return {
        ...baseEvent,
        class_name: 'Network File Activity',
        activity_id: nfaActivityId,
        activity_name: getEnumKeyByValue(OCSF.FileHostingActivityId, nfaActivityId),
        file: generateFile(),
        expiration_time: generateRandomDate(new Date(), new Date(Date.now() + 3600 * 1000 * 24 * 30))
      } as unknown as OCSF.NetworkFileActivity;

    case OCSF.OcsfClassUid.EMAIL_FILE_ACTIVITY:
      const efActivityId = getRandomEnum(OCSF.EmailFileActivityId);
      return {
        ...baseEvent,
        class_name: 'Email File Activity',
        activity_id: efActivityId,
        activity_name: getEnumKeyByValue(OCSF.EmailFileActivityId, efActivityId),
        email_uid: generateRandomGuid(),
        file: generateFile()
      } as unknown as OCSF.EmailFileActivity;

    case OCSF.OcsfClassUid.EMAIL_URL_ACTIVITY:
      const euActivityId = getRandomEnum(OCSF.EmailUrlActivityId);
      return {
        ...baseEvent,
        class_name: 'Email URL Activity',
        activity_id: euActivityId,
        activity_name: getEnumKeyByValue(OCSF.EmailUrlActivityId, euActivityId),
        email_uid: generateRandomGuid(),
        url: generateRandomUrl()
      } as unknown as OCSF.EmailUrlActivity;

    case OCSF.OcsfClassUid.NTP_ACTIVITY:
      const ntpActivityId = getRandomEnum(OCSF.NtpActivityId);
      return {
        ...baseEvent,
        class_name: 'NTP Activity',
        activity_id: ntpActivityId,
        activity_name: getEnumKeyByValue(OCSF.NtpActivityId, ntpActivityId),
        delay: parseFloat((Math.random() * 100).toFixed(3)),
        dispersion: parseFloat((Math.random() * 50).toFixed(3)),
        precision: parseFloat((Math.random() * 0.1).toFixed(6)),
        stratum: Math.floor(Math.random() * 16),
        stratum_id: getRandomEnum(OCSF.NtpActivityId),
        version: getRandomArrayElement(['v3', 'v4'])
      } as unknown as OCSF.NtpActivity;

    case OCSF.OcsfClassUid.RDP_ACTIVITY:
      const rdpActivityId = getRandomEnum(OCSF.RdpActivityId);
      return {
        ...baseEvent,
        class_name: 'RDP Activity',
        activity_id: rdpActivityId,
        activity_name: getEnumKeyByValue(OCSF.RdpActivityId, rdpActivityId),
        capabilities: generateRdpCapabilities(),
        certificate_chain: [generateCertificate()],
        identifier_cookie: generateRandomHash('md5'),
        keyboard_info: generateRdpKeyboardInfo(),
        protocol_ver: '10.0',
        remote_display: generateRdpRemoteDisplay(),
        request: generateRdpRequest(),
        response: generateRdpResponse(),
        user: generateUser()
      } as unknown as OCSF.RdpActivity;

    case OCSF.OcsfClassUid.SMB_ACTIVITY:
      const smbActivityId = getRandomEnum(OCSF.SmbActivityId);
      return {
        ...baseEvent,
        class_name: 'SMB Activity',
        activity_id: smbActivityId,
        activity_name: getEnumKeyByValue(OCSF.SmbActivityId, smbActivityId),
        client_dialects: ['SMB 2.0', 'SMB 3.0'],
        command: getRandomArrayElement(['SMB_COM_CREATE_ANDX', 'SMB_COM_READ_ANDX']),
        dce_rpc: generateSmbDceRpc(),
        dialect: 'SMB 3.1.1',
        file: generateFile(),
        open_type: getRandomArrayElement(['FILE_SHARE_READ', 'FILE_SHARE_WRITE']),
        response: 'STATUS_SUCCESS',
        share: getRandomArrayElement(['\\ShareA', '\\ShareB']),
        share_type: 'Disk',
        share_type_id: 0,
        tree_uid: generateRandomGuid()
      } as unknown as OCSF.SmbActivity;

    case OCSF.OcsfClassUid.SSH_ACTIVITY:
      const sshActivityId = getRandomEnum(OCSF.SshActivityId);
      return {
        ...baseEvent,
        class_name: 'SSH Activity',
        activity_id: sshActivityId,
        activity_name: getEnumKeyByValue(OCSF.SshActivityId, sshActivityId),
        auth_type: getRandomArrayElement(['password', 'publickey']),
        auth_type_id: getRandomEnum(OCSF.SshAuthTypeId),
        client_hassh: generateSshClientHassh(),
        file: generateFile(),
        protocol_ver: '2.0',
        server_hassh: generateSshServerHassh()
      } as unknown as OCSF.SshActivity;

    case OCSF.OcsfClassUid.TUNNEL_ACTIVITY:
      const tActivityId = getRandomEnum(OCSF.TunnelActivityId);
      return {
        ...baseEvent,
        class_name: 'Tunnel Activity',
        activity_id: tActivityId,
        activity_name: getEnumKeyByValue(OCSF.TunnelActivityId, tActivityId),
        connection_info: generateConnectionInfo(),
        protocol_name: getRandomArrayElement(['OpenVPN', 'IPsec']),
        session: generateSession(),
        tunnel_interface: generateTunnelInterface(),
        tunnel_type: getRandomArrayElement(['VPN', 'GRE']),
        tunnel_type_id: getRandomEnum(OCSF.TunnelTypeId),
        user: generateUser()
      } as unknown as OCSF.TunnelActivity;

    case OCSF.OcsfClassUid.REMEDIATION_ACTIVITY:
      const remActivityId = getRandomEnum(OCSF.RemediationActivityId);
      return {
        ...baseEvent,
        class_name: 'Remediation Activity',
        activity_id: remActivityId,
        activity_name: getEnumKeyByValue(OCSF.RemediationActivityId, remActivityId),
        countermeasures: [generateCountermeasure()],
        remediation: generateRemediation(),
        scan: generateRemediationScan(),
        status_id: getRandomEnum(OCSF.RemediationStatusId)
      } as unknown as OCSF.RemediationActivity;

    case OCSF.OcsfClassUid.FILE_REMEDIATION_ACTIVITY:
      const frActivityId = getRandomEnum(OCSF.RemediationActivityId);
      return {
        ...baseEvent,
        class_name: 'File Remediation Activity',
        activity_id: frActivityId,
        activity_name: getEnumKeyByValue(OCSF.RemediationActivityId, frActivityId),
        file: generateFile(),
        remediation: generateRemediation()
      } as unknown as OCSF.FileRemediationActivity;

    case OCSF.OcsfClassUid.PROCESS_REMEDIATION_ACTIVITY:
      const prActivityId = getRandomEnum(OCSF.RemediationActivityId);
      return {
        ...baseEvent,
        class_name: 'Process Remediation Activity',
        activity_id: prActivityId,
        activity_name: getEnumKeyByValue(OCSF.RemediationActivityId, prActivityId),
        process: generateProcess(),
        remediation: generateRemediation()
      } as unknown as OCSF.ProcessRemediationActivity;

    case OCSF.OcsfClassUid.NETWORK_REMEDIATION_ACTIVITY:
      const nrActivityId = getRandomEnum(OCSF.RemediationActivityId);
      return {
        ...baseEvent,
        class_name: 'Network Remediation Activity',
        activity_id: nrActivityId,
        activity_name: getEnumKeyByValue(OCSF.RemediationActivityId, nrActivityId),
        connection_info: generateConnectionInfo(),
        remediation: generateRemediation()
      } as unknown as OCSF.NetworkRemediationActivity;

    case OCSF.OcsfClassUid.DRONE_FLIGHTS_ACTIVITY:
      const dfliActivityId = getRandomEnum(OCSF.DroneFlightsActivityId);
      return {
        ...baseEvent,
        class_name: 'Drone Flights Activity',
        activity_id: dfliActivityId,
        activity_name: getEnumKeyByValue(OCSF.DroneFlightsActivityId, dfliActivityId),
        auth_protocol: getRandomArrayElement(['UAS ID Signature', 'Operator ID Signature']),
        auth_protocol_id: getRandomEnum(OCSF.DroneFlightsAuthProtocolId),
        classification: getRandomArrayElement(['Commercial', 'Recreational']),
        comment: 'Drone flight for mapping.',
        protocol_name: 'DroneLink',
        status: getRandomArrayElement(['Airborne', 'Ground']),
        status_id: getRandomEnum(OCSF.DroneFlightsStatusId),
        unmanned_aerial_system: generateUnmannedAerialSystem(),
        unmanned_system_operating_area: generateUnmannedSystemOperatingArea(),
        unmanned_system_operator: generateUnmannedSystemOperator()
      } as unknown as OCSF.DroneFlightsActivity;

    case OCSF.OcsfClassUid.AIRBORNE_BROADCAST_ACTIVITY:
      const abActivityId = getRandomEnum(OCSF.AirborneBroadcastActivityId);
      return {
        ...baseEvent,
        class_name: 'Airborne Broadcast Activity',
        activity_id: abActivityId,
        activity_name: getEnumKeyByValue(OCSF.AirborneBroadcastActivityId, abActivityId),
        aircraft: generateAircraft(),
        protocol_name: 'ADS-B',
        rssi: parseFloat((Math.random() * -50).toFixed(2)),
        unmanned_aerial_system: generateUnmannedAerialSystem(),
        unmanned_system_operating_area: generateUnmannedSystemOperatingArea(),
        unmanned_system_operator: generateUnmannedSystemOperator()
      } as unknown as OCSF.AirborneBroadcastActivity;


    default:
      return baseEvent;
  }
}

function createBaseEvent(classUid: OCSF.OcsfClassUid): OCSF.OcsfEvent {
  const categoryMap = getCategoryForClass(classUid);
  const severityId = getRandomEnum(OCSF.OcsfSeverityId);
  return {
    time: new Date(Date.now() - Math.random() * 100000000).toISOString(),
    class_uid: classUid,
    class_name: getEnumKeyByValue(OCSF.OcsfClassUid, classUid) || 'Unknown Class',
    category_uid: categoryMap.uid,
    category_name: categoryMap.name,
    severity_id: severityId,
    severity: getEnumKeyByValue(OCSF.OcsfSeverityId, severityId) || 'UNKNOWN',
    type_uid: 1,
    type_name: 'Base Event Type',
    actor: generateActor(),
    device: generateDevice(),
  };
}

addEventListener('message', ({ data }) => {
  const { classUid, count } = data;
  const generatedEvents: OCSF.OcsfEvent[] = [];

  for (let i = 0; i < count; i++) {
    const event = createEventByClassUid(classUid);
    if (event) {
      generatedEvents.push(event);
    }
  }

  postMessage(generatedEvents);
});

function generateDriver(): OCSF.Driver { return { uid: generateRandomGuid(), name: 'driver.sys', file_path: 'C:\\Windows\\System32\\drivers\\driver.sys', hash: generateHash(), load_time: new Date().toISOString(), version: '1.0.0' }; }
function generateKernel(): OCSF.Kernel { return { uid: generateRandomGuid(), name: 'ntoskrnl.exe', file_path: 'C:\\Windows\\System32\\ntoskrnl.exe', version: '10.0.19041.1', hash: generateHash() }; }
function generateModule(): OCSF.Module { return { uid: generateRandomGuid(), name: 'module.dll', file_path: 'C:\\Windows\\System32\\module.dll', hash: generateHash(), load_time: new Date().toISOString(), version: '1.0.0' }; }
function generateJob(): OCSF.Job { return { uid: generateRandomGuid(), name: 'CleanupJob', command: 'cleanup.bat', cron_expression: '0 0 * * *', status: 'enabled', user: generateUser() }; }
function generateScript(): OCSF.Script { return { uid: generateRandomGuid(), name: 'script.ps1', file_path: 'C:\\Scripts\\script.ps1', hash: generateHash(), command_line: 'powershell -File script.ps1', interpreter: 'powershell.exe' }; }
function generateConnectionInfo(): OCSF.ConnectionInfo {
  return {
    uid: generateRandomGuid(),
    protocol_name: getRandomArrayElement(['TCP', 'UDP']),
    src_ip: generateRandomIp(),
    dst_ip: generateRandomIp(),
    src_port: generateRandomPort(),
    dst_port: generateRandomPort(),
    direction: getRandomArrayElement(['inbound', 'outbound']),
    transport_protocol: getRandomArrayElement(['TCP', 'UDP']),
    application_protocol: getRandomArrayElement(['HTTP', 'HTTPS', 'DNS']),
    state: 'ESTABLISHED',
    rx_bytes: Math.floor(Math.random() * 1000000),
    tx_bytes: Math.floor(Math.random() * 1000000),
    total_bytes: Math.floor(Math.random() * 2000000)
  };
}
