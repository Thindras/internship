export interface AuthenticationEvent {
  time: string;          // ISO-8601 tarih (örnek: "2025-07-13T14:00:00Z")
  class_uid: string;     // Olay türü (örnek: "authentication")
  activity_id: string;   // Olayın eşsiz ID’si
  src_ip: string;        // Kaynak IP adresi
  user: string;          // Kullanıcı adı
  severity: string;      // Olayın ciddiyeti ("low", "medium", "high", "critical")
  status: string;        // Durum ("success", "failure")
}
