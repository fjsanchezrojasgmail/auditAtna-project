import {
  Identifier,
  CodeableConcept,
  Period,
  Reference
} from './Indentifier';
import { Meta } from './fhir/r4/Patient';
import { Extension } from './Extension';
import { Narrative, Quantity } from './fhir/r4/basic-resources/RequestGroup';
import { Address } from './Organization';

export interface Claim {
  resourceType: 'Claim';
  id?: string;
  meta?: Meta;
  implicitRules?: string;
  language?: string;
  text?: Narrative;
  contained?: any[];
  extension?: Extension[];
  modifierExtension?: Extension[];

  identifier?: Identifier[];
  status: 'active' | 'cancelled' | 'draft' | 'entered-in-error';
  type: CodeableConcept;
  subType?: CodeableConcept;
  use: 'claim' | 'preauthorization' | 'predetermination';
  patient: Reference;
  billablePeriod?: Period;
  created: string; // dateTime
  enterer?: Reference;
  insurer?: Reference;
  provider: Reference;
  priority: CodeableConcept;
  fundsReserve?: CodeableConcept;
  related?: ClaimRelated[];
  prescription?: Reference;
  originalPrescription?: Reference;
  payee?: ClaimPayee;
  referral?: Reference;
  facility?: Reference;
  careTeam?: ClaimCareTeam[];
  supportingInfo?: ClaimSupportingInfo[];
  diagnosis?: ClaimDiagnosis[];
  procedure?: ClaimProcedure[];
  insurance: ClaimInsurance[];
  accident?: ClaimAccident;
  item?: ClaimItem[];
  total?: Money;
}

export interface ClaimRelated {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  claim?: Reference;
  relationship?: CodeableConcept;
  reference?: Identifier;
}

export interface ClaimPayee {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  type: CodeableConcept;
  party?: Reference;
}

export interface ClaimCareTeam {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  sequence: number;
  provider: Reference;
  responsible?: boolean;
  role?: CodeableConcept;
  qualification?: CodeableConcept;
}

export interface ClaimSupportingInfo {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  sequence: number;
  category: CodeableConcept;
  code?: CodeableConcept;

  // timing[x]
  timingDate?: string;
  timingPeriod?: Period;

  // value[x]
  valueBoolean?: boolean;
  valueString?: string;
  valueQuantity?: Quantity;
  valueAttachment?: any; // o import { Attachment } from './RequestGroup'
  valueReference?: Reference;

  reason?: CodeableConcept;
}

export interface ClaimDiagnosis {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  sequence: number;

  // diagnosis[x]
  diagnosisCodeableConcept?: CodeableConcept;
  diagnosisReference?: Reference;

  type?: CodeableConcept[];
  onAdmission?: CodeableConcept;
  packageCode?: CodeableConcept;
}

export interface ClaimProcedure {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  sequence: number;
  type?: CodeableConcept[];
  date?: string;

  // procedure[x]
  procedureCodeableConcept?: CodeableConcept;
  procedureReference?: Reference;

  udi?: Reference[];
}

export interface ClaimInsurance {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  sequence: number;
  focal: boolean;
  identifier?: Identifier;
  coverage: Reference;
  businessArrangement?: string;
  preAuthRef?: string[];
  claimResponse?: Reference;
}

export interface ClaimAccident {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  date: string;
  type?: CodeableConcept;

  // location[x]
  locationAddress?: Address;
  locationReference?: Reference;
}

export interface ClaimItem {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  sequence: number;
  careTeamSequence?: number[];
  diagnosisSequence?: number[];
  procedureSequence?: number[];
  informationSequence?: number[];
  revenue?: CodeableConcept;
  category?: CodeableConcept;
  productOrService: CodeableConcept;
  modifier?: CodeableConcept[];
  programCode?: CodeableConcept[];

  // serviced[x]
  servicedDate?: string;
  servicedPeriod?: Period;

  // location[x]
  locationCodeableConcept?: CodeableConcept;
  locationAddress?: Address;
  locationReference?: Reference;

  quantity?: Quantity;
  unitPrice?: Money;
  factor?: number;
  net?: Money;
  udi?: Reference[];
  bodySite?: CodeableConcept;
  subSite?: CodeableConcept[];
  encounter?: Reference[];
  detail?: ClaimItemDetail[];
}

export interface ClaimItemDetail {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  sequence: number;
  revenue?: CodeableConcept;
  category?: CodeableConcept;
  productOrService: CodeableConcept;
  modifier?: CodeableConcept[];
  programCode?: CodeableConcept[];
  quantity?: Quantity;
  unitPrice?: Money;
  factor?: number;
  net?: Money;
  udi?: Reference[];
  subDetail?: ClaimItemSubDetail[];
}

export interface ClaimItemSubDetail {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  sequence: number;
  revenue?: CodeableConcept;
  category?: CodeableConcept;
  productOrService: CodeableConcept;
  modifier?: CodeableConcept[];
  programCode?: CodeableConcept[];
  quantity?: Quantity;
  unitPrice?: Money;
  factor?: number;
  net?: Money;
  udi?: Reference[];
}

export interface Money {
  id?: string;
  extension?: Extension[];
  value?: number;
  currency?: string; // Código ISO 4217 (ej. 'EUR')
}
