import { BundleEntryRequest, BundleEntryResponse, BundleEntrySearch, BundleLink } from './fhir/r4/infraestructure/Bundle';
import { Resource } from './fhir/r4/base/Resource';


export interface BundleEntryGeneric<T extends Resource = Resource> {
    link?: BundleLink[];
    fullUrl?: string;
    resource?: T;
    search?: BundleEntrySearch;
    request?: BundleEntryRequest;
    response?: BundleEntryResponse;
}
