

import { ContainedResource } from '../datatypes/ContainedResource';
import { Extension } from './Extension';
import { Resource } from './Resource';

export interface Narrative {
    status: NarrativeStatus;
    div: string;
}

export type NarrativeStatus =
    | 'generated'
    | 'extensions'
    | 'additional'
    | 'empty';

export interface DomainResource extends Resource {
    text?: Narrative;
    contained?: ContainedResource[];
    extension?: Extension[];
    modifierExtension?: Extension[];
}
