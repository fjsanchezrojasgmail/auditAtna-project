import { AuditEvent } from "../models/AuditEvent";
export interface AuditRepository {
create(event: AuditEvent): Promise<AuditEvent>;
findAll(): Promise<AuditEvent[]>;
}