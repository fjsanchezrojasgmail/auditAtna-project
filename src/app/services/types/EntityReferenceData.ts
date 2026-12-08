import { Resource } from "../../../domain/fhir/r4/base/Resource";

export type EntityReferenceData =
  | Resource
  | Resource[]
  | string;

export type AuditAction = 'C' | 'R' | 'U' | 'D' | 'E' | 'I';
export type AuditOutcome = '0' | '4' | '8' | '12' | '16';
export type CrudOperation = 'CREATE' | 'READ' | 'UPDATE' | 'DELETE' | 'INITSESION';
