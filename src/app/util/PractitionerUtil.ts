
import { Identifier, Practitioner } from '../../domain/fhir/r4/basic-resources/Practitioner';
import { FhirPractitionerUrl, FhirRequestElements, TokenPayload } from '../services/ConstantService';
import { Encounter } from '../../domain/Encounter';
import { AppConstants } from '../constants/AppConstants';
import { PrescriptionUtil } from '../util/PrescriptionUtil';
import { RequestGroup } from '../../domain/fhir/r4/basic-resources/RequestGroup'
import { RequestUtil } from '../util/RequestUtil';

// Util para el manejo de la información referida al paciente
export class PractitionerUtil {
  /**
   * Método que nos devuelve el identificador del practitioner
   * @param patient
   */
  public static getIdentifierPractitioner(practitioner: Practitioner): Identifier | null {

    // Si tenemos recurso
    if (practitioner) {
      // Miramos que tenga identifiers
      if (practitioner.identifier && practitioner.identifier.length > 0) {
        // Si tiene identifiers las recorremos
        const practitionerDNI = practitioner.identifier.find(item => item.system === FhirPractitionerUrl.URL_PRACTITIONER_DNI);
        const practitionerCIAS = practitioner.identifier.find(item => item.system === FhirPractitionerUrl.URL_PRACTITIONER_CIAS);
        if (practitionerDNI) {
          return practitionerDNI;
        } else if (practitionerCIAS) {
          return practitionerCIAS;
        }
      }
    }
    // Si no hemos encontrado la identifiers que buscamos devolvemos un null
    return null;
  }

  /**
   * Método que nos devuelve el DNI del practitioner
   * @param patient
   */
  public static getPractitionerDNI(practitioner: Practitioner) {
    if (practitioner) {
      if (practitioner.identifier && practitioner.identifier.length > 0) {
        const practitionerDNI = practitioner.identifier.find(item => item.system === FhirPractitionerUrl.URL_PRACTITIONER_DNI);
        if (practitionerDNI) {
          return practitionerDNI;
        }
      }
      return null;
    }
  }

  /**
   * Método que nos devuelve el CIAS del practitioner
   * @param patient
   */
  public static getPractitionerCIAS(practitioner: Practitioner) {
    if (practitioner) {
      if (practitioner.identifier && practitioner.identifier.length > 0) {
        const practitionerCIAS = practitioner.identifier.find(item => item.system === FhirPractitionerUrl.URL_PRACTITIONER_CIAS);
        if (practitionerCIAS) {
          return practitionerCIAS;
        }
      }
      return null;
    }
  }

  /**
   * Método que nos devuelve el CPF del practitioner
   * @param patient
   */
  public static getPractitionerCPF(practitioner: Practitioner) {
    if (practitioner) {
      if (practitioner.identifier && practitioner.identifier.length > 0) {
        const practitionerCPF = practitioner.identifier.find(item => item.system === FhirPractitionerUrl.URL_PRACTITIONER_CPF);
        if (practitionerCPF) {
          return practitionerCPF;
        }
      }
      return null;
    }
  }

  /**
    * Devuelve la version del recurso
    * @param patient
    */
  public static getPractitionerVersionId(practitioner: Practitioner) {
    if (practitioner && practitioner.meta) {
      if (practitioner.meta.versionId) {
        return practitioner.meta.versionId;
      }
    }
    return undefined;
  };
  /**
   * Devuelve el system del identifier del cias de ese centro y esa unidad para el practitioner,
   * @param encounter
   */
  public static getSystemCiasPractitioner(
  encounter?: Encounter,
  payload?: TokenPayload
): string {
  const reference = encounter?.serviceProvider?.reference;

  // 1. Si tenemos referencia en el encounter (ej. "Organization/Organization_2153_MFR" -> "CIAS_2153_MFR")
  if (reference) {
    const positionFirstUnderscore = reference.indexOf('_');
    if (positionFirstUnderscore > -1) {
      const subString = reference.substring(positionFirstUnderscore);
      return `${AppConstants.PREFIX_CIAS}${subString}`;
    }
  }

  // 2. Respaldo: si no hay encounter válido o no trae serviceProvider, lo construimos desde el payload
  const codCenter = payload?.datos_login?.cod_centro;
  const codService = payload?.datos_login?.cod_servicio;

  if (codCenter && codService) {
    return `${AppConstants.PREFIX_CIAS}_${codCenter}_${codService}`;
  }

  return '';
}



  /**
   * Método que devuelve el CIAS del profesional
   * @param requestGroup Recurso central de la prescripción, en el método se usa para saber si estamos en creación o modificación/consulta
   * @param payload Datos del token, lo usamos para sacar los id del centro y del servicio en la creación de prescripciones
   * @param practitionerLogin Practitioner que está logeado en la app
   * @param encounter Encuentro de la prescripción, este valor solo se pasará en la modificación o consulta
   * @param practitioner Último practitioner que ha creado/modificado la prescripción, este valor solo se pasará en la modificación/consulta
   * @param getCiasPractitionerLogin parámetro condicional => Si es true, nos devolverá el cias del practitioner autenticado,
   *  si no es true o es nulo, lo que devolverá será el cias del practitioner que corresponda
   */
  public static ciasProfessional(requestGroup: RequestGroup, payload: any, practitionerLogin: Practitioner,
    encounter: Encounter, practitioner: Practitioner, getCiasPractitionerLogin?: boolean): string {

    let ciasPractitioner = '';

    const ispresPriType = RequestUtil.ispresPriType(requestGroup);

    // Si el id del requestGroup es un UUID, la prescripción es de tipo primaria y no estamos guardando una modificación
    // o si queremos ver el cias del practitioner autenticado
    if ((requestGroup && requestGroup.id && requestGroup.id.search(FhirRequestElements.URN_UUID) > -1 && ispresPriType) || getCiasPractitionerLogin) {

      // Sacamos el system del cias con los datos del token
      const systemCias = PractitionerUtil.getSystemCiasPractitioner(undefined, payload);
      let identifierCias = null;

      if (systemCias !== '') {
        // Buscamos el identifier que coincida con el system que se ha obtenido de los datos del token
        identifierCias = practitionerLogin && practitionerLogin.identifier ?
          practitionerLogin.identifier.find(rs => rs.system === systemCias) : null;
      }

      // En modo creación, en la impresión de una modificación y en una prescripción de tipo validación/recambio,
      // deberemos mostrar el cias del practitioner logeado, que es el que va a crear/modificar la prescripción
      ciasPractitioner = identifierCias && identifierCias.value ? identifierCias.value : '';

    } else {
      // Si estamos en modificación o consulta, se deberá mostrar el cias del último practitioner que modificó/creó la prescripción

      const systemCias = PractitionerUtil.getSystemCiasPractitioner(encounter);
      let identifierCias = null;

      if (systemCias !== '') {
        // Buscamos el identifier que coincida con el system que se ha obtenido de los datos del encounter
        identifierCias = practitioner && practitioner.identifier ? practitioner.identifier.find(rs => rs.system === systemCias) : null;
      }

      // Añadimos el cias en caso de haberlo encontrado en los identifiers
      ciasPractitioner = identifierCias && identifierCias.value ? identifierCias.value : '';

      /*
        Si no encontramos el identifier con el system correcto, miramos si tiene un identifier con el
        system 'CIAS' que es como se hacía de antes
      */
      if (ciasPractitioner === '') {
        ciasPractitioner = PrescriptionUtil.getProfessionalCiasPractitioner(practitioner);
      }

    }
    return ciasPractitioner;
  }
}

