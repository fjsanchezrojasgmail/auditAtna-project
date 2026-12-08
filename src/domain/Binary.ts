import { Meta } from './fhir/r4/Patient';

export interface Binary {
  resourceType: 'Binary';
  id?: string;
  meta?: Meta;
  implicitRules?: string;
  language?: string;
  content: string;
  contentType: string;
  securityContext?: {
    reference?: string;
    type?: string;
    display?: string;
  };
  data?: string; // Contenido codificado en base64Binary
}
