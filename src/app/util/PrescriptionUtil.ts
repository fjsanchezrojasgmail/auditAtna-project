
import { Annotation } from '../../domain/fhir/r4/basic-resources/RequestGroup';
import { Observation } from '../../domain/fhir/r4/basic-resources/Observation';
import { Organization } from '../../domain/fhir/r4/basic-resources/Organization';
import { Practitioner } from '../../domain/fhir/r4/basic-resources/Practitioner';
import { Condition } from '../../domain/fhir/r4/basic-resources/Condition';
import { RequestGroup } from '../../domain/fhir/r4/basic-resources/RequestGroup';
import { FhirRequestGroupUrl, FhirPractitionerUrl, FhirResourceType, FhirQuestionnaireResponseUrl, FhirRequestGroupClaim, FhirRequestElements, FhirDeviceRequestUrl, FhirDeviceUrl, FhirPatient, FhirObservationsUrl, DeviceTypeUdsProd, FhirActionUrl } from '../services/ConstantService';
import { ProductType } from '../../domain/ProductType';
import { Extension } from '../../domain/fhir/r4/base/Extension';

import { CodeableConcept } from '../../domain/fhir/r4/basic-resources/Practitioner';
import { QuestionnaireResponse } from '../../domain/QuestionnaireResponse';
import { FinantialCondition } from '../../domain/FinantialCondition';
import { ItemQuestionnaireResponse } from '../../domain/ItemQuestionnaireResponse';

import { AnswerQuestionnaireResponse } from '../../domain/AnswerQuestionnaireResponse';
import { Device } from '../../domain/fhir/r4/basic-resources/Device';
import { DeviceRequest } from '../../domain/DeviceRequest';
import { RequestUtil } from './RequestUtil';
import { Claim } from '../../domain/Claim';
import { Reference } from '../../domain/fhir/r4/datatypes/Reference';
import { BundleUtil } from '../util/BundleUtil';
import { Patient } from '../../domain/fhir/r4/basic-resources/Patient';
import * as moment from 'moment';
import { BundleVersion } from '../../domain/fhir/r4/infraestructure/Bundle';
import { KeyValue } from '../../domain/fhir/r4/base/KeyValue';
import { RequestHnanexoStatus } from '../constants/AppConstants';
import { Entry } from '../../domain/Entry';
import { Identifier } from '../../domain/fhir/r4/basic-resources/Practitioner';
import { Meta } from '../../domain/fhir/r4/base/Meta';
import { ɵɵstoreLet } from '@angular/core';
import { Resource } from '../../domain/fhir/r4/base/Resource';
import { appConfig } from '../app.config';
import { Coding } from '../../domain/fhir/r4/datatypes/Coding';




export class PrescriptionUtil {

  /**
   * Método que setea el motivo de una requestGroup
   * @param requestGroup requestGroup del que se quiere setear el motivo
   * @param code codigo del motivo seleccionado
   */
  public static setMotiveRequestGroup(requestGroup: RequestGroup, code: KeyValue) {
    if (requestGroup.reasonCodeableConcept.coding) {

      requestGroup.reasonCodeableConcept.coding[0].code = code.value;
      requestGroup.reasonCodeableConcept.coding[0].display = code.label;
      if (code.value !== '5') {
        requestGroup.reasonCodeableConcept.text = undefined;
      }
    }

  }

  /**
   * Método que recupera el Motivo seteado en el RequestGroup(fhir)
   * @param requestGroup
   */
  public static getMotiveRequestGroup(requestGroup: RequestGroup): CodeableConcept | undefined {
    if (requestGroup
      && requestGroup.reasonCodeableConcept) {
      return requestGroup.reasonCodeableConcept;
    }
    return undefined;
  }

  /**
 * Método que setea el Diagnóstico de un condition
 * @param condition condition del que se quiere setear el diagnóstico
 * @param code codigo del diagnóstico seleccionado
 */

