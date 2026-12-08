import { ApiClient, HttpError } from './../api-client';
import { Patient } from "../../../domain/fhir/r4/Patient";
import { PatientRepository } from "../../../domain/repositories/PatientRepository";

interface FhirBundle {
resourceType: "Bundle";
entry?: Array<{ resource: Patient }>;
}
export class FhirPatientRepository implements PatientRepository {
constructor(private readonly api: ApiClient) {}
async findAll(): Promise<Patient[]> {
const bundle = await this.api.get<FhirBundle>("/Patient");
return (bundle.entry ?? []).map(e => e.resource);

}
async findById(id: string): Promise<Patient | null> {
try {
return await this.api.get<Patient>(`/Patient/${id}`);
} catch (error) {
if (error instanceof HttpError && error.status === 404) return null;
throw error;
}
}
create(patient: Patient): Promise<Patient> {
return this.api.post<Patient>("/Patient", patient);
}
update(id: string, patient: Patient): Promise<Patient> {
return this.api.put<Patient>(`/Patient/${id}`, { ...patient, id });
}
delete(id: string): Promise<void> {
return this.api.delete(`/Patient/${id}`);
}
}
