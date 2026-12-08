import { Extension } from "./Extension";

export interface BackboneElement extends Element {
    modifierExtension?: Extension[];
}
