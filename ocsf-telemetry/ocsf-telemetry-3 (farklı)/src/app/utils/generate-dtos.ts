import { OcsfSchemaService } from '../services/ocsf-schema.service';
import { SchemaToDtoConverter } from './schema-to-dto-converter';

export async function generateDtos(schemaService: OcsfSchemaService): Promise<void> {
  await schemaService.loadAllSchemas();
  const schemas = schemaService.getAllSchemas();

  const dtoList = schemas.map(schema => {
    return SchemaToDtoConverter.convert(schema);
  });

  console.log('%c✔ DTO’lar başarıyla üretildi', 'color: green');
  console.log(dtoList.join('\n\n'));
}