  // TO-DO
  // condition.code.coding.code - Código
  // condition.code.coding.display - Descripción
  // condition.note.text - Observaciones

  public static setDiagnosticCondition(condition: Condition, code: KeyValue) {
    if (condition && condition.code && condition.code.coding) {
      condition.code.coding.forEach(element => {

        let Code: Coding;

        Code = element as Coding;
        Code.code = code.value;
        Code.display = code.label
      });
    }
  }

  /**
   * Método que recupera el Diagnóstico seteado en el Condition
   * @param condition
   */

  // TO-DO
  public static getDiagnosticCondition(condition: Condition): Coding | undefined {
    if (condition && condition.code && condition.code.coding) {

      return condition.code.coding[0];

    }

    return undefined;
  }


  /**
   * Método que setea las observaciones del diagnostico de un condition
   * @param condition
   * @param diagnosticValueInput
   */

  // TO-DO
  public static setDiagnosticNote(condition: Condition, diagnosticValueInput: string) {

    let annotation: Annotation | undefined;

    if (condition && condition.note && condition.note.length > 0) {
      condition.note.forEach(element => {

        annotation = element as Annotation;
        annotation.text = diagnosticValueInput;
      });
    } else if (annotation) {
      // Si no tiene la propiedad la creamos en el condition
      condition.note = condition.note ? condition.note : [];

      // Note --> Texto libre
      annotation.text = diagnosticValueInput;

      condition.note.push(annotation);
    }
  }

  // TO-DO
  public static getDiagnosticNote(condition: Condition): string {
    return condition?.note?.at(-1)?.text ?? '';
  }


  /**
  * Método que establece el tipo de prescripción.
  * @param requestGroup RequestGroup del que se quiere establecer el tipo de prescripción.
  * @param type Código y descripción del tipo.
  */
  public static setTypePrescriptionRequestGroup(
    requestGroup: RequestGroup,
    type: KeyValue
  ): void {
    const extension = requestGroup.extension?.find(
      ext => ext.url === FhirRequestGroupUrl.URL_REQUEST_GROUP_TYPE
    );

    const coding = extension?.valueCodeableConcept?.coding?.[0];

    if (coding) {
      coding.code = type.value;
      coding.display = type.label;
    }
  }

  /**
   * Método que recupera la extensión del tipo de prescripción
   * establecida en el RequestGroup (FHIR).
   * @param requestGroup RequestGroup del que se quiere recuperar la extensión.
   */
  public static getTypePrescriptionRequestGroup(
    requestGroup: RequestGroup
  ): Extension | undefined {
    return requestGroup?.extension?.find(
      extension => extension.url === FhirRequestGroupUrl.URL_REQUEST_GROUP_TYPE
    );
  }

  /**
 * Método que recupera el tipo de prescripción establecido en el RequestGroup (FHIR).
 * @param requestGroup RequestGroup del que se quiere recuperar el tipo de prescripción.
 */
  public static getTypePrescriptionStringRequestGroup(
    requestGroup: RequestGroup
  ): string {
    return requestGroup?.extension
      ?.find(extension =>
        extension.url === FhirRequestGroupUrl.URL_REQUEST_GROUP_TYPE
      )
      ?.valueCodeableConcept
      ?.coding?.[0]
      ?.display ?? '';
  }





  /**
   * Método que setea el tipo del primer productoseleccionado en una prescripción
   * @param requestGroup del que se va a setear el tipo
   * @param type tipo del producto que se quiere setear
   */


  public static setTypeProductRequestGroup(
    requestGroup: RequestGroup,
    type: ProductType
  ): void {
    const identifier = requestGroup.identifier?.find(
      iden => iden.system === FhirRequestGroupUrl.URL_PRESCRIPTION_TYPE
    );

    const coding = identifier?.type?.coding?.[0];
    const typing = identifier?.type;

    if (coding && typing) {
      coding.code = identifier.value;
      coding.display = typing.text;
    }
  }







