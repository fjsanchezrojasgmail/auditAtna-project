import { AuditEventApp } from '../../domain/fhir/r4/infraestructure/AuditEvent';
import { Injectable, Inject } from '@angular/core';
import { PatientUtil } from '../util/PatientUtil';
import {
  FhirResourceType,
  HnanexoServiceConstants,
  FhirPatient,
  FhirPractitionerUrl
} from '../services/ConstantService';
import { Patient } from '../../domain/fhir/r4/basic-resources/Patient';

import { AtnaRegistrationConstants } from '../constants/AtnaRegistrationConstants';
import { Practitioner } from '../../domain/fhir/r4/basic-resources/Practitioner';
import { PractitionerUtil } from '../util/PractitionerUtil';
import { AuditEventAppDAOService } from './AuditEventAppService.service';
import { CacheService } from '../cache/CacheService.service';
import { HNANEXOResourcesSharedFHIR } from '../constants/HnanexoServiceConstants';
import { IPropertiesGeneric } from '../properties/interfaces/IPropertiesGenericService';
import { OhhdrServiceConstants } from '../constants/OhdrServiceConstants';
import { SharedResourcesFhirDAOService } from './SharedResourcesFhirService.service';
import { Reference } from '../../domain/fhir/r4/datatypes/Reference';
import { Coding } from '../../domain/fhir/r4/basic-resources/Practitioner';
import { AuditAction } from '../../domain/AuditAction';
import { Resource } from '../../domain/fhir/r4/base/Resource';
import { Bundle } from '../../domain/fhir/r4/infraestructure/Bundle';
import { OperationOutcome } from '../../domain/fhir/r4/basic-resources/OperationOutcome';
import { EntityReferenceData } from './types/EntityReferenceData';
import { Organization } from '../../domain/fhir/r4/basic-resources/Organization';


/*
uso de properties:
constructor(
    private readonly propertiesDAO: PropertiesDAOGenericService
) {}

loadProperties(): void {
    this.propertiesDAO.getHNProperty().subscribe({
        next: (parameters: Parameters) => {
            console.log('Propiedades recuperadas:', parameters);
        },
        error: (error) => {
            console.error('Error recuperando properties.json:', error);
        }
    });
}

*/



@Injectable({
  providedIn: 'root'
})
export class AtnaRegistrationService {



  private path_audit = '/auditEventApp';
  private path_fhir = '/fhir';




  constructor( private _auditEventApp: AuditEventAppDAOService,
    @Inject('ICacheHnAnexoDAOService') public _cacheDaoService: CacheService,
    @Inject('ISharedResourcesFhirDAOService') private _sharedResourcesFhir: SharedResourcesFhirDAOService,
    @Inject('IPropertiesServiceGeneric') private _propertiesVMService: IPropertiesGeneric) {
  }

  private getUrl(url?: string) {
    if (!url) {
      url = this._propertiesVMService.getValuePropertieByName(OhhdrServiceConstants.URL_REPOSITORY);
    }
  return url + this.path_audit;
  }

  /**
    * Llama al servicio para crear la auditoría de un recurso
    * @param data respuesta de la petición
    * @param action acción por la que se audita
    * @param urlApi url base api hdr
    */
  callAuditCreate(data: any, patient: Patient, action: any, urlApi: string) {

    return this._sharedResourcesFhir.create(
      this.getUrl(urlApi),
      this.generateJSONAudit(
        this.generateEntityReference(
          data, patient), action, urlApi)).subscribe(
            () => { },
            error => {
              console.log(error);
            }
          );
  }

  /**
   * Genera la propiedad entityReference
   * @param data
   */
  /**
 * Genera la propiedad entityReference.
 * @param data Recurso FHIR, array de recursos o string.
 * @param patient Paciente asociado.
 */
private generateEntityReference(
  data: EntityReferenceData,
  patient: Patient
): string {

  let entityReference = '';

  const organization = this._cacheDaoService
    .getListResources<Organization>(
      HNANEXOResourcesSharedFHIR.ORGANIZATION_CENTER_LOGGIN
    );

  // Añadimos la organización
  if (organization) {
    const versionId = organization.meta?.versionId;

    entityReference += organization.id
      ? `${organization.id}${versionId ? `/${versionId}` : ''};`
      : '';
  }

  // Si data es un string
  if (typeof data === 'string') {
    return data;
  }

  // Si data es un array de recursos
  if (Array.isArray(data)) {
    data.forEach(resource => {

      if (this.isPatient(resource)) {
        entityReference += `${this.checkEntityPatientIdentifier(resource as Patient)};`;

      } else if (this.isPractitioner(resource)) {
        entityReference += `${this.checkEntityPractitionerIdentifier(resource as Practitioner)};`;

      } else {
        const versionId = resource.meta?.versionId;
        const reference = resource.id
          ? `${resource.id}${versionId ? `/${versionId}` : ''}`
          : '';

        if (reference) {
          entityReference += `${reference};`;
        }
      }
    });

    return entityReference;
  }

  // A partir de aquí data es un único recurso FHIR

  // Si es un Bundle
  if (this.isBundle(data)) {
    const entries = data.entry ?? [];

    entries.forEach(item => {
      const location = item.response?.location;

      if (!location) {
        return;
      }

      const locationParts = location.split('/');

      // Si el recurso es el paciente
      if (locationParts[0] === FhirResourceType.PATIENT) {
        entityReference += `${this.checkEntityPatientIdentifier(patient)};`;

      } else {
        const resourceId = locationParts[1] ?? '';
        const versionId = locationParts[3] ?? '';

        if (resourceId) {
          entityReference += `${resourceId}${versionId ? `/${versionId}` : ''};`;
        }
      }
    });

    // Si solo trae un recurso, añadimos también el paciente
    if (entries.length === 1) {
      entityReference += this.checkEntityPatientIdentifier(patient);
    }
  }

  // Si es un OperationOutcome
  else if (this.isOperationOutcome(data)) {
    const issueId = data.issue?.[0]?.id;
    const resourceId = issueId?.split('/')[1];

    if (resourceId) {
      entityReference += `${resourceId}${this.checkEntityPatientIdentifier(patient)}`;
    }
  }

  return entityReference;
}



/**
 * Genera el JSON que se envía a ATNA para el registro de auditoría.
 * @param entityReference referencia de la entidad auditada.
 * @param action acción por la que se audita.
 * @param urlApi URL de la API HDR.
 */
private generateJSONAudit(
  entityReference: AuditEventApp['entityReference'],
  action: AuditAction,
  urlApi: string
): AuditEventApp {
  return {
    id: AtnaRegistrationConstants.APP_SOURCE,
    action: action.action,
    entityReference,
    entityQuery: urlApi,
    subtype: [{
      code: action.code,
      display: action.display
    }]
  };
}



