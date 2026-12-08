
import { Patient } from '../../domain/fhir/r4/basic-resources/Patient';
import { Identifier } from '../../domain/fhir/r4/basic-resources/Practitioner';
import { FhirPatient } from '../services/ConstantService';


// Util para el manejo de la información referida al paciente

export class PatientUtil {
 /**
     * Método que nos devuelve el identificador del paciente
     * @param patient
     */
    /*public static getIdentifierPatient(patient: Patient): Identifier {

        // Si tenemos recurso
        if (patient) {
            // Miramos que tenga identifiers
            if (patient.identifier && patient.identifier.length > 0) {
                // Si tiene identifiers las recorremos
                let i = 0;
                while (i < patient.identifier.length) {
                    // Si coincide la identifiers con la que buscamos, la devolvemos
                    if (patient.identifier[i].system === FhirPatient.CIPA_SYSTEM) {
                        return patient.identifier[i];
                    }
                    if (patient.identifier[i].system === FhirPatient.DNI_SYSTEM) {
                        return patient.identifier[i];
                    }
                    if (patient.identifier[i].system === FhirPatient.PRSID_SYSTEM) {
                        return patient.identifier[i];
                    }
                    if (patient.identifier[i].system === FhirPatient.PASSPORT_SYSTEM) {
                        return patient.identifier[i];
                    }
                    i++;
                }
            }
        }
        // Si no hemos encontrado la identifiers que buscamos devolvemos un null
        return null;
    }*/

  public static getIdentifierPatient(patient: Patient): Identifier | null {

  if (!patient?.identifier?.length) {
    return null;
  }

  const prioritySystems = [
    FhirPatient.CIPA_SYSTEM,
    FhirPatient.DNI_SYSTEM,
    FhirPatient.PRSID_SYSTEM,
    FhirPatient.PASSPORT_SYSTEM
  ];

  for (const system of prioritySystems) {
    const found = patient.identifier.find(id => id.system === system);
    if (found) {
      return found;
    }
  }
 // Si no hemos encontrado la identifiers que buscamos devolvemos un null
  return null;
}

	/**
     * Devuelve la version del recurso
     * @param patient
     */
      public static getPatientVersionId (patient: Patient) {
        if (patient && patient.meta) {
            if (patient.meta.versionId) {
                return patient.meta.versionId;
            }
        }
        return undefined;
    }


    /**
    * Devuelve true si el paciente es NO SACYL
    * @param patient
    */
    public static checkPatientNoSacyl(patient: Patient): Boolean {
        if (patient && patient.extension && patient.extension.length > 0) {
            const ref = patient.extension.find(ex => ex.url === FhirPatient.PATIENT_SITUATION);
            if(ref != undefined && ref.valueCodeableConcept != undefined && ref.valueCodeableConcept.coding){
                if(ref.valueCodeableConcept.coding[0].code === 'D' ||
                    ref.valueCodeableConcept.coding[0].code === 'T'){
                        return true
                    }
            }
        }
        return false;

    }

    /**
    * Devuelve la extensión del paciente sobre el % de discapacidad
    * @param patient
    */
    public static checkPatientDisability(patient: Patient) {
        if (patient && patient.extension && patient.extension.length > 0) {
            const ref = patient.extension.find(ex => ex.url === FhirPatient.PATIENT_DISABILITY);
            if (ref){
                return ref.valueString;
            }
        }
        return '0';

    }


}