  /**
  * Método que recupera el tipo de producto seteado en el RequestGroup(fhir)
  * @param requestGroup
  */
  public static getTypeProductRequestGroup(requestGroup: RequestGroup): string {
    let typeProduts: string = "";
    // Se cogerá el tipo del primer producto elegido
    if (requestGroup && requestGroup.identifier && requestGroup.identifier.length > 0) {
      requestGroup.identifier.forEach(elements => {
        if (elements && elements.type && elements.system === FhirRequestGroupUrl.URL_PRESCRIPTION_TYPE
          && typeProduts === "") {
          if (elements.type.coding && elements.type.text) {
            typeProduts = elements.type.text;
          }
        }
      });
    }
    return typeProduts;
  }

  /**
  * Método que recupera el tipo de producto seteado en el RequestGroup(fhir)
  * @param requestGroup
  */
  public static getTypeProductRequestGroupObject(requestGroup: RequestGroup): any {
    let typeProdutsCode = '';
    let typeProdutsText = '';
    //Se cogerá el tipo del primer producto elegido
    if (requestGroup && requestGroup.identifier && requestGroup.identifier.length > 0) {
      requestGroup.identifier.forEach(elements => {
        if (elements && elements.type && elements.system === FhirRequestGroupUrl.URL_PRESCRIPTION_TYPE
          && typeProdutsCode === '' && typeProdutsText === '') {
          if (elements.type.coding && elements.type.text) {
            typeProdutsCode = elements.type.coding[0].code!;
            typeProdutsText = elements.type.text;
          }
        }
      });
    }
    return {
      code: typeProdutsCode,
      text: typeProdutsText
    };
  }

  /**
   * Método que setea la fecha de valoracion/efectiva seteado en el RequestGroup(fhir)
   * @param requestGroup
   */
  public static setEffectiveDateRequestGroup(requestGroup: RequestGroup, dias: string): string {
    let validityPrescription: string = "";
    const d = new Date();
    if (requestGroup && requestGroup.extension && requestGroup.extension.length > 0) {
      requestGroup.extension.forEach(elements => {
        if (elements && elements.url && elements.url === FhirRequestGroupUrl.URL_PRESCRIPTION_VALIDITY) {
          //elements.valueDate = new Date(d.getFullYear(), (d.getMonth() + parseInt(meses)), d.getDate(), d.getHours(), d.getMinutes()).toISOString();
          //El perido de vigencia aplicara en dias
          elements.valueDate = new Date(d.getFullYear(), d.getMonth(), (d.getDate() + parseInt(dias)), d.getHours(), d.getMinutes()).toISOString();
        }
      });
    }
    return validityPrescription;
  }

  /**
   * Método que recuepera el fecha de valoracion/efectiva seteado en el RequestGroup(fhir)
   * @param requestGroup
   */
  public static getEffectiveDateRequestGroup(requestGroup: RequestGroup): string {
    let validityPrescription: string = "";
    if (requestGroup && requestGroup.extension && requestGroup.extension.length > 0) {
      requestGroup.extension.forEach(elements => {
        if (elements && elements.url && elements.url === FhirRequestGroupUrl.URL_PRESCRIPTION_VALIDITY) {
          validityPrescription = this.formatDate(new Date(elements.valueDate!.toString()), false);
        }
      });
    }
    return validityPrescription;
  }

