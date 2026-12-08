import { Patient } from "../models/Patient";
export interface PatientRepository {
findAll(): Promise<Patient[]>;
findById(id: string): Promise<Patient | null>;
create(patient: Patient): Promise<Patient>;
update(id: string, patient: Patient): Promise<Patient>;
delete(id: string): Promise<void>;
}