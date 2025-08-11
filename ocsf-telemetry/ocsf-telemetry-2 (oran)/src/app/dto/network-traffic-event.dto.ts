export interface NetworkTrafficEvent {
  time: string;          // ISO-8601 tarih (örnek: "2025-07-13T14:00:00Z")
  class_uid: string;     // Olay türü (örnek: "network_traffic")
  activity_id: string;   // Eşsiz olay ID’si
  src_ip: string;        // Kaynak IP
  dst_ip: string;        // Hedef IP
  protocol: string;      // Protokol ("TCP", "UDP", "ICMP", vb.)
  src_port: number;      // Kaynak port
  dst_port: number;      // Hedef port
  severity: string;      // ("low", "medium", "high", "critical")
}
