import { AuditEvent } from "../../../domain/fhir/r4/infraestructure/AuditEvent";
import { AuditRepository } from "../../../domain/repositories/AuditRepository";
export class JsonServerAuditRepository implements AuditRepository {
constructor(private readonly baseUrl: string) {}
async create(event: AuditEvent): Promise<AuditEvent> {
const r = await fetch(`${this.baseUrl}/auditEvents`, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(event)
});
if (!r.ok) throw new Error("Error guardando AuditEvent");
return r.json() as Promise<AuditEvent>;
}
async findAll(): Promise<AuditEvent[]> {
const r = await fetch(`${this.baseUrl}/auditEvents`);
if (!r.ok) throw new Error("Error consultando auditoría");
return r.json() as Promise<AuditEvent[]>;
}
}
