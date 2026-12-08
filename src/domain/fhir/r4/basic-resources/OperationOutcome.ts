
import { Issue } from "../../../Issue";
import { DomainResource } from "../base/DomainResource";
import { Extension } from "../base/Extension";

export interface OperationOutcome extends DomainResource {
    resourceType: 'OperationOutcome';
    id: string;
    issue: Array<Issue>;
    extension: Extension[];
}
