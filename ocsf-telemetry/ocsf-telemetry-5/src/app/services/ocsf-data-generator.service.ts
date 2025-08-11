import { Injectable } from '@angular/core';
import * as OCSF from '@models/ocsf';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OcsfDataGeneratorService {
  private worker: Worker;
  constructor() {
    this.worker = new Worker(new URL('../workers/data-generator.worker', import.meta.url), { type: 'module' });
  }
  generateData(classUid: OCSF.OcsfClassUid, count: number): Observable<OCSF.OcsfEvent[]> {
    return new Observable(observer => {
      this.worker.onmessage = ({ data }) => {
        observer.next(data as OCSF.OcsfEvent[]);
        observer.complete();
      };
      this.worker.onerror = (error) => {
        console.error("Error from data-generator.worker:", error);
        observer.error(error);
      };
      this.worker.postMessage({ classUid, count });
    });
  }
}