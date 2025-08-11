import { OcsfEvent } from '../base/ocsf-event.model';
import { RiskDetails } from '../objects/risk-details.model';
import { OcsfCategoryUid, OcsfClassUid } from '../enums';
export class DetectionFinding extends OcsfEvent {
    risk_details: RiskDetails;
    constructor(p?: Partial<DetectionFinding>) {
        super(OcsfClassUid.DETECTION_FINDING);
        this.category_uid = OcsfCategoryUid.FINDINGS;
        this.category_name = 'Findings';
        this.risk_details = new RiskDetails();
        Object.assign(this, p);
    }
}