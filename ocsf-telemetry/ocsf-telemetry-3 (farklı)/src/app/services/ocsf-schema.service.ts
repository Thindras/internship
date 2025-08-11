import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface OcsfSchema {
  uid?: number;                  
  category?: string;             
  name: string;
  attributes?: Record<string, any>; 
  [key: string]: any;           
}

@Injectable({ providedIn: 'root' })
export class OcsfSchemaService {
  private schemas: OcsfSchema[] = [];
  private isLoaded = false;

  constructor(private http: HttpClient) {}

  async loadAllSchemas(): Promise<void> {
  if (this.isLoaded) return;

  const indexPath = 'assets/ocsf-schemas/index.json';
  try {
    const fileList = await this.http.get<string[]>(indexPath).toPromise();
    if (!fileList) {
      console.error('index.json boş veya yüklenemedi');
      return;
    }

    // Önce bütün dosyaları oku
    const rawSchemas = await Promise.all(fileList.map(filePath => 
      this.http.get<any>(`assets/ocsf-schemas/${filePath}`).toPromise()
        .catch(e => {
          console.error('Invalid schema at:', filePath, e);
          return null;
        })
    ));

    // Sadece geçerli olanları filtrele
    const validSchemas = rawSchemas.filter(s => s !== null);

    // Şemaları haritaya koy (name => schema)
    const schemaMap = new Map<string, any>();
    validSchemas.forEach(s => {
      if (s && s.name) schemaMap.set(s.name, s);
    });

    // Şimdi category ve uid atanması yap
    this.schemas = validSchemas.map(raw => {
      // uid yoksa -1
      const uid = typeof raw.uid === 'number' ? raw.uid : -1;

      // category varsa al, yoksa extends üzerinden al
      let category = typeof raw.category === 'string' ? raw.category : undefined;

      if (!category && typeof raw.extends === 'string') {
        const parent = schemaMap.get(raw.extends);
        category = parent?.category || 'unknown';
      }

      // name, caption veya dosya adı
      const name = raw.name || raw.caption || 'unknown';

      // attributes varsa al yoksa boş
      const attributes = raw.attributes || {};

      return { uid, category: category || 'unknown', name, attributes };
    });

    this.isLoaded = true;
  } catch (e) {
    console.error('Failed to load index.json', e);
  }
}


  getAllSchemas(): OcsfSchema[] {
    return this.schemas;
  }

  getSchemasByCategory(category: string): OcsfSchema[] {
    return this.schemas.filter((s) => s.category === category);
  }

  getSchemaByUid(uid: number): OcsfSchema | undefined {
    return this.schemas.find((s) => s.uid === uid);
  }
}