  /**
   * Método que setea la fecha maxima en la que una prescripción permanecerá activa seteado en el RequestGroup(fhir)
   * @param requestGroup
   */
  public static setActiveDateRequestGroup(requestGroup: RequestGroup, meses: string): string {
    let activePrescription: string = "";
    const d = new Date();
    if (requestGroup && requestGroup.extension && requestGroup.extension.length > 0) {
      requestGroup.extension.forEach(elements => {
        if (elements && elements.url && elements.url === FhirRequestGroupUrl.URL_PRESCRIPTION_ACTIVE) {
          //elements.valueDate = new Date(d.getFullYear(), (d.getMonth() + parseInt(meses)), d.getDate(), d.getHours(), d.getMinutes()).toISOString();
          //Aplicamos la constante en dias
          elements.valueDate = new Date(d.getFullYear(), d.getMonth(), (d.getDate() + parseInt(meses)), d.getHours(), d.getMinutes()).toISOString();
        }
      });
    }
    return activePrescription;
  }

  /**
   * Método que recuepera la fecha maxima en la que una prescripción permanecerá activa seteado en el RequestGroup(fhir)
   * @param requestGroup
   */
  public static getActiveDateRequestGroup(requestGroup: RequestGroup): string {
    let activePrescription: string = "";
    if (requestGroup && requestGroup.extension && requestGroup.extension.length > 0) {
      requestGroup.extension.forEach(elements => {
        if (elements && elements.url && elements.url === FhirRequestGroupUrl.URL_PRESCRIPTION_ACTIVE) {
          activePrescription = this.formatDate(new Date(elements.valueDate!.toString()), false);
        }
      });
    }
    return activePrescription;
  }

  /**
   * Método que recuepera el fecha de valoracion/efectiva seteado en el RequestGroup(fhir)
   * @param requestGroup
   */
  public static getCreationDateRequestGroup(requestGroup: RequestGroup): string {
    let creationDate: string = "";
    if (requestGroup && requestGroup.authoredOn) {
      creationDate = this.formatDate(new Date(requestGroup.authoredOn.toString()), true);
    }
    return creationDate;
  }

  /**
   * Función formatea una fecha a un string del tipo 'dd/MM/yyyy hh:MM'
   * @param date
   */
  public static formatDate(date: Date, hoursIncluded: boolean) {
    var d = new Date(date),
      month = '' + (d.getMonth() + 1),
      day = '' + d.getDate(),
      year = d.getFullYear(),
      hour = d.getHours(),
      minutes = d.getMinutes();

    if (month.length < 2)
      month = '0' + month;
    if (day.length < 2)
      day = '0' + day;

    let fecha = [day, month, year].join('/');
    if (hoursIncluded) {
      var hourString: string = "";
      var minutesString: string = "";
      if (hour.toString().length === 1) {
        hourString = "0" + hour.toString();
      } else {
        hourString = hour.toString();
      }
      if (minutes.toString().length === 1) {
        minutesString = "0" + minutes.toString();
      } else {
        minutesString = minutes.toString();
      }
      return fecha + " " + [hourString] + ":" + [minutesString];
    } else {
      return fecha;
    }
  }

  //   /**
  //  * Función formatea una fecha a un string del tipo 'yyyy-MM-dd'
  //  * @param date
  //  */
  public static formatDateNoHour(date: Date) {
    var d = new Date(date),
      month = '' + (d.getMonth() + 1),
      day = '' + d.getDate(),
      year = d.getFullYear();

    if (month.length < 2)
      month = '0' + month;
    if (day.length < 2)
      day = '0' + day;

    return [year, month, day].join('-');
  }

  /**
   * Función que añade un 0 delante de la hora o el minuto cuando el dígito es menor de 10
   * @param i dígito
   */
  public static addZero(i: number): string {
    let number: string = ""

    if (i < 10) {
      number = "0" + i;
    }
    return number;
  }

  /**
   * Método que recupera el nombre autor de la prescripción seteado en el Practitioner(fhir)
   * @param practittioner
   */
  public static getProfessionalCiasPractitioner(practittioner: Practitioner): string {
    let ciasPractittioner = '';
    if (practittioner && practittioner.identifier && practittioner.identifier.length > 0) {
      practittioner.identifier.forEach(elements => {
        if (elements && elements.system && (elements.system === FhirPractitionerUrl.URL_PRACTITIONER_CIAS || elements.system === 'CIAS_2025_40')) {
          ciasPractittioner = elements.value!;
        }
      });
    }
    return ciasPractittioner;
  }

