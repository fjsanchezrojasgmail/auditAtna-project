export interface Quantity extends Element {
    value?: number;
    comparator?: "<" | "<=" | ">=" | ">";
    unit?: string;
    system?: string;
    code?: string;
}
