import { CodeableConcept } from './CodeableConcept';
import { Coding } from './Coding';

export enum ProductTypeEnum {
  MEDICATION = 'MEDICATION',
  MEDICAL_DEVICE = 'MEDICAL_DEVICE',
  ORTHOPROSTHESIS = 'ORTHOPROSTHESIS',
  DIETOTHERAPY = 'DIETOTHERAPY',
  OTHER = 'OTHER'
}

export interface ProductType {
  code: string;
  display: string;
  system?: string;
  description?: string;
  active?: boolean;
  coding?: Coding;
}

export class ProductTypeUtil {
  /**
   * Convierte un ProductType de dominio en un CodeableConcept válido para FHIR
   */
  public static toCodeableConcept(productType: ProductType): CodeableConcept {
    return {
      coding: [
        {
          system: productType.system,
          code: productType.code,
          display: productType.display
        }
      ],
      text: productType.display
    };
  }
}
