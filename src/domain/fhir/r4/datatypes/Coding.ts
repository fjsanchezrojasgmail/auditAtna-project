import { Extension } from "../base/Extension";


export interface Coding {
  id?: string;
  extension?: Extension[];
  system?: string;
  version?: string;
  code?: string;
  display?: string;
  userSelected?: boolean;
}
