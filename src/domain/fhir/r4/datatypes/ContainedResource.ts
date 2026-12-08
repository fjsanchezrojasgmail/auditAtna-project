import { Device } from "../basic-resources/Device";
import { Observation } from "../basic-resources/Observation";
import { Organization } from "../basic-resources/Organization";
import { Patient } from "../basic-resources/Patient";
import { Practitioner } from "../basic-resources/Practitioner";
import { Medication } from "../basic-resources/Medication"

export type ContainedResource =
    | Patient
    | Practitioner
    | Organization
    | Observation
    | Medication
    | Device;
