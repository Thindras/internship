import { OcsfEvent } from '../base/ocsf-event.model';
import { Finding } from '../objects/finding.model';
import { OcsfCategoryUid, OcsfClassUid } from '../enums';
export class SecurityFinding extends OcsfEvent {
    finding: Finding;
    constructor(p?: Partial<SecurityFinding>) {
        super(OcsfClassUid.SECURITY_FINDING);
        this.category_uid = OcsfCategoryUid.FINDINGS;
        this.category_name = 'Findings';
        this.finding = new Finding();
        Object.assign(this, p);
    }
}
