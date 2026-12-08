import { CodeableConcept } from './CodeableConcept';
import { Period } from './Indentifier';
import { Extension } from './Extension';
import { Product } from './Product';

export interface FinantialCondition {
  id?: string;
  code?: string;                 // Ej. código TSI ('TSI 001', 'TSI 002', 'TSI 003', 'TSI 004', 'TSI 005', 'TSI 006')
  display?: string;              // Descripción legible de la condición económica / aportación
  justification?: string;
  type?: string;
  copaymentPercentage?: number;  // Porcentaje de aportación (ej. 0, 10, 40, 50, 60)
  monthlyLimit?: number;         // Tope máximo de aportación mensual en euros (ej. 8.23, 18.52, 61.75)
  exempt?: boolean;              // Indica si está exento de aportación
  regime?: string;   // Régimen (Activo, Pensionista, Mutualista, No asegurado, etc.)
  text?: string;
  validPeriod?: Period;          // Periodo de vigencia de la condición económica
  category?: CodeableConcept;    // Codificación FHIR asociada si proviene de Coverage o Extension
  extension?: Extension[];
  products?: Product[];
}
