import { OcsfObject } from '../base/ocsf-object.model';
export class Countermeasure extends OcsfObject {
    name?: string;
    type?: string;
    desc?: string;
    constructor(p?: Partial<Countermeasure>) { super(); Object.assign(this, p); }
}