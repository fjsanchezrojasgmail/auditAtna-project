
import { Meta } from "../base/Meta";
import { Resource } from "../base/Resource";
import { Identifier } from "../datatypes/Indentifier";

export type BundleType =
    | 'document'
    | 'message'
    | 'transaction'
    | 'transaction-response'
    | 'batch'
    | 'batch-response'
    | 'history'
    | 'searchset'
    | 'collection';

    export interface BundleLink {
    relation: string;
    url: string;
}

export interface BundleEntrySearch {
    mode?: 'match' | 'include' | 'outcome';
    score?: number;
}

export interface BundleEntryRequest {
    method: 'GET' | 'HEAD' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    url: string;
    ifNoneMatch?: string;
    ifModifiedSince?: string;
    ifMatch?: string;
    ifNoneExist?: string;
}

export interface BundleEntryResponse {
    status: string;
    location?: string;
    etag?: string;
    lastModified?: string;
    outcome?: Resource;
}

export interface BundleEntry {
    link?: BundleLink[];
    fullUrl?: string;
    resource?: Resource;
    search?: BundleEntrySearch;
    request?: BundleEntryRequest;
    response?: BundleEntryResponse;
}

export interface Bundle {
    resourceType: 'Bundle';
    id?: string;
    meta?: Meta;
    identifier?: Identifier;
    type: BundleType;
    timestamp?: string;
    total?: number;
    link?: BundleLink[];
    entry?: BundleEntry[];
}

export interface BundleVersion  {
    id: string;
    identifier: Identifier[];
    entry: BundleEntry[]
    resourceType: 'Bundle',
    type: 'collection',
    meta: {}
};
