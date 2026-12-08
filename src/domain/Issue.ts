import { CodeableConcept } from "./fhir/r4/basic-resources/Practitioner";

export declare class Issue {
    id: string;
    severity: string;
    diagnostics: string;
    details: CodeableConcept;
    location: Array<string>;
}
