import { RequestGroup } from '../../domain/fhir/r4/basic-resources/RequestGroup';
import { Coding } from '../../domain/Indentifier';


import { Organization } from '../../domain/fhir/r4/basic-resources/Organization';
import { Device } from '../../domain/fhir/r4/basic-resources/Device';
import { Binary } from '../../domain/Binary';
import { PrescriptionUtil } from "./PrescriptionUtil";
import { FhirDeviceUrl, FhirRequestGroupUrl } from '../services/ConstantService';
import { AppConstants, RequestHnanexoStatus } from '../constants/AppConstants';


export class RequestUtil {

    /** Recupera el code y display del prescriptionStatus */
    /** Recupera el code y display del prescriptionStatus */
public static getPrescriptionStatus(requestGroup: RequestGroup): Coding {
    let prescriptionStatus: Coding = {};

    if (requestGroup?.extension) {
        const extension = requestGroup.extension.find(
            ex => ex.url === FhirRequestGroupUrl.URL_PRESCRIPTION_STATUS
        );

        if (extension?.valueCoding) {
            prescriptionStatus = extension.valueCoding;
        }
    }

    return prescriptionStatus;
}

    /** Gestiona el color del estado en funcion del prescriptionStatus */
    public static getPrescriptionStatusColor(requestGroup: RequestGroup, status: string): string {
        let noActive: boolean = false;
        noActive = this.checkIsNoActivePrescription(requestGroup);
        if (!noActive) {
            switch (status) {
                case  RequestHnanexoStatus.PRESC_PDTE_DISPENSAR:
                case  RequestHnanexoStatus.PRESC_RESERVADA:
                    return 'color-background-green';
                case  RequestHnanexoStatus.PRESC_PDTE_VISTO_BUENO:
                case  RequestHnanexoStatus.PRESCPDTEVALIDACION:
                case  RequestHnanexoStatus.PRESCPDTENUEVAVALIDACION:
                case  RequestHnanexoStatus.PRESC_BLOQUEO_CAUTELAR:
                    return 'color-background-orange';
                case  RequestHnanexoStatus.PRESC_NO_SACYL:
                    return 'color-background-red';
                case RequestHnanexoStatus.PRESC_EN_ELABORACION:
                    return 'color-background-draft';
                case RequestHnanexoStatus.ANULADA:
                case RequestHnanexoStatus.ANULADA_BLOQUEO_CAUTELAR:
                case RequestHnanexoStatus.PRESC_DENEGADO_VISTO_BUENO:
                case RequestHnanexoStatus.PRESC_DISPENSADA:
                    return 'color-background-grey';
                default:
                    return 'color-background-grey';

            }
        } else {
            return 'color-background-grey';
        }
    }

    /* Devuelve si una prescripcion ha pasado a ser inactiva para la organización de las acciones de las prescripciones,
    *   esto se produce cuando:
    *   Se considerará que una prescripción no está activa cuando (contando desde la fecha de creación de la prescripción)
    *   supere la suma de fecha máxima de dispensación y de la fecha máxima de solicitud de reembolso.
    */

static checkIsNoActivePrescription(requestGroup: RequestGroup): boolean {
    const prescriptionStatus = this.getPrescriptionStatus(requestGroup);

    // Las prescripciones anuladas o sin fecha de validez no se consideran inactivas.
    if (
        prescriptionStatus.code === RequestHnanexoStatus.ANULADA ||
        !this.hasDateActive(requestGroup)
    ) {
        return false;
    }

    const dateValidity = this.getDateActive(requestGroup);

    if (!dateValidity || isNaN(dateValidity.getTime())) {
        return false;
    }

    const dateNow = new Date();

    // Comparamos únicamente año, mes y día.
    dateNow.setHours(0, 0, 0, 0);

    const validityDate = new Date(dateValidity);
    validityDate.setHours(0, 0, 0, 0);

    return dateNow > validityDate;
}


    /**Comprueba si la prescripcion tiene fecha de vigencia */
    public static hasDateValidity(rg: RequestGroup) {
        let hasdateValidity: boolean = false;
        if (rg.extension && rg.extension[0].url && rg.extension[0].url.length > 0) {
            if (rg.extension.find(id => id.url === FhirRequestGroupUrl.URL_PRESCRIPTION_VALIDITY)) {
                hasdateValidity = true;
            }
        }
        return hasdateValidity;
    }

    /**Comprueba si la prescripcion tiene fecha de BORRADOR */
    public static hasDraftDate(rg: RequestGroup) {
        let hasdateDraft: boolean = false;
        if (rg.extension && rg.extension[0].url && rg.extension[0].url.length > 0) {
            if (rg.extension.find(id => id.url === FhirRequestGroupUrl.URL_MAX_DRAFT_DATE)) {
                hasdateDraft = true;
            }
        }
        return hasdateDraft;
    }

    /**Fecha de vigencia de una prescripcion  */
    public static getDateValidity(rg: RequestGroup): Date {
        let dateValidity: string | undefined = '' ;
        if (rg.extension && rg.extension[0].url && rg.extension[0].url.length > 0) {
            if (rg.extension.find(id => id.url === FhirRequestGroupUrl.URL_PRESCRIPTION_VALIDITY)) {
                dateValidity = rg.extension.find(id => id.url === FhirRequestGroupUrl.URL_PRESCRIPTION_VALIDITY)?.valueDate?.toString();
            } else {
                dateValidity = '';
            }
        }
        return new Date(dateValidity!);
    }