  /**
   * Método que recupera el nombre autor de la prescripción seteado en el Practitioner(fhir)
   * @param practittioner
   */
  public static getProfessionalCollegiateNumberPractitioner(practittioner: Practitioner): string {
    let collegiateNumberPractittioner = '';
    if (practittioner && practittioner.identifier && practittioner.identifier.length > 0) {
      practittioner.identifier.forEach(elements => {
        if (elements && elements.system && elements.system === FhirPractitionerUrl.URL_PRACTITIONER_NUM_COLEGIADO) {
          collegiateNumberPractittioner = elements.value!;
        }
      });
    }
    return collegiateNumberPractittioner;
  }

  /**
   * Método que recupera los apellidos autor de la prescripción seteado en el Practitioner(fhir)
   * @param practittioner
   */
  public static getNameSurnamePractitioner(practittioner: Practitioner): string {
    let nameSurmane = '';
    if (practittioner && practittioner.name && practittioner.name.length > 0) {
      practittioner.name.forEach(elements => {
        if (elements.text && nameSurmane === '') {
          nameSurmane = elements.text;
        }
      });
    }
    return nameSurmane;
  }

  /**
   * Método que setea el estado de la prescripción
   * @param requestGroup
   * @param status
   */
  public static setStatusPrescriptionRequestGroup(requestGroup: RequestGroup, status: string) {
    if (requestGroup && requestGroup.extension && requestGroup.extension.length > 0) {
      let elements = requestGroup.extension.find(ex => ex.url === FhirRequestGroupUrl.URL_PRESCRIPTION_STATUS);


      if (!elements) {
        elements = {
          url: FhirRequestGroupUrl.URL_PRESCRIPTION_STATUS,
          valueCoding: {
            system: FhirRequestGroupUrl.URL_PRESCRIPTION_STATUS
          }
        };

        requestGroup.extension ??= [];
        requestGroup.extension.push(elements);
      }



      requestGroup.extension.forEach(elements => {
        if (elements && elements.valueCoding && elements.url && elements.url === FhirRequestGroupUrl.URL_PRESCRIPTION_STATUS) {
          switch (status) {
            case RequestHnanexoStatus.PRESC_EN_ELABORACION:
              elements.valueCoding.code = RequestHnanexoStatus.PRESC_EN_ELABORACION;
              elements.valueCoding.display = 'EN BORRADOR';
              // Mantenemos el valor que tenía la prescripción
              elements.valueCoding.userSelected = elements.valueCoding.userSelected;
              break;
            case RequestHnanexoStatus.PRESC_PDTE_DISPENSAR:
              elements.valueCoding.code = RequestHnanexoStatus.PRESC_PDTE_DISPENSAR;
              elements.valueCoding.display = 'PDTE DISPENSAR';
              // Mantenemos el valor que tenía la prescripción
              elements.valueCoding.userSelected = elements.valueCoding.userSelected;
              break;
            case RequestHnanexoStatus.PRESC_PDTE_VISTO_BUENO:
              elements.valueCoding.code = RequestHnanexoStatus.PRESC_PDTE_VISTO_BUENO;
              elements.valueCoding.display = 'PDTE VISTO BUENO';
              // Mantenemos el valor que tenía la prescripción
              elements.valueCoding.userSelected = elements.valueCoding.userSelected;
              break;
            case RequestHnanexoStatus.PRESC_NO_SACYL:
              elements.valueCoding.code = RequestHnanexoStatus.PRESC_NO_SACYL;
              elements.valueCoding.display = 'NO SACYL';
              // Mantenemos el valor que tenía la prescripción
              elements.valueCoding.userSelected = elements.valueCoding.userSelected;
              break;
            case RequestHnanexoStatus.PRESC_DENEGADO_VISTO_BUENO:
              elements.valueCoding.code = RequestHnanexoStatus.PRESC_DENEGADO_VISTO_BUENO;
              elements.valueCoding.display = 'ANULADA VISTO BUENO';
              // Mantenemos el valor que tenía la prescripción
              elements.valueCoding.userSelected = elements.valueCoding.userSelected;
              break;
            case RequestHnanexoStatus.PRESC_RESERVADA:
              elements.valueCoding.code = RequestHnanexoStatus.PRESC_RESERVADA;
              elements.valueCoding.display = 'RESERVADA';
              // Mantenemos el valor que tenía la prescripción
              elements.valueCoding.userSelected = elements.valueCoding.userSelected;
              break;
            case RequestHnanexoStatus.PRESC_DISPENSADA:
              elements.valueCoding.code = RequestHnanexoStatus.PRESC_DISPENSADA;
              elements.valueCoding.display = 'DISPENSADA';
              // Mantenemos el valor que tenía la prescripción
              elements.valueCoding.userSelected = elements.valueCoding.userSelected;
              break;
            case RequestHnanexoStatus.PRESCPDTEVALIDACION:
              elements.valueCoding.code = RequestHnanexoStatus.PRESCPDTEVALIDACION;
              elements.valueCoding.display = 'PDTE PRIMERA REVISIÓN';
              // elements.valueCoding.display = 'Prescripción pendiente de validación';
              // El usuario ha señalado SI en el combo requiere validación (Crear o Modificar).
              elements.valueCoding.userSelected = true;
              break;
            case RequestHnanexoStatus.PRESCPDTENUEVAVALIDACION:
              elements.valueCoding.code = RequestHnanexoStatus.PRESCPDTENUEVAVALIDACION;
              elements.valueCoding.display = 'PDTE NUEVA REVISIÓN';
              // Mantenemos el valor que tenía la prescripción
              elements.valueCoding.userSelected = elements.valueCoding.userSelected;
              break;
            case RequestHnanexoStatus.PRESC_BLOQUEO_CAUTELAR:
              elements.valueCoding.code = RequestHnanexoStatus.PRESC_BLOQUEO_CAUTELAR;
              elements.valueCoding.display = 'BLOQUEO CAUTELAR';
              // Mantenemos el valor que tenía la prescripción
              elements.valueCoding.userSelected = elements.valueCoding.userSelected;
              break;
            case RequestHnanexoStatus.ANULADA_BLOQUEO_CAUTELAR:
              elements.valueCoding.code = RequestHnanexoStatus.ANULADA_BLOQUEO_CAUTELAR;
              elements.valueCoding.display = 'ANULADA BLOQUEO CAUTELAR';
              // Mantenemos el valor que tenía la prescripción
              elements.valueCoding.userSelected = elements.valueCoding.userSelected;
              break;
            case RequestHnanexoStatus.ANULADA:
              elements.valueCoding.code = RequestHnanexoStatus.ANULADA;
              elements.valueCoding.display = 'ANULADA PRESCRIPTOR';
              // Mantenemos el valor que tenía la prescripción
              elements.valueCoding.userSelected = elements.valueCoding.userSelected;
              break;
          }
        }
      });
    }
  }

