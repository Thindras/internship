import { OcsfObject } from '../base/ocsf-object.model';
export class ConnectionInfo extends OcsfObject {
    protocol_name?: string;
    direction?: 'inbound' | 'outbound';
    constructor(p?: Partial<ConnectionInfo>) { super(); Object.assign(this, p); }
}
