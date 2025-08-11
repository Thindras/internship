import { OcsfEvent } from '../base/ocsf-event.model';
import { Compliance } from '../objects/compliance.model';
import { Remediation } from '../objects/remediation.model';
import { OcsfCategoryUid, OcsfClassUid } from '../enums';
export class ComplianceFinding extends OcsfEvent {
    compliance: Compliance;
    remediation?: Remediation;
    constructor(p?: Partial<ComplianceFinding>) {
        super(OcsfClassUid.COMPLIANCE_FINDING);
        this.category_uid = OcsfCategoryUid.FINDINGS;
        this.category_name = 'Findings';
        this.compliance = new Compliance();
        Object.assign(this, p);
    }
}