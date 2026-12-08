import { CodeableConcept, Coding, Identifier, Period } from "../datatypes/Indentifier";
import { Extension } from "../base/Extension";
import { Address } from "./Organization";// o './Address' si lo has separado



export interface Meta {
  versionId?: string;
  lastUpdated?: string;
  source?: string;
  profile?: string[];
  security?: Coding[];
  tag?: Coding[];
}

/*export interface Extension {
  url: string;
  valueString?: string;
  valueBoolean?: boolean;
  valueInteger?: number;
  valueDecimal?: number;
  valueCode?: string;
  valueCodeableConcept?: CodeableConcept;
  extension?: Extension[];
}*/



export interface HumanName {
  id?: string;
  extension?: Extension[];
  use?: 'usual' | 'official' | 'temp' | 'nickname' | 'anonymous' | 'old' | 'maiden';
  text?: string;
  family?: string;
  given?: string[];
  prefix?: string[];
  suffix?: string[];
  period?: Period;
}





export interface Patient {
  resourceType: 'Patient';
  id?: string;
  meta?: Meta;
  extension?: Extension[];
  identifier?: Identifier[];
  active?: boolean;
  name?: HumanName[];
  gender?: 'male' | 'female' | 'other' | 'unknown';
  birthDate?: string;
  address?: Address[];
}

export namespace Patient {
  export const FATHERS_FAMILY = 'http://hl7.org';
  export const MOTHERS_FAMILY = 'http://hl7.org';
}

