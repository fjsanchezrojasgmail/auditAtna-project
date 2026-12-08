import { Identifier } from "./Indentifier";

export interface Product {
  id?: string;
  code?: string;
  name?: string;
  description?: string;
  identifier?: Identifier[];
}
