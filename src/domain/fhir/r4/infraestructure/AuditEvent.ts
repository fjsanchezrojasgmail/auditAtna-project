import { Coding } from "../datatypes/Coding";
import { Identifier } from '../datatypes/Indentifier';


export interface AuditEvent {
resourceType: "AuditEvent";
id?: string;
type: { system: string; code: string; display?: string };
action: "C" | "R" | "U" | "D" | "E" | "I";
recorded: string;
outcome?: "0" | "4" | "8" | "12";
agent: Array<{
who?: { reference?: string; display?: string };
requestor?: boolean;
}>;
source: { observer: { display: string } };
entity?: Array<{
what?: { reference?: string };
type?: { system: string; code: string };
}>;
}


/**
 * Interface que modela el tipo AuditEvent de FHIR
 */
export interface AuditEventApp {
  id?: string;
  action?: string;
  entityReference?: string;
  entityQuery?: string;
  subtype?: Coding[];
}
