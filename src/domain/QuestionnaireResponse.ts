import { Identifier, Reference } from './Indentifier';
import { Coding } from './Coding';
import { Meta } from './fhir/r4/Patient';
import { Extension } from './Extension';
import { Narrative, Quantity, Attachment } from './fhir/r4/basic-resources/RequestGroup';

export interface QuestionnaireResponse {
  resourceType: 'QuestionnaireResponse';
  id?: string;
  meta?: Meta;
  implicitRules?: string;
  language?: string;
  text?: Narrative;
  contained?: any[];
  extension?: Extension[];
  modifierExtension?: Extension[];

  identifier?: Identifier;
  basedOn?: Reference[];
  partOf?: Reference[];
  questionnaire?: string; // canonical(Questionnaire)
  status:
    | 'in-progress'
    | 'completed'
    | 'amended'
    | 'entered-in-error'
    | 'stopped';
  subject?: Reference;
  encounter?: Reference;
  authored?: string; // dateTime
  author?: Reference;
  source?: Reference;
  item?: QuestionnaireResponseItem[];
}

export interface QuestionnaireResponseItem {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];

  linkId: string;
  definition?: string; // uri
  text?: string;
  answer?: QuestionnaireResponseItemAnswer[];
  item?: QuestionnaireResponseItem[]; // Ítems/grupos anidados recursivos
}

export interface QuestionnaireResponseItemAnswer {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];

  // value[x]
  valueBoolean?: boolean;
  valueDecimal?: number;
  valueInteger?: number;
  valueDate?: string;
  valueDateTime?: string;
  valueTime?: string;
  valueString?: string;
  valueUri?: string;
  valueAttachment?: Attachment;
  valueCoding?: Coding;
  valueQuantity?: Quantity;
  valueReference?: Reference;

  item?: QuestionnaireResponseItem[]; // Sub-ítems anidados dentro de una respuesta
}
