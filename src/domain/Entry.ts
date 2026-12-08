import { BundleEntryRequest, BundleEntryResponse, BundleEntrySearch, BundleLink } from './fhir/r4/infraestructure/Bundle';
import { Resource } from './fhir/r4/base/Resource';

export interface Entry {
    link?: BundleLink[];
    fullUrl?: string;
    resource?: Resource;
    search?: BundleEntrySearch;
    request?: BundleEntryRequest;
    response?: BundleEntryResponse;
}
