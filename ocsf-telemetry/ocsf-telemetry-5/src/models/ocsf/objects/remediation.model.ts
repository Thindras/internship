import { OcsfObject } from '../base/ocsf-object.model';
import { RemediationStatusId } from '../enums';
export class Remediation extends OcsfObject {
    name?: string;
    desc?: string;
    status_id?: RemediationStatusId;
    constructor(p?: Partial<Remediation>) { super(); Object.assign(this, p); }
}