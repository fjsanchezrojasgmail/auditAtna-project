
import { Extension } from '../base/Extension';
import { Coding } from './Coding';

export interface CodeableConcept {
  id?: string;
  extension?: Extension[];
  coding?: Coding[];
  text?: string;
}
