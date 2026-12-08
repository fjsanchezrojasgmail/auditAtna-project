import { Identifier, Reference } from './Indentifier';
import { Coding } from './Coding';
import { Extension } from './Extension';
import { Quantity, Attachment } from './fhir/r4/basic-resources/RequestGroup';

export interface ItemQuestionnaireResponse {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];

  linkId: string;
  definition?: string; // uri
  text?: string;
  answer?: ItemQuestionnaireResponseAnswer[];
  item?: ItemQuestionnaireResponse[]; // Sub-ítems anidados recursivos
}

export interface ItemQuestionnaireResponseAnswer {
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

  item?: ItemQuestionnaireResponse[]; // Sub-ítems dependientes de una respuesta
}