  /**
   * Devuelve el valor correspondiente al identificador que tiene la entidad Paciente
   * @param patient
   */
  private checkEntityPatientIdentifier(patient: Patient): string {
    // Obtenemos un identifier del paciente por orden prioridad -> cipa/dni/prsid/passport
    const identifierPatient = PatientUtil.getIdentifierPatient(patient);
    const versionPatient = PatientUtil.getPatientVersionId(patient);
    let entityRefPatient = '';

    // Si ha encontrado identificador, miramos de qué tipo es
    if (identifierPatient) {

      if (identifierPatient.system === FhirPatient.CIPA_SYSTEM) {
        entityRefPatient = FhirResourceType.PATIENT
          + ':' + AtnaRegistrationConstants.IDENTIFIER_CIPA_PATIENT + ':' + identifierPatient.value;
      } else if (identifierPatient.system === FhirPatient.DNI_SYSTEM) {
        entityRefPatient = FhirResourceType.PATIENT
          + ':' + AtnaRegistrationConstants.IDENTIFIER_DNI_PATIENT + ':' + identifierPatient.value;
      } else if (identifierPatient.system === FhirPatient.PRSID_SYSTEM) {
        entityRefPatient = FhirResourceType.PATIENT
          + ':' + AtnaRegistrationConstants.IDENTIFIER_PRSID_PATIENT + ':' + identifierPatient.value;
      } else if (identifierPatient.system === FhirPatient.PASSPORT_SYSTEM) {
        entityRefPatient = FhirResourceType.PATIENT
          + ':' + AtnaRegistrationConstants.IDENTIFIER_PASSPORT_PATIENT + ':' + identifierPatient.value;
      }
    }
    if (entityRefPatient) {
      entityRefPatient = entityRefPatient + '/' + versionPatient;
    }
    return entityRefPatient;
  }


  /**
   * Devuelve el valor correspondiente al identificador que tiene la entidad Practitioner
   * @param practitioner
   */
  private checkEntityPractitionerIdentifier(practitioner: Practitioner): string {
    // Obtenemos un identifier del practitioner por orden prioridad -> dni/cias
    const identifierPractitioner = PractitionerUtil.getIdentifierPractitioner(practitioner);
    // const identifierPractitionerValue = PractitionerUtil.getIdentifierPractitioner(practitioner).value;
    const versionPractitioner = PractitionerUtil.getPractitionerVersionId(practitioner);
    let entityRefPractitioner = '';

    // Si ha encontrado identificador, miramos de qué tipo es
    if (identifierPractitioner) {

      if (identifierPractitioner.system === FhirPractitionerUrl.URL_PRACTITIONER_DNI) {
        entityRefPractitioner = FhirResourceType.PRACTITIONER
          + ':' + AtnaRegistrationConstants.IDENTIFIER_DNI_PRACTITIONER + ':' + identifierPractitioner.value;
      }else if (identifierPractitioner.system === FhirPractitionerUrl.URL_PRACTITIONER_CIAS) {
        entityRefPractitioner = FhirResourceType.PRACTITIONER
        + ':' + AtnaRegistrationConstants.IDENTIFIER_CIAS_PRACTITIONER + ':' + identifierPractitioner.value;
      }
    }
    if (entityRefPractitioner) {
      entityRefPractitioner = entityRefPractitioner + '/' + versionPractitioner;
    }

    return entityRefPractitioner;
  }


  //verificacion de resources

private isBundle(resource: Resource): boolean {
  return resource.resourceType === FhirResourceType.BUNDLE;
}

private isOperationOutcome(
  resource: Resource
): boolean {
  return resource.resourceType === FhirResourceType.OPERATION_OUTCOME;
}

private isPatient(resource: Resource): boolean {
  return resource.resourceType === FhirResourceType.PATIENT;
}

private isPractitioner(resource: Resource): boolean{
  return resource.resourceType === FhirResourceType.PRACTITIONER;
}

}
