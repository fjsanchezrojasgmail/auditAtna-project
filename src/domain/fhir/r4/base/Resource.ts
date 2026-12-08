import { Entry } from "../../../Entry";
import { Issue } from "../../../Issue";
import { Meta } from "./Meta";

export interface Resource {
    resourceType: string;
    issue: Issue[];
    entry: Entry[];
    id?: string;
    meta?: Meta;
}
