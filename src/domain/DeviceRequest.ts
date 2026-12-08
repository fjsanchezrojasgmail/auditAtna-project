import { Identifier, Period, Reference } from './Indentifier';
import { CodeableConcept } from './CodeableConcept';
import { Meta } from './fhir/r4/Patient';
import { Extension } from './Extension';
import { Narrative, Quantity, Range, Timing } from './fhir/r4/basic-resources/RequestGroup';
import { Annotation } from './Annotation';

export interface DeviceRequest {
  resourceType: 'DeviceRequest';
  id?: string;
  meta?: Meta;
  implicitRules?: string;
  language?: string;
  text?: Narrative;
  contained?: any[];
  extension?: Extension[];
  modifierExtension?: Extension[];

  identifier?: Identifier[];
  instantiatesCanonical?: string[];
  instantiatesUri?: string[];
  basedOn?: Reference[];
  priorRequest?: Reference[];
  groupIdentifier?: Identifier;

  status?:
    | 'draft'
    | 'active'
    | 'on-hold'
    | 'revoked'
    | 'completed'
    | 'entered-in-error'
    | 'unknown';
  intent:
    | 'proposal'
    | 'plan'
    | 'directive'
    | 'order'
    | 'original-order'
    | 'reflex-order'
    | 'filler-order'
    | 'instance-order'
    | 'option';
  priority?: 'routine' | 'urgent' | 'asap' | 'stat';

  // code[x] (obligatorio en FHIR R4)
  codeReference?: Reference;
  codeCodeableConcept?: CodeableConcept;

  parameter?: DeviceRequestParameter[];
  subject: Reference;
  encounter?: Reference;

  // occurrence[x]
  occurrenceDateTime?: string;
  occurrencePeriod?: Period;
  occurrenceTiming?: Timing;

  authoredOn?: string; // dateTime
  requester?: Reference;
  performerType?: CodeableConcept;
  performer?: Reference;
  reasonCode?: CodeableConcept[];
  reasonReference?: Reference[];
  insurance?: Reference[];
  supportingInfo?: Reference[];
  note?: Annotation[];
  relevantHistory?: Reference[];
}

export interface DeviceRequestParameter {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  code?: CodeableConcept;

  // value[x]
  valueCodeableConcept?: CodeableConcept;
  valueQuantity?: Quantity;
  valueRange?: Range;
  valueBoolean?: boolean;
}
