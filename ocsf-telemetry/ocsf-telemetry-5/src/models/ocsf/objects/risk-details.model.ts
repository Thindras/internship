import { OcsfObject } from '../base/ocsf-object.model';
export class RiskDetails extends OcsfObject {
    score?: number;
    level?: string;
    factors?: string[];
    constructor(p?: Partial<RiskDetails>) { super(); Object.assign(this, p); }
}