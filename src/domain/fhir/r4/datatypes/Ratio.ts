import { Extension } from "../base/Extension";
import { Quantity } from "./Quantity";

export interface Ratio {
    id?: string;
    extension?: Extension[];
    numerator?: Quantity;
    denominator?: Quantity;
}
