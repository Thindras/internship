import { saveAs } from 'file-saver';

export function exportEventsToJsonFile(events: any[], filename: string = 'mock-events.json') {
  const blob = new Blob([JSON.stringify(events, null, 2)], { type: 'application/json' });
  saveAs(blob, filename);
}
