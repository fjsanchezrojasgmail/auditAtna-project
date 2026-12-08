import { Coding } from '../datatypes/Coding';
import { Extension } from './Extension';


export interface Meta {
  id?: string;
  extension?: Extension[];
  versionId?: string;
  lastUpdated?: string; // instant en formato ISO 8601
  source?: string;      // uri
  profile?: string[];   // canonical(StructureDefinition)
  security?: Coding[];
  tag?: Coding[];
}
