
import { Extension } from '../base/Extension';
import { Meta } from '../base/Meta';
import { CodeableConcept } from '../datatypes/CodeableConcept';
import { Identifier, Reference } from '../datatypes/Indentifier';
import { Narrative, Annotation, Quantity } from './RequestGroup';

export interface Device {
  resourceType: 'Device';
  id?: string;
  meta?: Meta;
  implicitRules?: string;
  language?: string;
  text?: Narrative;
  contained?: any[];
  extension?: Extension[];
  modifierExtension?: Extension[];

  identifier?: Identifier[];
  definition?: Reference;
  udiCarrier?: DeviceUdiCarrier[];
  status?: 'active' | 'inactive' | 'entered-in-error' | 'unknown';
  statusReason?: CodeableConcept[];
  distinctIdentifier?: string;
  manufacturer?: string;
  manufactureDate?: string;
  expirationDate?: string;
  lotNumber?: string;
  serialNumber?: string;
  deviceName?: DeviceDeviceName[];
  modelNumber?: string;
  partNumber?: string;
  type?: CodeableConcept;
  specialization?: DeviceSpecialization[];
  version?: DeviceVersion[];
  property?: DeviceProperty[];
  patient?: Reference;
  owner?: Reference;
  contact?: ContactPoint[];
  location?: Reference;
  url?: string;
  note?: Annotation[];
  safety?: CodeableConcept[];
  parent?: Reference;
}

export interface DeviceUdiCarrier {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  deviceIdentifier?: string;
  issuer?: string;
  jurisdiction?: string;
  carrierAIDC?: string; // base64Binary
  carrierHRF?: string;
  entryType?:
    | 'barcode'
    | 'rfid'
    | 'manual'
    | 'card'
    | 'self-reported'
    | 'unknown';
}

export interface DeviceDeviceName {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  name: string;
  type:
    | 'udi-label-name'
    | 'user-friendly-name'
    | 'patient-reported-name'
    | 'manufacturer-name'
    | 'model-name'
    | 'other';
}

export interface DeviceSpecialization {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  systemType: CodeableConcept;
  version?: string;
}

export interface DeviceVersion {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  type?: CodeableConcept;
  component?: Identifier;
  value: string;
}

export interface DeviceProperty {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];
  type: CodeableConcept;
  valueQuantity?: Quantity[];
  valueCode?: CodeableConcept[];
}

export interface ContactPoint {
  system?: 'phone' | 'fax' | 'email' | 'pager' | 'url' | 'sms' | 'other';
  value?: string;
  use?: 'home' | 'work' | 'temp' | 'old' | 'mobile';
  rank?: number;
  period?: {
    start?: string;
    end?: string;
  };
}
