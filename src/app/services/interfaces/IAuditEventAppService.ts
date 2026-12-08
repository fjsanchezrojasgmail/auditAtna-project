
import { Observable } from 'rxjs';
import { AuditEventApp } from '../../../domain/fhir/r4/infraestructure/AuditEvent';
import { OperationOutcome } from '../../../domain/fhir/r4/basic-resources/OperationOutcome';
import { AuditAction, AuditOutcome } from '../types/EntityReferenceData';

export interface IAuditEventAppDAOService {
    /**
     * Método para guardar la información contenida en el parámetro de entrada data.
     * @param data objeto con la información a guardar
     */
    create(data: AuditEventApp): Observable<OperationOutcome>;
}

export interface FhirCoding {
  system?: string;
  code: string;
  display?: string;
}
export interface FhirReference {
  reference?: string;
  display?: string;
  identifier?: { system?: string; value: string };
}
export interface AuditAgent {
  type?: FhirCoding[];
  role?: FhirCoding[];
  who?: FhirReference;
  name?: string;
  requestor: boolean;
  network?: { address?: string; type?: '1' | '2' | '3' | '4' | '5' };
}
export interface AuditEntity {
  what?: FhirReference;
  type?: FhirCoding;
  role?: FhirCoding;
  name?: string;
  description?: string;
}
export interface AuditEvent {
  resourceType: 'AuditEvent';
  id?: string;
  type: FhirCoding;
  subtype?: FhirCoding[];
  action?: AuditAction;
  recorded: string;


  outcome: AuditOutcome;
  outcomeDesc?: string;
  agent: AuditAgent[];
  source: { site?: string; observer: FhirReference; type?: FhirCoding[] };
  entity?: AuditEntity[];
}
export interface AuditUser {
  reference?: string;
  display?: string;
  identifier?: string;
}
export interface AuditSearchFilters {
  agent?: string;
  patient?: string;
  entity?: string;
  action?: AuditAction;
  outcome?: AuditOutcome;
  dateFrom?: string;
  dateTo?: string;
  count?: number;
}
export interface FhirBundle<T> {
  resourceType: 'Bundle';
  id?: string;
  type: string;
  total?: number;
  entry?: Array<{
    fullUrl?: string;
    resource: T;
    search?: { mode?: string };
  }>;
  link?: Array<{ relation: string; url: string }>;
}