  /**
   * Método que recupera el codigo del estado de la prescripción(fhir)
   * @param requestGroup
   */
  public static getStatusCodePrescriptionRequestGroup(requestGroup: RequestGroup): string {
    let statusCodPrescription: string = "";
    if (requestGroup && requestGroup.extension && requestGroup.extension.length > 0) {
      requestGroup.extension.forEach(elements => {
        if (elements && elements.url && elements.url === FhirRequestGroupUrl.URL_PRESCRIPTION_STATUS) {
          statusCodPrescription = elements.valueCoding!.code!;
        }
      });
    }
    return statusCodPrescription;
  }

  /**
   * Método que recupera la selección del usuario (si requiere validacion o no) de la prescripción(fhir)
   * @param requestGroup
   */
  public static getStatusUserSelectedPrescriptionRequestGroup(requestGroup: RequestGroup): boolean {
    let statusSelectionPrescription: boolean = false;
    if (requestGroup && requestGroup.extension && requestGroup.extension.length > 0) {
      requestGroup.extension.forEach(elements => {
        if (elements && elements.url && elements.url === FhirRequestGroupUrl.URL_VALIDATION_REQUIRED) {
          statusSelectionPrescription = true;
        }
      });
    }
    return statusSelectionPrescription;
  }

  // TO-DO
  //Devuelve el código de la extensión de "requiere validación"
  public static getCodeValidationRequired(requestGroup: RequestGroup): string {
    let status: string = "";
    if (requestGroup && requestGroup.extension && requestGroup.extension.length > 0) {
      requestGroup.extension.forEach(elements => {
        if (elements && elements.url && elements.url === FhirRequestGroupUrl.URL_VALIDATION_REQUIRED) {
          status = elements.valueCodeableConcept!.coding![0].code!
        }
      });
    }

    return status;
  }

