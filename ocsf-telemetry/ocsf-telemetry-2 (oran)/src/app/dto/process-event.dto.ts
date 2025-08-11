export interface ProcessEvent {
  time: string;
  class_uid: string; // "process_activity"
  activity_id: string;
  process_name: string;
  pid: number;
  user: string;
  severity: string;
}
