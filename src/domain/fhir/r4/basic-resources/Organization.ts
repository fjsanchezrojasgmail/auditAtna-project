

import { Narrative } from './RequestGroup';
import { ContactPoint } from './Device';
import { Identifier, Period } from '../datatypes/Indentifier';
import { CodeableConcept } from '../datatypes/CodeableConcept';
import { Reference } from '../datatypes/Reference';
import { Meta } from '../base/Meta';
import { Extension } from '../base/Extension';
import { HumanName } from './Patient';

export interface Organization {
  resourceType: 'Organization';
  id?: string;
  meta?: Meta;
  implicitRules?: string;
  language?: string;
  text?: Narrative;
  contained?: any[];
  extension?: Extension[];
  modifierExtension?: Extension[];

  identifier?: Identifier[];
  active?: boolean;
  type?: CodeableConcept[];
  name?: string;
  alias?: string[];
  telecom?: ContactPoint[];
  address?: Address[];
  partOf?: Reference;
  contact?: OrganizationContact[];
  endpoint?: Reference[];
}

export interface OrganizationContact {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  purpose?: CodeableConcept;
  name?: HumanName;
  telecom?: ContactPoint[];
  address?: Address;
}

export interface Address {
  use?: 'home' | 'work' | 'temp' | 'old' | 'billing';
  type?: 'postal' | 'physical' | 'both';
  text?: string;
  line?: string[];
  city?: string;
  district?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  period?: Period;
}
