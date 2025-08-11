import { Injectable } from '@angular/core';
import * as OCSF from '@models/ocsf.model';
import { Observable } from 'rxjs'; 

@Injectable({
  providedIn: 'root'
})
export class OcsfDataGeneratorService {

  private worker: Worker;

  constructor() {
    this.worker = new Worker(new URL('../workers/data-generator.worker', import.meta.url), { type: 'module' });
  }

  /**
   * Belirtilen OCSF sınıfı ve sayısına göre rastgele veri üretir.
   * Bu işlem bir Web Worker'da asenkron olarak gerçekleştirilir.
   * @param classUid Üretilecek verinin OCSF sınıf UID'si.
   * @param count Üretilecek olay sayısı.
   * @returns Bir Observable, üretilen OCSF olayları dizisini döndürür.
   */
  generateData(classUid: OCSF.OcsfClassUid, count: number): Observable<OCSF.OcsfEvent[]> {
    return new Observable(observer => {

      this.worker.onmessage = ({ data }) => {
        observer.next(data); 
        observer.complete(); 
      };

      this.worker.onerror = (error) => {
        observer.error(error); 
      };

      this.worker.postMessage({ classUid, count });
    });
  }
}
