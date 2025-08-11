export interface FileEvent {
  time: string;
  class_uid: string; // "file_activity"
  activity_id: string;
  file_path: string;
  action: string; // "create", "read", "write", "delete"
  user: string;
  severity: string;
}
