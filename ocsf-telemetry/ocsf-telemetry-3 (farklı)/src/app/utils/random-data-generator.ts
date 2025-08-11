import { OcsfSchema } from '../services/ocsf-schema.service';

export class RandomDataGenerator {
  static generateRandomDataForSchema(schema: OcsfSchema): any {
    const result: Record<string, any> = {};

    if (!schema.attributes) return result;

    for (const [propName, propDetails] of Object.entries(schema.attributes)) {
      const value = this.generateValue(propName, propDetails);
      if (value !== undefined) {
        result[propName] = value;
      }
    }

    // Zorunlu OCSF alanları (grafikler için gerekli)
    result['class_uid'] = typeof schema['class_uid'] === 'string'
      ? schema['class_uid']
      : schema.name
        ? `c_${schema.name}`
        : 'unknown';

    result['category_uid'] = schema['category_uid'] ?? 'unknown';
    result['name'] = schema.name ?? 'unknown';

    result['time'] = new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 7).toISOString();
    result['activity_id'] = 'a' + Math.floor(Math.random() * 10);
    result['src_ip'] = `10.0.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 255)}`;
    result['user'] = 'user' + Math.floor(Math.random() * 5);
    result['severity'] = ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)];

    return result;
  }

  private static generateValue(propName: string, prop: any): any {
    if (!prop) return undefined;

    if (prop.enum) {
      const enumKeys = Object.keys(prop.enum);
      return enumKeys[Math.floor(Math.random() * enumKeys.length)];
    }

    if (prop.type === 'boolean') {
      return Math.random() < 0.5;
    }

    if (prop.type === 'number' || prop.type === 'integer') {
      const min = prop.min ?? 0;
      const max = prop.max ?? 1000;
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    if (prop.type === 'string') {
      // Özel isimlere göre örnek sabit değerler
      const lowerName = propName.toLowerCase();
      if (lowerName.includes('file')) return 'malicious.exe';
      if (lowerName.includes('user')) return 'admin';
      if (lowerName.includes('ip')) return `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
      if (lowerName.includes('path')) return '/etc/passwd';
      if (lowerName.includes('name')) return 'test-name';
      return `str_${Math.random().toString(36).substring(2, 8)}`;
    }

    if (prop.type === 'object' && prop.attributes) {
      const nested: Record<string, any> = {};
      for (const [key, attr] of Object.entries(prop.attributes)) {
        nested[key] = this.generateValue(key, attr);
      }
      return nested;
    }

    if (prop.type === 'array' && prop.items) {
      const count = Math.floor(Math.random() * 3) + 1;
      return Array.from({ length: count }, () => this.generateValue(propName, prop.items));
    }

    if (prop.group || prop.profile || !prop.type) {
      return 'any';
    }

    return 'any';
  }

  static generateRandomDataByCategory(schemas: OcsfSchema[], categoryUid: number): any[] {
    const filtered = schemas.filter((s) => s['category_uid'] === categoryUid);
    return filtered.flatMap((schema) => Array.from({ length: 10 }, () => this.generateRandomDataForSchema(schema)));
  }

  static generateRandomDataByClassUid(schemas: OcsfSchema[], classUid: number): any | null {
    const schema = schemas.find((s) => s['class_uid'] === classUid);
    return schema ? this.generateRandomDataForSchema(schema) : null;
  }

  static generateSpecializedData(schema: OcsfSchema): any {
    switch (schema['class_uid']) {
      case 1001:
        return this.generateFileActivityData();
      case 1002:
        return this.generateProcessActivityData();
      case 1003:
        return this.generateNetworkActivityData();
      case 1004:
        return this.generateRegistryActivityData();
      case 1006:
        return this.generateDnsActivityData();
      case 1007:
        return this.generateAuthenticationActivityData();
      case 1008:
        return this.generateHttpActivityData();
      case 1010:
        return this.generateFileMetadataData();
      case 1013:
        return this.generateScheduledTaskActivityData();
      case 1014:
        return this.generateServiceActivityData();
      case 1015:
        return this.generateUsbActivityData();
      case 1016:
        return this.generateProcessNetworkActivityData();
      case 1017:
        return this.generateProcessRegistryActivityData();
      case 1018:
        return this.generateNetworkConnectionActivityData();
      case 1019:
        return this.generateNetworkPacketActivityData();
      case 1020:
        return this.generateHttpSessionActivityData();
      case 1021:
        return this.generateEmailActivityData();
      case 1022:
        return this.generateUserLoginActivityData();
      case 1023:
        return this.generateFilePermissionChangeActivityData();
      case 1024:
        return this.generateProcessCrashActivityData();
      case 1025:
        return this.generateDatabaseActivityData();
      case 1026:
        return this.generateMalwareDetectionActivityData();
      case 1027:
        return this.generateVpnActivityData();
      case 1029:
        return this.generateCloudStorageActivityData();
      case 1030:
        return this.generateWebProxyActivityData();
      case 1031:
        return this.generateVpnConnectionActivityData();
      case 1032:
        return this.generateMalwareActivityData();
      case 1033:
        return this.generateFirewallActivityData();
      case 1034:
        return this.generateIntrusionDetectionActivityData();
      case 1035:
        return this.generateSystemPerformanceActivityData();
      case 1036:
        return this.generateVulnerabilityActivityData();
      case 1040:
        return this.generateThreatIntelligenceActivityData();
      case 1041:
        return this.generateUserAccountActivityData();
      case 1042:
        return this.generateComplianceActivityData();
      case 4001:
        return this.generateProcessLifecycleActivityData();
      case 4002:
        return this.generateImageLoadActivityData();
      case 4003:
        return this.generateEmailUrlClickActivityData();
      case 4004:
        return this.generateDnsResponseActivityData();
      case 4005:
        return this.generateLoginFailureActivityData();
      case 4006:
        return this.generateCloudApiCallActivityData();
      case 4007:
        return this.generateEndpointDetectionAndResponseActivityData();
      case 4008:
        return this.generateContainerActivityData();
      case 4009:
        return this.generateNetworkFlowActivityData();
      case 4010:
        return this.generateSoftwareUpdateActivityData();
      case 4011:
        return this.generateHostActivityData();
      case 4012:
        return this.generateApplicationActivityData();
      case 4013:
        return this.generateSecurityAlertData();
      case 4014:
        return this.generateEmailDeliveryActivityData();
      case 4015:
        return this.generateWebTrafficActivityData();
      default:
        return null;
    }

  }

  private static generateFileActivityData(): any {
    return {
      class_uid: '1001',
      category_uid: '1',
      name: 'file_activity',
      time: new Date().toISOString(),
      activity_id: 'a2',
      src_ip: '192.168.1.50',
      user: 'john_doe',
      severity: 'medium',
      filename: 'confidential_report.pdf',
      file_path: '/home/user/documents',
      file_size: 2048,
      action: 'read',
      success: true
    };
  }

  private static generateProcessActivityData(): any {
    return {
      class_uid: 1002,
      category_uid: 1, 
      name: 'process_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: 'a' + Math.floor(Math.random() * 10000),
      src_ip: `10.0.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 255)}`,
      user: 'user' + Math.floor(Math.random() * 10),
      severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)],
      process_name: ['chrome.exe', 'explorer.exe', 'cmd.exe', 'notepad.exe'][Math.floor(Math.random() * 4)],
      process_id: Math.floor(Math.random() * 10000),
      parent_process_id: Math.floor(Math.random() * 10000),
      command_line: 'C:\\Program Files\\Example\\app.exe',
    };
  }

  private static generateNetworkActivityData(): any {
    const protocols = ['TCP', 'UDP', 'ICMP'];

    return {
      class_uid: 1003,
      category_uid: 1,
      name: 'network_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: 'a' + Math.floor(Math.random() * 10000),
      src_ip: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      destination_ip: `10.0.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 255)}`,
      source_port: Math.floor(Math.random() * 65535),
      destination_port: Math.floor(Math.random() * 65535),
      protocol: protocols[Math.floor(Math.random() * protocols.length)],
      bytes_sent: Math.floor(Math.random() * 100000),
      bytes_received: Math.floor(Math.random() * 100000),
      user: 'user' + Math.floor(Math.random() * 10),
      severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)],
    };
  }

  private static generateAuthenticationActivityData(): any {
    const statuses = ['success', 'failure', 'locked_out', 'password_expired'];
    const methods = ['password', 'otp', 'biometric', 'certificate'];

    return {
      class_uid: 1007,
      category_uid: 2,
      name: 'authentication_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: 'a' + Math.floor(Math.random() * 10000),
      user: 'user' + Math.floor(Math.random() * 10),
      src_ip: `172.16.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)],
      method: methods[Math.floor(Math.random() * methods.length)],
    };
  }

  private static generateRegistryActivityData(): any {
    return {
      registry_key: `HKEY_LOCAL_MACHINE\\Software\\Example${Math.floor(Math.random() * 10)}`,
      registry_value_name: 'Start',
      registry_value_data: '1',
      operation: ['create', 'modify', 'delete'][Math.floor(Math.random() * 3)],
      user: `user${Math.floor(Math.random() * 5)}`,
      status: ['success', 'failure'][Math.floor(Math.random() * 2)],
      process_name: `regedit.exe`,
      process_id: Math.floor(Math.random() * 10000),
    };
  }

  private static generateDnsActivityData(): any {
    return {
      domain: ['example.com', 'openai.com', 'github.com', 'google.com'][Math.floor(Math.random() * 4)],
      query_type: ['A', 'AAAA', 'MX', 'CNAME'][Math.floor(Math.random() * 4)],
      response_code: ['NOERROR', 'NXDOMAIN', 'SERVFAIL'][Math.floor(Math.random() * 3)],
      resolved_ips: [`192.168.1.${Math.floor(Math.random() * 255)}`],
      src_ip: `10.0.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 255)}`,
      user: `user${Math.floor(Math.random() * 5)}`,
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 7).toISOString(),
      class_uid: 1006,
      category_uid: 3,
      name: 'dns_activity',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateHttpActivityData(): any {
    return {
      url: ['https://example.com/login', 'https://openai.com/api', 'https://github.com/logout'][Math.floor(Math.random() * 3)],
      method: ['GET', 'POST', 'PUT', 'DELETE'][Math.floor(Math.random() * 4)],
      status_code: [200, 301, 403, 404, 500][Math.floor(Math.random() * 5)],
      user_agent: ['Mozilla/5.0', 'curl/7.68.0', 'PostmanRuntime/7.28.0'][Math.floor(Math.random() * 3)],
      src_ip: `10.0.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 255)}`,
      user: `user${Math.floor(Math.random() * 5)}`,
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 7).toISOString(),
      class_uid: 1008,
      category_uid: 3,
      name: 'http_activity',
      severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)],
    };
  }

  private static generateFileMetadataData(): any {
    const filenames = ['auth.log', 'report.docx', 'malware.exe', 'backup.zip'];
    const file = filenames[Math.floor(Math.random() * filenames.length)];

    return {
      file_path: `/var/log/${file}`,
      file_name: file,
      file_size: Math.floor(Math.random() * 10_000),
      file_type: ['log', 'document', 'executable', 'archive'][Math.floor(Math.random() * 4)],
      hash: Math.random().toString(36).substring(2, 18),
      src_ip: `10.0.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 255)}`,
      user: `user${Math.floor(Math.random() * 5)}`,
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 7).toISOString(),
      class_uid: 1010,
      category_uid: 1,
      name: 'file_metadata',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateScheduledTaskActivityData(): any {
    const operations = ['create', 'delete', 'update'];
    return {
      task_name: ['\\Microsoft\\Windows\\Defrag\\ScheduledDefrag', '\\Updater\\DailyCheck', '\\System\\BackupJob'][Math.floor(Math.random() * 3)],
      operation: operations[Math.floor(Math.random() * operations.length)],
      user: `user${Math.floor(Math.random() * 5)}`,
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 7).toISOString(),
      class_uid: 1013,
      category_uid: 3,
      name: 'scheduled_task_activity',
      severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)],
    };
  }

  private static generateServiceActivityData(): any {
    const operations = ['start', 'stop', 'restart'];
    const services = ['wuauserv', 'Spooler', 'Dnscache'];
    return {
      service_name: services[Math.floor(Math.random() * services.length)],
      operation: operations[Math.floor(Math.random() * operations.length)],
      user: `user${Math.floor(Math.random() * 5)}`,
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 7).toISOString(),
      class_uid: 1014,
      category_uid: 3,
      name: 'service_activity',
      severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)],
    };
  }

  private static generateUsbActivityData(): any {
    const operations = ['connect', 'disconnect'];
    return {
      device_id: `USB${Math.floor(100000 + Math.random() * 900000)}`,
      operation: operations[Math.floor(Math.random() * operations.length)],
      user: `user${Math.floor(Math.random() * 5)}`,
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 7).toISOString(),
      class_uid: 1015,
      category_uid: 3,
      name: 'usb_activity',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateProcessNetworkActivityData(): any {
    return {
      process_name: ['chrome.exe', 'node.exe', 'python.exe'][Math.floor(Math.random() * 3)],
      remote_ip: `192.168.1.${Math.floor(Math.random() * 255)}`,
      remote_port: 1024 + Math.floor(Math.random() * 48127),
      protocol: ['TCP', 'UDP'][Math.floor(Math.random() * 2)],
      action: ['connect', 'disconnect'][Math.floor(Math.random() * 2)],
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1016,
      category_uid: 3,
      name: 'process_network_activity',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateProcessRegistryActivityData(): any {
    return {
      process_name: ['explorer.exe', 'cmd.exe', 'powershell.exe'][Math.floor(Math.random() * 3)],
      registry_key: ['HKLM\\Software\\Microsoft', 'HKCU\\Control Panel'][Math.floor(Math.random() * 2)],
      operation: ['create', 'delete', 'modify'][Math.floor(Math.random() * 3)],
      result: ['success', 'failure'][Math.floor(Math.random() * 2)],
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1017,
      category_uid: 3,
      name: 'process_registry_activity',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateNetworkConnectionActivityData(): any {
    return {
      src_ip: `192.168.0.${Math.floor(Math.random() * 255)}`,
      dest_ip: `10.0.0.${Math.floor(Math.random() * 255)}`,
      src_port: 1024 + Math.floor(Math.random() * 48127),
      dest_port: 1024 + Math.floor(Math.random() * 48127),
      protocol: ['TCP', 'UDP'][Math.floor(Math.random() * 2)],
      state: ['established', 'closed', 'listening'][Math.floor(Math.random() * 3)],
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1018,
      category_uid: 3,
      name: 'network_connection_activity',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateNetworkPacketActivityData(): any {
    return {
      src_ip: `172.16.0.${Math.floor(Math.random() * 255)}`,
      dest_ip: `172.16.1.${Math.floor(Math.random() * 255)}`,
      packet_size: Math.floor(Math.random() * 1500) + 40,
      protocol: ['TCP', 'UDP', 'ICMP'][Math.floor(Math.random() * 3)],
      direction: ['inbound', 'outbound'][Math.floor(Math.random() * 2)],
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1019,
      category_uid: 3,
      name: 'network_packet_activity',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateHttpSessionActivityData(): any {
    return {
      session_id: `sess_${Math.random().toString(36).substring(2, 10)}`,
      src_ip: `10.10.10.${Math.floor(Math.random() * 255)}`,
      dest_ip: `192.168.1.${Math.floor(Math.random() * 255)}`,
      method: ['GET', 'POST', 'PUT', 'DELETE'][Math.floor(Math.random() * 4)],
      url: ['/login', '/api/data', '/logout'][Math.floor(Math.random() * 3)],
      response_code: [200, 301, 404, 500][Math.floor(Math.random() * 4)],
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1020,
      category_uid: 3,
      name: 'http_session_activity',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateEmailActivityData(): any {
    return {
      sender: `user${Math.floor(Math.random() * 10)}@example.com`,
      recipient: `user${Math.floor(Math.random() * 10)}@example.com`,
      subject: ['Hello', 'Important Update', 'Meeting Request'][Math.floor(Math.random() * 3)],
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1021,
      category_uid: 4,
      name: 'email_activity',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateUserLoginActivityData(): any {
    return {
      user: `user${Math.floor(Math.random() * 10)}`,
      success: Math.random() < 0.8, // %80 başarılı giriş
      ip_address: `192.168.0.${Math.floor(Math.random() * 255)}`,
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1022,
      category_uid: 4,
      name: 'user_login_activity',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateFilePermissionChangeActivityData(): any {
    return {
      file_path: `/var/log/syslog${Math.floor(Math.random() * 10)}`,
      old_permissions: 'rw-r--r--',
      new_permissions: 'rwxr-xr-x',
      user: `user${Math.floor(Math.random() * 10)}`,
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1023,
      category_uid: 1,
      name: 'file_permission_change_activity',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateProcessCrashActivityData(): any {
    return {
      process_name: `process${Math.floor(Math.random() * 100)}`,
      exit_code: Math.floor(Math.random() * 256),
      reason: ['Segmentation Fault', 'Access Violation', 'Illegal Instruction'][Math.floor(Math.random() * 3)],
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1024,
      category_uid: 2,
      name: 'process_crash_activity',
      severity: ['medium', 'high', 'critical'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateDatabaseActivityData(): any {
    return {
      query: ['SELECT * FROM users', 'UPDATE orders SET status="shipped"', 'DELETE FROM logs'][Math.floor(Math.random() * 3)],
      user: `dbuser${Math.floor(Math.random() * 10)}`,
      success: Math.random() < 0.9,
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1025,
      category_uid: 5,
      name: 'database_activity',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateMalwareDetectionActivityData(): any {
    return {
      malware_name: ['Trojan.Generic', 'Worm.AutoRun', 'Ransom.Crypt'][Math.floor(Math.random() * 3)],
      detected_on: `host${Math.floor(Math.random() * 10)}`,
      detection_method: ['signature', 'heuristic', 'behavioral'][Math.floor(Math.random() * 3)],
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1026,
      category_uid: 6,
      name: 'malware_detection_activity',
      severity: ['medium', 'high', 'critical'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateVpnActivityData(): any {
    return {
      user: `user${Math.floor(Math.random() * 10)}`,
      vpn_server: `vpn${Math.floor(Math.random() * 5)}.example.com`,
      connection_status: ['connected', 'disconnected'][Math.floor(Math.random() * 2)],
      ip_address: `10.8.0.${Math.floor(Math.random() * 255)}`,
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1027,
      category_uid: 7,
      name: 'vpn_activity',
      severity: ['low', 'medium'][Math.floor(Math.random() * 2)],
    };
  }

  private static generateCloudStorageActivityData(): any {
    return {
      user: `user${Math.floor(Math.random() * 10)}`,
      action: ['upload', 'download', 'delete'][Math.floor(Math.random() * 3)],
      file_name: `file${Math.floor(Math.random() * 100)}.txt`,
      file_size_kb: Math.floor(Math.random() * 10000),
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1029,
      category_uid: 9,
      name: 'cloud_storage_activity',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateWebProxyActivityData(): any {
    return {
      user: `user${Math.floor(Math.random() * 10)}`,
      url: ['http://example.com', 'https://openai.com', 'https://github.com'][Math.floor(Math.random() * 3)],
      action: ['allow', 'deny', 'redirect'][Math.floor(Math.random() * 3)],
      response_code: [200, 301, 403, 404][Math.floor(Math.random() * 4)],
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1030,
      category_uid: 10,
      name: 'web_proxy_activity',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateVpnConnectionActivityData(): any {
    return {
      user: `user${Math.floor(Math.random() * 10)}`,
      vpn_server: `vpn${Math.floor(Math.random() * 5)}.example.com`,
      connection_duration_sec: Math.floor(Math.random() * 3600),
      connection_status: ['connected', 'disconnected'][Math.floor(Math.random() * 2)],
      ip_address: `10.8.0.${Math.floor(Math.random() * 255)}`,
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1031,
      category_uid: 7,
      name: 'vpn_connection_activity',
      severity: ['low', 'medium'][Math.floor(Math.random() * 2)],
    };
  }

  private static generateMalwareActivityData(): any {
    return {
      malware_name: ['TrojanX', 'WannaCry', 'NotPetya'][Math.floor(Math.random() * 3)],
      action_taken: ['quarantined', 'removed', 'detected'][Math.floor(Math.random() * 3)],
      affected_host: `host${Math.floor(Math.random() * 100)}`,
      detected_time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1032,
      category_uid: 12,
      name: 'malware_activity',
      severity: ['medium', 'high', 'critical'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateFirewallActivityData(): any {
    return {
      src_ip: `192.168.1.${Math.floor(Math.random() * 255)}`,
      dest_ip: `10.0.0.${Math.floor(Math.random() * 255)}`,
      protocol: ['TCP', 'UDP', 'ICMP'][Math.floor(Math.random() * 3)],
      action: ['allowed', 'blocked'][Math.floor(Math.random() * 2)],
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1033,
      category_uid: 13,
      name: 'firewall_activity',
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateIntrusionDetectionActivityData(): any {
    return {
      intrusion_type: ['SQL Injection', 'XSS', 'DDoS'][Math.floor(Math.random() * 3)],
      source_ip: `172.16.0.${Math.floor(Math.random() * 255)}`,
      target_ip: `10.1.1.${Math.floor(Math.random() * 255)}`,
      detected_time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1034,
      category_uid: 14,
      name: 'intrusion_detection_activity',
      severity: ['high', 'critical'][Math.floor(Math.random() * 2)],
    };
  }

  private static generateSystemPerformanceActivityData(): any {
    return {
      cpu_usage_percent: Math.floor(Math.random() * 100),
      memory_usage_percent: Math.floor(Math.random() * 100),
      disk_io_ops: Math.floor(Math.random() * 1000),
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1035,
      category_uid: 15,
      name: 'system_performance_activity',
      severity: ['low', 'medium'][Math.floor(Math.random() * 2)],
    };
  }

  private static generateVulnerabilityActivityData(): any {
    return {
      vulnerability_id: `CVE-202${Math.floor(Math.random() * 10)}-${Math.floor(1000 + Math.random() * 9000)}`,
      severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)],
      description: 'Sample vulnerability description',
      detected_time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 48).toISOString(),
      class_uid: 1036,
      category_uid: 16,
      name: 'vulnerability_activity',
    };
  }

  private static generateThreatIntelligenceActivityData(): any {
    return {
      threat_id: `threat-${Math.floor(Math.random() * 10000)}`,
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
      description: 'Threat intel description sample',
      detected_time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      class_uid: 1040,
      category_uid: 20,
      name: 'threat_intelligence_activity',
    };
  }

  private static generateUserAccountActivityData(): any {
    return {
      user: `user${Math.floor(Math.random() * 20)}`,
      action: ['created', 'deleted', 'modified'][Math.floor(Math.random() * 3)],
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 12).toISOString(),
      class_uid: 1041,
      category_uid: 21,
      name: 'user_account_activity',
    };
  }

  private static generateComplianceActivityData(): any {
    return {
      compliance_standard: ['PCI-DSS', 'HIPAA', 'GDPR'][Math.floor(Math.random() * 3)],
      status: ['passed', 'failed', 'warning'][Math.floor(Math.random() * 3)],
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 72).toISOString(),
      class_uid: 1042,
      category_uid: 22,
      name: 'compliance_activity',
    };
  }

  private static generateProcessLifecycleActivityData(): any {
    return {
      class_uid: 4001, 
      category_uid: 1,
      name: 'process_lifecycle_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: ['create', 'terminate', 'suspend', 'resume'][Math.floor(Math.random() * 4)],
      process_name: ['svchost.exe', 'powershell.exe', 'explorer.exe'][Math.floor(Math.random() * 3)],
      process_id: Math.floor(Math.random() * 50000),
      parent_process_id: Math.floor(Math.random() * 50000),
      user: `user${Math.floor(Math.random() * 5)}`,
      severity: ['low', 'medium'][Math.floor(Math.random() * 2)],
    };
  }

  private static generateImageLoadActivityData(): any {
    return {
      class_uid: 4002, 
      category_uid: 1,
      name: 'image_load_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: 'load',
      filename: ['kernel32.dll', 'ntdll.dll', 'user32.dll', 'malicious.dll'][Math.floor(Math.random() * 4)],
      file_path: 'C:\\Windows\\System32\\',
      process_name: ['chrome.exe', 'explorer.exe'][Math.floor(Math.random() * 2)],
      process_id: Math.floor(Math.random() * 50000),
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateEmailUrlClickActivityData(): any {
    return {
      class_uid: 4003, 
      category_uid: 4,
      name: 'email_url_click_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: 'click',
      src_ip: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      user: `email_user${Math.floor(Math.random() * 10)}`,
      url: ['http://malicious.com/phish', 'https://safe-site.com/doc', 'http://example.com/ad'][Math.floor(Math.random() * 3)],
      severity: ['medium', 'high', 'critical'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateDnsResponseActivityData(): any {
    return {
      class_uid: 4004, 
      category_uid: 3,
      name: 'dns_response_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: 'response',
      domain: ['bad-domain.com', 'google.com', 'microsoft.com'][Math.floor(Math.random() * 3)],
      resolved_ips: [`${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`],
      response_code: ['NOERROR', 'NXDOMAIN'][Math.floor(Math.random() * 2)],
      src_ip: `10.0.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 255)}`,
      severity: ['low', 'medium'][Math.floor(Math.random() * 2)],
    };
  }

  private static generateLoginFailureActivityData(): any {
    return {
      class_uid: 4005, 
      category_uid: 2,
      name: 'login_failure_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: 'authenticate',
      user: `failed_user${Math.floor(Math.random() * 20)}`,
      src_ip: `203.0.113.${Math.floor(Math.random() * 255)}`,
      status: 'failure',
      reason: ['invalid_password', 'account_locked', 'user_not_found'][Math.floor(Math.random() * 3)],
      severity: ['medium', 'high'][Math.floor(Math.random() * 2)],
    };
  }

  private static generateCloudApiCallActivityData(): any {
    return {
      class_uid: 4006, 
      category_uid: 9, 
      name: 'cloud_api_call_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: ['invoke', 'create', 'delete', 'update'][Math.floor(Math.random() * 4)],
      cloud_provider: ['AWS', 'Azure', 'GCP'][Math.floor(Math.random() * 3)],
      api_service: ['EC2', 'S3', 'IAM', 'VM'][Math.floor(Math.random() * 4)],
      api_method: ['RunInstances', 'GetObject', 'CreateUser', 'StopVM'][Math.floor(Math.random() * 4)],
      src_ip: `52.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`, // Public IP
      user: `cloud_admin${Math.floor(Math.random() * 5)}`,
      status: ['success', 'failure'][Math.floor(Math.random() * 2)],
      severity: ['medium', 'high'][Math.floor(Math.random() * 2)],
    };
  }

  private static generateEndpointDetectionAndResponseActivityData(): any {
    return {
      class_uid: 4007, 
      category_uid: 14, 
      name: 'endpoint_detection_response_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: 'detection',
      host_name: `host-win-${Math.floor(Math.random() * 100)}`,
      detection_name: ['SuspiciousProcessExecution', 'MalwareDropper', 'RansomwareActivity'][Math.floor(Math.random() * 3)],
      action_taken: ['alerted', 'quarantined', 'blocked'][Math.floor(Math.random() * 3)],
      process_name: ['evil.exe', 'powershell.exe', 'cmd.exe'][Math.floor(Math.random() * 3)],
      severity: ['high', 'critical'][Math.floor(Math.random() * 2)],
    };
  }

  private static generateContainerActivityData(): any {
    return {
      class_uid: 4008, 
      category_uid: 2, 
      name: 'container_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: ['create', 'start', 'stop', 'delete'][Math.floor(Math.random() * 4)],
      container_id: `con-${Math.random().toString(36).substring(2, 12)}`,
      image_name: ['nginx:latest', 'ubuntu:20.04', 'alpine:3.14'][Math.floor(Math.random() * 3)],
      user: `docker_user${Math.floor(Math.random() * 5)}`,
      severity: ['low', 'medium'][Math.floor(Math.random() * 2)],
    };
  }

  private static generateNetworkFlowActivityData(): any {
    return {
      class_uid: 4009, 
      category_uid: 3, 
      name: 'network_flow_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: 'flow',
      src_ip: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      dest_ip: `10.0.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      src_port: Math.floor(Math.random() * (65535 - 1024 + 1)) + 1024,
      dest_port: [80, 443, 22, 3389, 8080][Math.floor(Math.random() * 5)],
      protocol: ['TCP', 'UDP'][Math.floor(Math.random() * 2)],
      bytes_in: Math.floor(Math.random() * 1000000),
      bytes_out: Math.floor(Math.random() * 1000000),
      duration_seconds: Math.floor(Math.random() * 300),
      severity: ['low'][Math.floor(Math.random() * 1)],
    };
  }

  private static generateSoftwareUpdateActivityData(): any {
    return {
      class_uid: 4010, 
      category_uid: 3, 
      name: 'software_update_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: ['install', 'uninstall', 'update', 'rollback'][Math.floor(Math.random() * 4)],
      software_name: ['Chrome', 'Firefox', 'Adobe Reader', 'VLC'][Math.floor(Math.random() * 4)],
      version: `v${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 20)}.${Math.floor(Math.random() * 30)}`,
      status: ['success', 'failure'][Math.floor(Math.random() * 2)],
      user: `system_admin${Math.floor(Math.random() * 3)}`,
      severity: ['low', 'medium'][Math.floor(Math.random() * 2)],
    };
  }

  private static generateHostActivityData(): any {
    return {
      class_uid: 4011, 
      category_uid: 2, 
      name: 'host_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: ['startup', 'shutdown', 'reboot', 'update'][Math.floor(Math.random() * 4)],
      host_name: `server-${Math.floor(Math.random() * 100)}`,
      os_version: ['Windows Server 2019', 'Ubuntu 22.04 LTS', 'macOS Sonoma'][Math.floor(Math.random() * 3)],
      cpu_load_percent: Math.floor(Math.random() * 100),
      memory_usage_mb: Math.floor(Math.random() * 8192) + 1024,
      severity: ['low', 'medium'][Math.floor(Math.random() * 2)],
    };
  }

  private static generateApplicationActivityData(): any {
    return {
      class_uid: 4012, 
      category_uid: 1, 
      name: 'application_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: ['launch', 'crash', 'update', 'configuration_change'][Math.floor(Math.random() * 4)],
      application_name: ['Microsoft Word', 'VS Code', 'Zoom', 'Slack'][Math.floor(Math.random() * 4)],
      application_version: `${Math.floor(Math.random() * 5)}.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 5)}`,
      user: `app_user${Math.floor(Math.random() * 10)}`,
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateSecurityAlertData(): any {
    return {
      class_uid: 4013, 
      category_uid: 14, 
      name: 'security_alert',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      alert_id: `ALERT-${Math.floor(100000 + Math.random() * 900000)}`,
      alert_name: ['Suspicious Login Attempt', 'Port Scan Detected', 'Malware Download Blocked', 'Data Exfiltration Attempt'][Math.floor(Math.random() * 4)],
      src_ip: `1.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`, // Dış IP
      dest_ip: `192.168.1.${Math.floor(Math.random() * 255)}`,
      threat_level: ['info', 'low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 5)],
      action_taken: ['blocked', 'alerted', 'quarantined', 'none'][Math.floor(Math.random() * 4)],
      severity: ['medium', 'high', 'critical'][Math.floor(Math.random() * 3)],
    };
  }

  private static generateEmailDeliveryActivityData(): any {
    return {
      class_uid: 4014, 
      category_uid: 4, 
      name: 'email_delivery_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: 'deliver',
      sender_address: `sender${Math.floor(Math.random() * 5)}@example.com`,
      recipient_address: `recipient${Math.floor(Math.random() * 5)}@example.com`,
      subject: ['Your Order Confirmation', 'Urgent: Password Reset', 'Invoice #[RANDOM_NUM]', 'Holiday Greetings'][Math.floor(Math.random() * 4)],
      delivery_status: ['delivered', 'bounced', 'quarantined'][Math.floor(Math.random() * 3)],
      attachment_count: Math.floor(Math.random() * 3),
      severity: ['low', 'medium'][Math.floor(Math.random() * 2)],
    };
  }

  private static generateWebTrafficActivityData(): any {
    return {
      class_uid: 4015,
      category_uid: 3, 
      name: 'web_traffic_activity',
      time: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
      activity_id: 'request',
      url: ['https://example.com/page1', 'https://malicious.site/download', 'https://news.com/article'][Math.floor(Math.random() * 3)],
      http_method: ['GET', 'POST'][Math.floor(Math.random() * 2)],
      http_status_code: [200, 302, 404, 500][Math.floor(Math.random() * 4)],
      user_agent: ['Chrome/120', 'Firefox/123', 'Edge/119'][Math.floor(Math.random() * 3)],
      src_ip: `172.16.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      bytes_sent: Math.floor(Math.random() * 5000),
      bytes_received: Math.floor(Math.random() * 500000),
      severity: ['low', 'medium'][Math.floor(Math.random() * 2)],
    };
  }

}
