


import { Extension } from '../base/Extension';
import { Reference } from './Indentifier';


export interface Annotation {
  id?: string;
  extension?: Extension[];
  authorReference?: Reference;
  authorString?: string;
  time?: string; // dateTime en formato ISO 8601
  text: string;  // markdown (obligatorio en FHIR)
}
