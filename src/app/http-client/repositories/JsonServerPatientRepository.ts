import { Patient } from "../../../domain/fhir/r4/Patient";
import { PatientRepository } from "../../../domain/repositories/PatientRepository";
export class JsonServerPatientRepository implements PatientRepository {
constructor(private readonly baseUrl: string) {}
async findAll(): Promise<Patient[]> {
const r = await fetch(`${this.baseUrl}/patients`);
if (!r.ok) throw new Error("Error consultando pacientes");
return r.json() as Promise<Patient[]>;
}
async findById(id: string): Promise<Patient | null> {
const r = await fetch(`${this.baseUrl}/patients/${id}`);
if (r.status === 404) return null;
if (!r.ok) throw new Error("Error consultando paciente");
return r.json() as Promise<Patient>;
}
async create(patient: Patient): Promise<Patient> {
const r = await fetch(`${this.baseUrl}/patients`, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(patient)
});
if (!r.ok) throw new Error("Error creando paciente");
return r.json() as Promise<Patient>;
}
async update(id: string, patient: Patient): Promise<Patient> {
const r = await fetch(`${this.baseUrl}/patients/${id}`, {
method: "PUT",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(patient)
});
if (!r.ok) throw new Error("Error actualizando paciente");
return r.json() as Promise<Patient>;
}
async delete(id: string): Promise<void> {
const r = await fetch(`${this.baseUrl}/patients/${id}`, {
method: "DELETE"
});
if (!r.ok) throw new Error("Error eliminando paciente");
}
}