  /**
   * Método que recupera el estado de la prescripción(fhir)
   * @param requestGroup
   */
  public static getStatusPrescriptionRequestGroup(requestGroup: RequestGroup): string {
    let statusPrescription: string = "";
    if (requestGroup && requestGroup.extension && requestGroup.extension.length > 0) {
      requestGroup.extension.forEach(elements => {
        if (elements && elements.url && elements.url === FhirRequestGroupUrl.URL_PRESCRIPTION_STATUS) {
          statusPrescription = elements.valueCoding!.display!;
        }
      });
    }
    return statusPrescription;
  }

  /**
   * * Método que recupera el nombre del centro seteado en el Practitioner(fhir)
   * @param center
   */
  public static getCenterOrganization(center: Organization): string {
    let centerPrescription: string = ""
    if (center && center.name) {
      centerPrescription = center.name;
    }
    return centerPrescription;
  }

  /**
   * * Método que recuepera el nombre del centro seteado en el Practitioner(fhir)
   * @param center
   */
  public static getCenterOrganizationThroughService(service: Organization): string {
    let centerPrescription: string = ""
    if (service && service.partOf && service.partOf.display && service.partOf.display != "") {
      centerPrescription = service.partOf.display;
    }
    return centerPrescription;
  }

  /**
   * * Método que recupera el nombre de la unidad seteado en el Practitioner(fhir)
   * @param unit
   */
  public static getUnitOrganization(unit: Organization): string {
    let unitPrescription: string = ""
    if (unit && unit.name) {
      unitPrescription = unit.name;
    }
    return unitPrescription;
  }

  /**
   * Método que devuelve los productos que pueden ser validados se forma correcta para la impresion en front
   * @param nameProductsValidate
   */
  public static getProductsCanValidate(nameProductsValidate: string[]) {
    let nameProducts: string = "";
    if (nameProductsValidate && nameProductsValidate.length > 0) {
      if (nameProductsValidate.length === 1) {
        nameProducts = " '" + nameProductsValidate[0] + "' ";
      } else {
        nameProducts = " "
        for (let i = 0; i < nameProductsValidate.length; i++) {
          if (nameProductsValidate.length === (i + 1)) {
            nameProducts = nameProducts + "'" + nameProductsValidate[i] + "' ";
          } else {
            nameProducts = nameProducts + "'" + nameProductsValidate[i] + "', ";
          }
        }
      }
    }
    return nameProducts;
  }

