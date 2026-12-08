
import { Meta } from '../base/Meta';
import { Narrative, Quantity, Range } from './RequestGroup';
import { Annotation } from '../datatypes/Annotation';
import { Extension } from '../base/Extension';
import { CodeableConcept, Identifier, Period, Reference } from '../datatypes/Indentifier';

export interface Condition {
  resourceType: 'Condition';
  id?: string;
  meta?: Meta;
  implicitRules?: string;
  language?: string;
  text?: Narrative;
  contained?: any[];
  extension?: Extension[];
  modifierExtension?: Extension[];

  identifier?: Identifier[];
  clinicalStatus?: CodeableConcept;
  verificationStatus?: CodeableConcept;
  category?: CodeableConcept[];
  severity?: CodeableConcept;
  code?: CodeableConcept;
  bodySite?: CodeableConcept[];
  subject: Reference;
  encounter?: Reference;

  // onset[x]
  onsetDateTime?: string;
  onsetAge?: Quantity;
  onsetPeriod?: Period;
  onsetRange?: Range;
  onsetString?: string;

  // abatement[x]
  abatementDateTime?: string;
  abatementAge?: Quantity;
  abatementPeriod?: Period;
  abatementRange?: Range;
  abatementString?: string;

  recordedDate?: string;
  recorder?: Reference;
  asserter?: Reference;
  stage?: ConditionStage[];
  evidence?: ConditionEvidence[];
  note?: Annotation[];
}

export interface ConditionStage {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  summary?: CodeableConcept;
  assessment?: Reference[];
  type?: CodeableConcept;
}

export interface ConditionEvidence {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  code?: CodeableConcept[];
  detail?: Reference[];
}
