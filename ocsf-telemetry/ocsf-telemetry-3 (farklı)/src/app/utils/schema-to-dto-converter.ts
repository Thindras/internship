import { Injectable } from '@angular/core';
import { OcsfSchema } from '../services/ocsf-schema.service';

@Injectable({ providedIn: 'root' })
export class SchemaToDtoConverter {
  static toPascalCase(str: string): string {
    return str
      .replace(/(_|-|\s)+(.)?/g, (_, __, chr) => (chr ? chr.toUpperCase() : ''))
      .replace(/^\w/, c => c.toUpperCase());
  }

  static getType(propDetails: any): string {
    if (propDetails.enum) {
      return Object.keys(propDetails.enum).map(k => `'${k}'`).join(' | ');
    }

    if (propDetails.requirement === 'required' && propDetails.group === 'primary') {
      return 'string'; // tahmini type
    }

    return 'any';
  }

  static convert(schema: OcsfSchema): string {
    const interfaceName = this.toPascalCase(schema.name);
    const lines: string[] = [`export interface ${interfaceName} {`];

    const attributes = schema.attributes ?? {};
    for (const [propName, propDetails] of Object.entries(attributes)) {
      const optional = propDetails.requirement !== 'required' ? '?' : '';
      const tsType = this.getType(propDetails);
      lines.push(`  ${propName}${optional}: ${tsType};`);
    }

    lines.push('}');
    return lines.join('\n');
  }

  static generateAllDtos(schemas: OcsfSchema[]): { fileName: string; content: string }[] {
    return schemas.map(schema => {
      const fileName = `${this.toPascalCase(schema.name)}.ts`;
      const content = this.convert(schema);
      return { fileName, content };
    });
  }
}