    /**Fecha de borrador de una prescripcion  */
    public static getDraftDate(rg: RequestGroup): Date {
        let dateDraft: string | undefined = '';
        if (rg.extension && rg.extension[0].url && rg.extension[0].url.length > 0) {
            if (rg.extension.find(id => id.url === FhirRequestGroupUrl.URL_MAX_DRAFT_DATE)) {
                dateDraft = rg.extension.find(id => id.url === FhirRequestGroupUrl.URL_MAX_DRAFT_DATE)?.valueDate?.toString();
            } else {
                dateDraft = '';
            }
        }
        return new Date(dateDraft!);
    }

    /**Comprueba si la prescripcion tiene fecha maxima en la que permanece activa */
    public static hasDateActive(rg: RequestGroup) {
        let hasdateValidity: boolean = false;
        if (rg.extension && rg.extension[0].url && rg.extension[0].url.length > 0) {
            if (rg.extension.find(id => id.url === FhirRequestGroupUrl.URL_PRESCRIPTION_ACTIVE)) {
                hasdateValidity = true;
            }
        }
        return hasdateValidity;
    }

    /**Fecha maxima en la que una prescripción permance activa  */
    public static getDateActive(rg: RequestGroup): Date {
        let dateValidity: string | undefined = '';
        if (rg.extension && rg.extension[0].url && rg.extension[0].url.length > 0) {
            if (rg.extension.find(id => id.url === FhirRequestGroupUrl.URL_PRESCRIPTION_ACTIVE)) {
                dateValidity = rg.extension.find(id => id.url === FhirRequestGroupUrl.URL_PRESCRIPTION_ACTIVE)?.valueDate?.toString();
            } else {
                dateValidity = undefined;
            }
        }
        return new Date(dateValidity!);
    }

    /**Obtiene el número Atlantix asociado a la prescripción */
    public static getAtlantixNumber(rg: RequestGroup) {
        let atlantixNumber: string = '';
        if (rg && rg.identifier && rg.identifier.length > 0) {
            rg.identifier.forEach(elements => {
                if (elements && elements.type && elements.type.coding && elements.type.coding.length > 0) {
                    elements.type.coding.forEach(element =>{
                        if (element.system === FhirRequestGroupUrl.URL_ATLANTIX_NUMBER
                                && element.display != ""
                                && element.display != null
                                && element.display != undefined) {
                            atlantixNumber = element.display;
                        }
                    });
                }
            });
        }
        return atlantixNumber;
    }

    /**Devuelve el servicio de la prescripción. Este dato se recupera del producto a prescribir  */
    public static getPrescriptionService(organization: Organization): string {
        let service: string = '';
        if (organization && organization.name) {
            service = organization.name;
        }
        return service;
    }

    /**Devuelve el id del servicio de la prescripción  */
    public static getPrescriptionServiceId(organization: Organization): string {
        let serviceId: string | undefined = '';
        if (organization && organization.identifier && organization.identifier.length > 0) {
          let i = 0;
            while (i < organization.identifier.length) {
              if (organization.identifier[i].system === (AppConstants.URN_ORG_SERVICE_CODE_IDN)) {
                serviceId = organization.identifier[i].value;
              }
              i ++;
            }
        } else {
            if(organization && organization.id) {
              serviceId = organization.id;
            }
        }
        return serviceId!;
    }

    /** Métodos relativos a los productos de la prescripción */

    /**
     * Recupera el subgrupo de un producto dado
     * @param p producto del que se quiere obtener el subgrupo
     */
    public static getSubgroupDescription(p: Device) {
        let subgroup: string = '';
        if (p.extension && p.extension[0].url && p.extension[0].url.length > 0) {
            subgroup = p.extension.find(id => id.url === FhirDeviceUrl.URL_DEVICE_SUBGROUP).valueCoding.display;
        }
        return subgroup;
    }

    /**
     * Recupera el grupo de un producto dado
     * @param p producto del que se quiere obtener el grupo
     */
    public static getGroupDescription(p: Device) {
        let group: string = '';
        if (p.extension && p.extension[0].url && p.extension[0].url.length > 0) {
            group = p.extension.find(id => id.url === FhirDeviceUrl.URL_DEVICE_GROUP).valueCoding.display;
        }
        return group;
    }

    /**
    * Recupera las indicaciones de un producto dado
    * @param p producto del que se quieren obtener las indicaciones
    */
   public static getDeviceIndication(p: Device) {
        let description: string = '';
        if (p.note && p.note[0]) {
            description = p.note[0].text;
        }
        return description;
    }




    /**
    * Recupera las imagenes de un producto dado
    * @param p producto del que se quieren obtener las imagenes
    */
    public static getImageProduct(p: Device) {
        let photo: string = '';

        if (p && p.contained && p.contained.length > 0) {
            p.contained.forEach(element => {
                let bin: Binary | undefined = undefined;
                bin = element as Binary;
                if (bin.id === 'imageProduct') {
                    photo = bin.content;
                }
            })
        }

        return photo;
    }


  /**
   * Indica si la prescripción es de tipo primaria
   * @param requestGroup
   */
  public static ispresPriType(requestGroup: RequestGroup) {
    if (requestGroup) {
      // Sacamos el tipo de prescripción que nos llega
      const extTypePres = requestGroup ? PrescriptionUtil.getTypePrescriptionRequestGroup(requestGroup) : null;
      const codeTypePres = extTypePres && extTypePres.valueCodeableConcept && extTypePres.valueCodeableConcept.coding ?
      extTypePres.valueCodeableConcept.coding[0].code : null;

      // devolvemos si esa prescripción es de tipo Primaria o no
      return codeTypePres === AppConstants.TYPE_PRES_PRI_CODE;
    }

    return null;
  }

}