  /**
  * Extrae el QuestionnaireResponse del contained del RequestGroup
  * @param requestGroup
  */
  private static getQuestionnaireResponseFromContained(requestGroup: RequestGroup): QuestionnaireResponse {
    let questionnaireResponse: QuestionnaireResponse = {
      resourceType: 'QuestionnaireResponse',
      status: 'in-progress'
    };
    if (requestGroup && requestGroup.contained && requestGroup.contained.length > 0) {
      requestGroup.contained.forEach(element => {
        if (element.resourceType === FhirResourceType.QUESTTIONNAIRERESPONSE) {
          questionnaireResponse = element as unknown as QuestionnaireResponse;
        }
      });
    }

    return questionnaireResponse;
  }

  /** Crea los items del QuestionnaireResponse y setea su valor
  * @param questionnaireResponse
  * @param data FinantialConditionRS
  */
  private static createItemQuestionnaireRespone(data: FinantialCondition): ItemQuestionnaireResponse {
    // Listado de condiciones de financiación
    let item: ItemQuestionnaireResponse = {
      linkId: ""
    };
    if(data.code && data.text){
        item.linkId = data.code;
        item.definition = FhirQuestionnaireResponseUrl.URL_QUESTTIONNAIRERESPONSE_DEFINITION;
        item.text = this.htmlEncode(data.text);
    }


    // Declaración Answers
    item.answer = item.answer ? item.answer : [];

    // Respuesta del usuario a la condición
    let valueCoding: Coding = {};
    let answer: AnswerQuestionnaireResponse = {};
    valueCoding.system = FhirQuestionnaireResponseUrl.URL_QUESTTIONNAIRERESPONSE_RULETYPE;

    valueCoding.version = data.justification
    valueCoding.code = data.type;

    valueCoding.display = '';
    valueCoding.userSelected = false;
    answer.valueCoding = valueCoding;
    item.answer.push(answer);

    // Listado de productos afectados por la condición
    if(data.products){
    data.products.forEach(product => {
      let valueCodigItems: Coding = {};
      let answerItems: AnswerQuestionnaireResponse = {};
      valueCodigItems.system = FhirQuestionnaireResponseUrl.URL_QUESTTIONNAIRERESPONSE_PRODUCTCONDITION;
      valueCodigItems.code = product.code;
      valueCodigItems.userSelected = false;
      answerItems.valueCoding = valueCodigItems;
      if(item.answer)
      item.answer.push(answerItems);
    });
  }

    return item;
  }

  /**
* Método que busca el índice de un item en el QuestionnaireResponse
* @param itemList lista de items del questionnaire
* @param data codigo del item del que se va a obtener el indice
*/
  private static findIndexItemQuestionnaireResponse(itemList: ItemQuestionnaireResponse[], code: string) {
    if (itemList && itemList.length > 0) {
      let i = 0;
      while (i < itemList.length) {
        if (itemList[i].linkId === code) {
          return i;
        }
        i++;
      }
      return -1;
    }
    return -1;
  }

  /**
* Método que busca el índice de un producto en la lista de items
* @param answerList listado de AnswerQuestionnaireResponse del item
* @param productCode codigo del producto que se va a buscar en el item
*/
  private static findIndexAnswerQuestionnaireResponse(answerList: AnswerQuestionnaireResponse[], productCode: string) {
    let i:number = 0;
    if(answerList[i].valueCoding){
    while (i < answerList.length) {
      if (answerList[i].valueCoding!.system === FhirQuestionnaireResponseUrl.URL_QUESTTIONNAIRERESPONSE_PRODUCTCONDITION) {
        if (answerList[i].valueCoding!.code === productCode) {
          return i;
        }
      }
      i++;
    }
  }
    return -1;
  }



/**
   * Codifica una cadena de texto a la codificación de HTML
   * @param str
   */
  public static htmlEncode(str: string) {
    const encodeHTML = str.replace(/[\u00A0-\u9999<>\&]/gim, (i) => '&#' + i.charCodeAt(0) + ';');
    return encodeHTML;
  }








}



