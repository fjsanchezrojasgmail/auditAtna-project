
import { DomainResource } from '../base/DomainResource';
import { Extension } from '../base/Extension';
import { CodeableConcept, Identifier, Period, Reference } from '../datatypes/Indentifier';


/*export interface RequestGroup {
  resourceType: 'RequestGroup';
  id: string;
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
  replaces?: Reference[];
  groupIdentifier?: Identifier;

  status:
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

  code?: CodeableConcept;
  subject?: Reference;
  encounter?: Reference;
  authoredOn?: string;
  author?: Reference;
  reasonCode?: CodeableConcept[];
  reasonReference?: Reference[];
  note?: Annotation[];
  action?: RequestGroupAction[];
}*/


/**
 * Agrupador de peticiones que representa la prescripción de productos
 *
 * @version 3
 */
export interface RequestGroup extends DomainResource {

    'identifier': Identifier[];
    'status': string;
    'context': Reference;
    'note': Annotation[];
    'reasonCodeableConcept': CodeableConcept;
    'basedOn': Reference;
    'definition': Reference[];
    'subject': Reference;
    'author': Reference;
    'authoredOn': Date;
    'action': [{
        resource: Reference;
        label: string;
        participant: Reference;
        code: CodeableConcept;
        timingDateTime: Date;
        extension: Extension[];
    }];
    'intent': string;
}


export interface RequestGroupAction {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];

  prefix?: string;
  title?: string;
  description?: string;
  textEquivalent?: string;
  priority?: 'routine' | 'urgent' | 'asap' | 'stat';
  code?: CodeableConcept[];
  documentation?: RelatedArtifact[];
  condition?: RequestGroupCondition[];
  relatedAction?: RequestGroupRelatedAction[];

  // timing[x]
  timingDateTime?: string;
  timingAge?: Quantity;
  timingPeriod?: Period;
  timingDuration?: Duration;
  timingRange?: Range;
  timingTiming?: Timing;

  participant?: Reference[];
  type?: CodeableConcept;
  groupingBehavior?: 'visual-group' | 'logical-group' | 'sentence-group';
  selectionBehavior?:
    | 'any'
    | 'all'
    | 'all-or-none'
    | 'exactly-one'
    | 'at-most-one'
    | 'one-or-more';
  requiredBehavior?: 'must' | 'could' | 'must-unless-documented';
  precheckBehavior?: 'yes' | 'no';
  cardinalityBehavior?: 'single' | 'multiple';

  resource?: Reference;
  action?: RequestGroupAction[]; // Acciones anidadas recursivas
}

export interface RequestGroupCondition {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  kind: 'applicability' | 'start' | 'stop';
  expression?: Expression;
}

export interface RequestGroupRelatedAction {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  actionId: string;
  relationship:
    | 'before-start'
    | 'before'
    | 'before-end'
    | 'concurrent-with-start'
    | 'concurrent'
    | 'concurrent-with-end'
    | 'after-start'
    | 'after'
    | 'after-end';
  // offset[x]
  offsetDuration?: Duration;
  offsetRange?: Range;
}

// --- Tipos de datos auxiliares de FHIR R4 usados en RequestGroup ---

export interface Narrative {
  status: 'generated' | 'extensions' | 'additional' | 'empty';
  div: string;
}

export interface Annotation {
  authorReference?: Reference;
  authorString?: string;
  time?: string;
  text: string;
}

export interface RelatedArtifact {
  type:
    | 'documentation'
    | 'justification'
    | 'citation'
    | 'predecessor'
    | 'successor'
    | 'derived-from'
    | 'depends-on'
    | 'composed-of';
  label?: string;
  display?: string;
  citation?: string;
  url?: string;
  document?: Attachment;
  resource?: string;
}

export interface Attachment {
  contentType?: string;
  language?: string;
  data?: string;
  url?: string;
  size?: number;
  hash?: string;
  title?: string;
  creation?: string;
}

export interface Expression {
  description?: string;
  name?: string;
  language: 'text/cql' | 'text/fhirpath' | 'application/x-fhir-query' | string;
  expression?: string;
  reference?: string;
}

export interface Quantity {
  value?: number;
  comparator?: '<' | '<=' | '>=' | '>';
  unit?: string;
  system?: string;
  code?: string;
}

export type Duration = Quantity;

export interface Range {
  low?: Quantity;
  high?: Quantity;
}

export interface Timing {
  event?: string[];
  repeat?: TimingRepeat;
  code?: CodeableConcept;
}

export interface TimingRepeat {
  boundsDuration?: Duration;
  boundsRange?: Range;
  boundsPeriod?: Period;
  count?: number;
  countMax?: number;
  duration?: number;
  durationMax?: number;
  durationUnit?: 's' | 'min' | 'h' | 'd' | 'wk' | 'mo' | 'a';
  frequency?: number;
  frequencyMax?: number;
  period?: number;
  periodMax?: number;
  periodUnit?: 's' | 'min' | 'h' | 'd' | 'wk' | 'mo' | 'a';
  dayOfWeek?: ('mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun')[];
  timeOfDay?: string[];
  when?: string[];
  offset?: number;
}
