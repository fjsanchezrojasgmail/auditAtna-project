import { Extension } from "../base/Extension";
import { Coding } from "../datatypes/Coding";
import { Reference } from "../datatypes/Reference";


export interface Signature {
    id?: string;
    extension?: Extension[];

    type: Coding[];
    when: string;
    who: Reference;
    onBehalfOf?: Reference;
    targetFormat?: string;
    sigFormat?: string;
    data?: string;
}
