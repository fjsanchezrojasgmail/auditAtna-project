import { ApiClient } from './../api-client';
import { AuditEvent } from "../../../domain/fhir/r4/infraestructure/AuditEvent";
import { AuditRepository } from "../../../domain/repositories/AuditRepository";

interface AuditBundle {
resourceType: "Bundle";
entry?: Array<{ resource: AuditEvent }>;
}
export class FhirAuditRepository implements AuditRepository {
constructor(private readonly api: ApiClient) {}
create(event: AuditEvent): Promise<AuditEvent> {
return this.api.post<AuditEvent>("/AuditEvent", event);
}
async findAll(): Promise<AuditEvent[]> {
const bundle = await this.api.get<AuditBundle>("/AuditEvent");
return (bundle.entry ?? []).map(e => e.resource);
}
}
