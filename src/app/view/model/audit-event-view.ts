export interface AuditEventView {
    id: string;
    date: Date;
    type: string;
    subtype: string;
    action: string;
    outcome: string;
    outcomeDescription?: string;
    agent?: string;
    resource?: string;
    application?: string;
    ipAddress?: string;
}
