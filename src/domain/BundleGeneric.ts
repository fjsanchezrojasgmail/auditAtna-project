import { BundleLink, BundleType } from './fhir/r4/infraestructure/Bundle';
import { BundleEntryGeneric } from './BundleEntryGeneric';
import { Identifier } from './fhir/r4/basic-resources/Practitioner';
import { Resource } from './fhir/r4/base/Resource';
import { Entry } from './Entry';


export interface BundleGeneric<T extends Resource = Resource> extends Resource {
    resourceType: 'Bundle';
    identifier?: Identifier;
    type: BundleType;
    timestamp?: string;
    total?: number;
    link?: BundleLink[];
    //entry?: BundleEntryGeneric<T>[];
}
