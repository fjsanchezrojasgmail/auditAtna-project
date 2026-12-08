import { DomainResource } from "../base/DomainResource";
import { Reference } from "../datatypes/Reference";
import { Ratio } from "./Observation";
import { CodeableConcept } from "./Practitioner";

export interface MedicationIngredient {
    itemCodeableConcept?: CodeableConcept;
    itemReference?: Reference;
    isActive?: boolean;
    strength?: Ratio;
}

export interface MedicationBatch {
    lotNumber?: string;
    expirationDate?: string;
}

export interface Medication extends DomainResource {
    resourceType: "Medication";
    id?: string;
    code?: CodeableConcept;
    status?: "active" | "inactive" | "entered-in-error";
    manufacturer?: Reference;
    form?: CodeableConcept;
    amount?: Ratio;
    ingredient?: MedicationIngredient[];
    batch?: MedicationBatch;
}
